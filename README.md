# PROXIMUS platform SDK

Connect your application to PROXIMUS chat, agents, security reviews, Blackout, Meltdown and Xray with one client. Create an API key in your PROXIMUS dashboard and enable the scopes required by your integration.

## Install

```sh
npm install @proximuslabs/platform@0.1.0-alpha.12
```

[npm package](https://www.npmjs.com/package/@proximuslabs/platform) - [GitHub source](https://github.com/PROXIMUS-RESEARCH-LABS-FOUNDATION/proximus-platform-sdk)

Choose TypeScript, JavaScript, Next.js, Python, Go or Rust in the [installation guide](https://www.proximus.sh/documentation/platform-sdk).

## Get started

```typescript
import { Proximus } from "@proximuslabs/platform";

const client = new Proximus({ apiKey: process.env.PROXIMUS_API_KEY! });
const result = await client.chat.complete({
  idempotency_key: crypto.randomUUID(),
  body: { model: "proxy-1", messages: [{ role: "user", content: "Reply READY" }] },
});
console.log(result.choices[0].message.content);
```

The default API URL is `https://api.proximus.sh`. Your key selects the workspace and Sandbox or Production environment. Keep the key on your backend and authenticate requests from your application's users.

## Requests and errors

Use a stable idempotency key when retrying the same operation with the same input. Requests do not retry automatically. Check the returned outcome before starting dependent work. A task may need input or fail even after it stops running.

Use the request timeout and cancellation options for your runtime. Cancelling a request does not cancel a server task, call the task cancellation method when needed.

## Billing

The billing group exposes subscription status, spending limits, wallet authorizations, renewal recovery and x402 credit purchases. Production keys need `billing:write` for purchases. Preserve request IDs and signed transactions across retries. Read the [Billing guide](https://www.proximus.sh/documentation/billing) before enabling automated spending.

## Documentation

- [Platform SDK guide](https://www.proximus.sh/documentation/platform-sdk)
- [API reference](https://www.proximus.sh/documentation/api-reference)
- [Authentication and scopes](https://www.proximus.sh/documentation/api-keys)
- [Protect payments and wallet actions](https://www.proximus.sh/documentation/security-protected-execution)

## Contributing

Examples, documentation improvements and bug reports are welcome. Include the client version, language and a minimal reproducible example. Remove API keys and private customer data before sharing.

## Development

The `typescript`, `python`, `go` and `rust` directories contain the clients. `operations.json` lists the API operations in this release. The [OpenAPI contract](https://www.proximus.sh/openapi.json) describes their HTTP endpoints.

In the standalone GitHub repository, install Node.js 22+, Python 3.11+, Go 1.23+ and Rust/Cargo. Then run:

```sh
npm install
npm test
```

The transport fixture starts a local HTTP server and checks all four clients without a production API key.

## License

Copyright PROXIMUS Research Labs Foundation. Eligible new contributions use the Public Code License 1.0 in LICENSE. Earlier Apache-2.0 grants remain effective as described in LICENSING.md.

## Licensing scope

See [LICENSING.md](LICENSING.md) for the effective boundary, the Anthropic group exclusion and restrictions on commercial AI-data use. Existing grants and third-party rights remain effective. Covered Material is source-available.
