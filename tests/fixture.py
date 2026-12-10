"""One local HTTP fixture exercised by every language client. No production calls."""
import json
import os
import subprocess
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
calls = []
settings={'model':'dynamic','history':'cloud','mode':'coding','runtime':'local','tone':'auto','workflow':'run','local_actions':'review','effort':'auto','file_coverage':'read-files','auto_approve_commands':[],'max_task_minutes':120,'max_task_steps':0,'send_message':'enter','show_context_usage':True}
class Fixture(BaseHTTPRequestHandler):
    def log_message(self, *args): pass
    def reply(self,status,body,media='application/json',headers=None):
        data = json.dumps(body).encode() if media=='application/json' else body.encode()
        self.send_response(status);self.send_header('Content-Type',media);self.send_header('Content-Length',str(len(data)));self.send_header('x-request-id','fixture-request')
        for k,v in (headers or {}).items(): self.send_header(k,v)
        self.end_headers(); self.wfile.write(data)
    def do_GET(self):
        calls.append(('GET',self.path))
        if self.headers.get('Authorization')!='Bearer test-key': return self.reply(401,{'error':'missing fixture key'})
        if self.path.startswith('/v1/workspace/instances?'):
            return self.reply(200,{'ok':True,'data':{'instances':[{'id':'instance-fixture'}],'has_more':False}})
        if self.path=='/v1/assistant/settings': return self.reply(200,{'version':7,'settings':settings,'require_zdr':False})
        if self.path=='/v1/models': return self.reply(200,{'object':'list','data':[{'id':'proxy-1','object':'model','created':1,'owned_by':'proximus'}]})
        if self.path=='/v1/models/redirect': return self.reply(302,'','text/plain',{'Location':'/must-not-follow'})
        if self.path.startswith('/v1/tools?'):
            if 'names=one%26two' not in self.path: return self.reply(400,{'error':'query escaping'})
            return self.reply(200,{'tools':[],'operations':[],'has_more':False,'next_offset':None})
        if self.path.endswith('/report'): return self.reply(200,'{"record_type":"assessment"}\n{"record_type":"end","complete":true}\n','application/x-ndjson')
        if self.path.endswith('/events'): return self.reply(200,'id: 5\nevent: run\ndata: {"settled":true}\n\n','text/event-stream')
        return self.reply(404,{'error':'unknown fixture path'})
    def do_PATCH(self):
        calls.append(('PATCH', self.path))
        if self.headers.get('Authorization') != 'Bearer test-key': return self.reply(401, {'error':'missing fixture key'})
        body = json.loads(self.rfile.read(int(self.headers.get('Content-Length',0))))
        if self.path != '/v1/workspace/conversations/test-chat' or body != {'title':'New title'}: return self.reply(400, {'error':'wrong workspace mutation'})
        return self.reply(200, {'ok':True,'data':{'id':'test-chat','title':'New title'}})
    def do_POST(self):
        calls.append(('POST',self.path));body=json.loads(self.rfile.read(int(self.headers.get('Content-Length',0))))
        if self.path=='/v1/assistant/settings':
            if body!={'version':7,'settings':{'model':'proxy-1'}}: return self.reply(409,{'error':'Settings version conflict'})
            return self.reply(200,{'version':8,'settings':{**settings,'model':'proxy-1'},'require_zdr':False})
        if self.path=='/v1/mcp': return self.reply(202,'','text/plain')
        if self.path!='/v1/chat/completions':return self.reply(404,{'error':'unknown fixture'})
        if self.headers.get('Idempotency-Key')!='test-request':return self.reply(400,{'error':'missing idempotency key'})
        mode=body['messages'][0]['content']
        if mode=='error':return self.reply(503,{'error':{'message':'fixture unavailable','type':'server_error'}},headers={'Retry-After':'2'})
        if body.get('stream'):
            text=': heartbeat\r\nevent: message\r\ndata: {"choices":[{"delta":{"content":"héllo"}}]}\r\n\r\n'
            if mode=='stream-error':text+='event: error\ndata: {"error":{"message":"fixture interrupted"}}\n\n'
            elif mode!='truncated':text+='data: [DONE]\n\n'
            return self.reply(200,text,'text/event-stream')
        return self.reply(200,{'id':'chatcmpl-fixture','object':'chat.completion','created':1,'model':'proxy-1','choices':[{'index':0,'message':{'role':'assistant','content':'READY'},'finish_reason':'stop'}],'usage':{'prompt_tokens':1,'completion_tokens':1,'total_tokens':2}})

server=ThreadingHTTPServer(('127.0.0.1',0),Fixture);threading.Thread(target=server.serve_forever,daemon=True).start()
env={**os.environ,'PROXIMUS_TEST_URL':f'http://127.0.0.1:{server.server_port}','PYTHONPATH':os.environ.get('PROXIMUS_PY_PACKAGE',str(ROOT/'python'))}
commands=[
 ['node','--test','tests/client.test.mjs'],
 ['python3','tests/client_test.py'],
 ['go','test','./...'],
 ['cargo','test','--test','transport'],
]
try:
 for command in commands:
    cwd=Path(os.environ.get('PROXIMUS_GO_PACKAGE',str(ROOT/'go'))) if command[0] == 'go' else Path(os.environ.get('PROXIMUS_RUST_PACKAGE',str(ROOT/'rust'))) if command[0] == 'cargo' else ROOT
    subprocess.run(command,cwd=cwd,env=env,check=True)
 assert all(path!='/must-not-follow' for _,path in calls), 'A client followed a redirect'
 print(f'Four-language transport fixture passed ({len(calls)} requests, no redirects).')
finally:server.shutdown()
