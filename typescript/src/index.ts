import { Api } from "./api.js";
import { Transport, type RequestOptions } from "./transport.js";
import type { ChatCompleteParams, ChatTaskGetResponse } from "./types.js";
export * from "./types.js";
export { ApiError, type ServerEvent, type RequestOptions } from "./transport.js";
export class Proximus extends Api {
  constructor(options: { apiKey: string; baseUrl?: string; timeoutMs?: number; fetch?: typeof fetch }) {
    super(new Transport(options.apiKey, options.baseUrl, options.timeoutMs, options.fetch));
  }
  streamChat(params: ChatCompleteParams, options?: RequestOptions) {
    return this.transport.events("chat_complete", { ...params, body: { ...params.body, stream: true } }, options);
  }
  async waitForTask(id: string, options: RequestOptions & { intervalMs?: number; deadlineMs?: number } = {}): Promise<ChatTaskGetResponse> {
    const deadline = Date.now() + (options.deadlineMs ?? 120000);
    while (true) {
      const remaining = deadline - Date.now();
      if (remaining <= 0) throw new Error("Task polling timed out. The task may still be running.");
      const run = await this.tasks.get({ id }, { ...options, timeoutMs: Math.min(options.timeoutMs ?? 120000, remaining) });
      if (run.settled || run.state === "waiting" || run.input_request) return run;
      await new Promise<void>((resolve, reject) => {
        const signal = options.signal;
        const stop = () => { clearTimeout(timer); signal?.removeEventListener("abort", stop); reject(signal?.reason ?? new Error("Polling cancelled.")); };
        const timer = setTimeout(() => { signal?.removeEventListener("abort", stop); resolve(); }, Math.min(options.intervalMs ?? 1000, Math.max(0, deadline - Date.now())));
        if (signal?.aborted) stop(); else signal?.addEventListener("abort", stop, { once: true });
      });
    }
  }
}
