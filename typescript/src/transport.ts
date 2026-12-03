import { operations } from "./operations.js";
export type RequestOptions = { signal?: AbortSignal; timeoutMs?: number };
export type ServerEvent = { event: string; data: string; id?: string };
export class ApiError extends Error {
  constructor(public status: number, public body: unknown, public requestId: string | null, public retryAfter: string | null = null) {
    super(`PROXIMUS request failed (HTTP ${status}). Inspect body and requestId.`);
    this.name = "ApiError";
  }
}
export function apiBase(value: string) {
  const url = new URL(value);
  if (url.username || url.password || url.search || url.hash || !["", "/"].includes(url.pathname) || !(url.protocol === "https:" || url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))) throw new Error("Use an HTTPS API origin, or HTTP loopback for local testing.");
  return url.origin;
}
export class Transport {
  readonly baseUrl: string;
  constructor(private apiKey: string, baseUrl = "https://api.proximus.sh", private timeoutMs = 120000, private fetcher: typeof fetch = globalThis.fetch) {
    if (!apiKey || /[\r\n]/.test(apiKey)) throw new Error("Supply an API key.");
    this.baseUrl = apiBase(baseUrl);
  }
  private async open(name: string, params: object, options: RequestOptions = {}, stream = false) {
    const operation = operations[name as keyof typeof operations];
    if (!operation) throw new Error("Unknown operation.");
    const args = params as Record<string, unknown>;
    if (!stream && name === "chat_complete" && (args.body as { stream?: boolean })?.stream) throw new Error("Use streamChat() for streaming completions.");
    const path = operation.path.replace(/\{([^}]+)\}/g, (_, field: string) => {
      const value = args[field];
      if (typeof value !== "string" || !value || [".", ".."].includes(value) || /[\/\\\x00-\x1f]/.test(value)) throw new Error(`Invalid path parameter: ${field}`);
      return encodeURIComponent(value);
    });
    const url = new URL(path, this.baseUrl);
    for (const [key, value] of Object.entries((args.query ?? {}) as Record<string, unknown>)) if (value !== undefined && value !== null) {
      if (!["string", "number", "boolean"].includes(typeof value)) throw new Error("Query values must be scalar.");
      url.searchParams.set(key, String(value));
    }
    const headers: Record<string, string> = { Authorization: `Bearer ${this.apiKey}`, Accept: name === "mcp_request" ? "application/json, text/event-stream" : stream ? "text/event-stream" : "application/json, text/markdown, application/x-ndjson", "Content-Type": "application/json" };
    if (args.idempotency_key !== undefined) {
      if (!/^[A-Za-z0-9_-]+$/.test(String(args.idempotency_key)) || String(args.idempotency_key).length > operation.idempotency_max) throw new Error("Invalid idempotency key.");
      headers["Idempotency-Key"] = String(args.idempotency_key);
    }
    const timeout = options.timeoutMs ?? this.timeoutMs;
    if (!Number.isFinite(timeout) || timeout <= 0) throw new Error("Use a positive timeout.");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new Error("Request timed out.")), timeout);
    const signal = options.signal ? AbortSignal.any([controller.signal, options.signal]) : controller.signal;
    try {
      const response = await this.fetcher(url, { method: operation.method, headers, body: args.body === undefined ? undefined : JSON.stringify(args.body), redirect: "error", signal });
      if (!response.ok) {
        const text = await response.text(); let body: unknown = text;
        try { body = JSON.parse(text); } catch { /* Preserve non-JSON upstream failures. */ }
        throw new ApiError(response.status, body, response.headers.get("x-request-id"), response.headers.get("retry-after"));
      }
      return { response, close: () => { clearTimeout(timer); controller.abort(); } };
    } catch (error) { clearTimeout(timer); controller.abort(); throw error; }
  }
  async request<T>(name: string, params: object = {}, options?: RequestOptions): Promise<T> {
    const { response, close } = await this.open(name, params, options);
    try {
      if (response.status === 204 || response.status === 202 && name === "mcp_request") return null as T;
      if (response.headers.get("content-type")?.includes("text/event-stream")) throw new Error("Use streamChat() for streaming completions.");
      const text = await response.text();
      return (response.headers.get("content-type")?.includes("json") && !response.headers.get("content-type")?.includes("ndjson") ? JSON.parse(text) : text) as T;
    } finally { close(); }
  }
  async *events(name: string, params: object, options?: RequestOptions): AsyncGenerator<ServerEvent> {
    const { response, close } = await this.open(name, params, options, true);
    try {
      if (!response.headers.get("content-type")?.includes("text/event-stream") || !response.body) throw new Error("Expected an event stream.");
      const reader = response.body.getReader(), decoder = new TextDecoder();
      let buffer = "", data: string[] = [], event = "message", id: string | undefined, complete = false;
      try {
        while (true) {
          const part = await reader.read(); buffer += decoder.decode(part.value, { stream: !part.done });
          let newline: number;
          while ((newline = buffer.indexOf("\n")) >= 0) {
            const line = buffer.slice(0, newline).replace(/\r$/, ""); buffer = buffer.slice(newline + 1);
            if (!line) {
              if (data.length) {
                const value = data.join("\n");
                if (value === "[DONE]") { complete = true; return; }
                let parsed: unknown; try { parsed = JSON.parse(value); } catch { /* SSE data can be plain text. */ }
                if (event === "error" || parsed && typeof parsed === "object" && "error" in parsed) throw new ApiError(200, parsed ?? value, response.headers.get("x-request-id"));
                yield { event, data: value, ...(id === undefined ? {} : { id }) };
              }
              data = []; event = "message";
            } else if (!line.startsWith(":")) {
              const split = line.indexOf(":"), field = split < 0 ? line : line.slice(0, split), value = split < 0 ? "" : line.slice(split + 1).replace(/^ /, "");
              if (field === "data") data.push(value); else if (field === "event") event = value; else if (field === "id" && !value.includes("\0")) id = value;
            }
          }
          if (buffer.length + data.reduce((size, line) => size + line.length, 0) > 16 * 1024 * 1024) throw new Error("Event exceeds 16 MiB.");
          if (part.done) break;
        }
        if (buffer.trim() || data.length || name === "chat_complete" && !complete) throw new Error("Event stream interrupted. Retrieve the saved completion or reconnect to the same task.");
      } finally { await reader.cancel().catch(() => {}); reader.releaseLock(); }
    } finally { close(); }
  }
}
