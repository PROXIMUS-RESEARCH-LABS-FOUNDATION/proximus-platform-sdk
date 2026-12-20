# PROXIMUS platform SDK

Connect your application to PROXIMUS chat, agents, security reviews, Blackout, Meltdown and Xray with one client. Create an API key in your PROXIMUS dashboard and enable the scopes required by your integration.

## Install

Follow the [Python installation instructions](https://www.proximus.sh/documentation/platform-sdk) to install the public release and configure your project.

## Get started

The [platform SDK guide](https://www.proximus.sh/documentation/platform-sdk) includes complete examples for your language and the available API groups.

The default API URL is `https://api.proximus.sh`. Your key selects the workspace and Sandbox or Production environment. Keep the key on your backend and authenticate requests from your application's users.

## Requests and errors

Use a stable idempotency key when retrying the same operation with the same input. Requests do not retry automatically. Check the returned outcome before starting dependent work. A task may need input or fail even after it stops running.

Use the request timeout and cancellation options for your runtime. Cancelling a request does not cancel a server task, call the task cancellation method when needed.

## Documentation

- [Platform SDK guide](https://www.proximus.sh/documentation/platform-sdk)
- [API reference](https://www.proximus.sh/documentation/api-reference)
- [Authentication and scopes](https://www.proximus.sh/documentation/api-keys)
- [Protect payments and wallet actions](https://www.proximus.sh/documentation/security-protected-execution)

## Contributing

Examples, documentation improvements and bug reports are welcome. Include the client version, language and a minimal reproducible example. Remove API keys and private customer data before sharing.

## License

Copyright PROXIMUS Research Labs Foundation. Eligible new contributions use the Public Code License 1.0 in LICENSE. Earlier Apache-2.0 grants remain effective as described in LICENSING.md.

## Licensing scope

See [LICENSING.md](LICENSING.md) for the effective boundary, the Anthropic group exclusion and restrictions on commercial AI-data use. Existing grants and third-party rights remain effective. Covered Material is source-available.
