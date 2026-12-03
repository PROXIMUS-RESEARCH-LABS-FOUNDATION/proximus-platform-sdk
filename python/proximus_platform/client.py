"""Synchronous stdlib transport. No automatic retries or redirects."""
import json
import re
import time
from importlib.resources import files
from urllib.parse import urlparse, urlencode, quote
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError
from .api import Api

_OPERATIONS = json.loads(files(__package__).joinpath('operations.json').read_text())

class ApiError(Exception):
    def __init__(self, status, body, request_id=None, retry_after=None):
        super().__init__(f'PROXIMUS request failed (HTTP {status}). Inspect body and request_id.')
        self.status, self.body, self.request_id, self.retry_after = status, body, request_id, retry_after

class _NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

class Client(Api):
    def __init__(self, api_key, base_url='https://api.proximus.sh', timeout=120):
        url = urlparse(base_url)
        if url.username or url.password or url.query or url.fragment or url.path not in ('','/') or not url.netloc or not (url.scheme=='https' or url.scheme=='http' and url.hostname in ('localhost','127.0.0.1','::1')):
            raise ValueError('Use an HTTPS API origin, or HTTP loopback for local testing.')
        if not api_key or '\r' in api_key or '\n' in api_key: raise ValueError('Supply an API key.')
        self._api_key, self.base_url, self.timeout = api_key, base_url.rstrip('/'), timeout
        self._opener = build_opener(_NoRedirect())

    def _open(self, operation, params, timeout=None, cancel=None, stream=False):
        if cancel is not None and cancel.is_set(): raise InterruptedError('Request cancelled.')
        op = _OPERATIONS[operation]
        if not stream and operation == 'chat_complete' and params.get('body',{}).get('stream'): raise ValueError('Use stream_chat for streaming completions.')
        def segment(match):
            value = params.get(match.group(1))
            if not isinstance(value,str) or not value or value in ('.','..') or re.search(r'[/\\\x00-\x1f]',value): raise ValueError('Invalid path parameter.')
            return quote(value, safe='')
        path = re.sub(r'\{([^}]+)\}', segment, op['path'])
        query = {key: str(value).lower() if isinstance(value,bool) else value for key,value in params.get('query',{}).items() if value is not None}
        if any(not isinstance(value,(str,int,float)) for value in query.values()): raise ValueError('Query values must be scalar.')
        headers = {'Authorization':f'Bearer {self._api_key}', 'Content-Type':'application/json', 'Accept':'application/json, text/event-stream' if operation=='mcp_request' else 'text/event-stream' if stream else 'application/json, text/markdown, application/x-ndjson'}
        if 'idempotency_key' in params:
            if not re.fullmatch(r'[A-Za-z0-9_-]+', params['idempotency_key']) or len(params['idempotency_key']) > op['idempotency_max']: raise ValueError('Invalid idempotency key.')
            headers['Idempotency-Key'] = params['idempotency_key']
        seconds = self.timeout if timeout is None else timeout
        if seconds <= 0: raise ValueError('Use a positive timeout.')
        request = Request(self.base_url+path+('?' + urlencode(query) if query else ''), data=json.dumps(params['body']).encode() if 'body' in params else None, headers=headers, method=op['method'])
        try: return self._opener.open(request,timeout=seconds)
        except HTTPError as error:
            with error:
                body = error.read().decode('utf-8',errors='replace')
                try: body = json.loads(body)
                except ValueError: pass
                raise ApiError(error.code,body,error.headers.get('x-request-id'),error.headers.get('retry-after')) from None

    def request(self, operation, params=None, *, timeout=None, cancel=None):
        with self._open(operation, params or {}, timeout, cancel) as response:
            content_type = response.headers.get('content-type','')
            if 'text/event-stream' in content_type: raise ValueError('Use stream_chat for streaming completions.')
            body = response.read().decode('utf-8')
            if cancel is not None and cancel.is_set(): raise InterruptedError('Request cancelled.')
            if not body: return None
            return json.loads(body) if 'json' in content_type and 'ndjson' not in content_type else body

    def events(self, operation, params, *, timeout=None, cancel=None):
        with self._open(operation,params,timeout,cancel,True) as response:
            if 'text/event-stream' not in response.headers.get('content-type',''): raise ValueError('Expected an event stream.')
            data, event, event_id, size = [], 'message', None, 0
            for raw in response:
                if cancel is not None and cancel.is_set(): raise InterruptedError('Stream cancelled.')
                size += len(raw)
                if size > 16*1024*1024: raise ValueError('Event exceeds 16 MiB.')
                line = raw.decode('utf-8').rstrip('\r\n')
                if not line:
                    if data:
                        value = '\n'.join(data)
                        if value == '[DONE]': return
                        try: parsed = json.loads(value)
                        except ValueError: parsed = value
                        if event == 'error' or isinstance(parsed,dict) and 'error' in parsed: raise ApiError(200,parsed,response.headers.get('x-request-id'))
                        yield {'event':event,'data':value,'id':event_id}
                    data,event,size = [],'message',0
                elif not line.startswith(':'):
                    field, _, value = line.partition(':'); value = value.removeprefix(' ')
                    if field=='data': data.append(value)
                    elif field=='event': event=value
                    elif field=='id' and '\0' not in value: event_id=value
            if data or operation=='chat_complete': raise ConnectionError('Event stream interrupted. Retrieve the saved completion or reconnect to the same task.')

    def stream_chat(self, params, **options):
        return self.events('chat_complete',{**params,'body':{**params['body'],'stream':True}},**options)

    def wait_for_task(self, run_id, *, deadline=120, interval=1, cancel=None):
        end = time.monotonic()+deadline
        while time.monotonic()<end:
            run = self.tasks.get({'id':run_id},timeout=min(self.timeout,max(.001,end-time.monotonic())),cancel=cancel)
            if run.get('settled') or run.get('state')=='waiting' or run.get('input_request'): return run
            delay = min(interval,max(0,end-time.monotonic()))
            if cancel is not None:
                if cancel.wait(delay): raise InterruptedError('Polling cancelled.')
            else: time.sleep(delay)
        raise TimeoutError('Task polling timed out. The task may still be running.')
