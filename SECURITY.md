# Security policy

## Reporting a vulnerability

Send reports to **security@dealermax.app** with the affected host, steps to reproduce and the impact. Do not open public issues for security reports, and do not include API keys in plaintext. Acknowledgement within 5 business days; disclosure is coordinated, for up to 90 days. The policy and its scope are in [Security](https://developers.dealermax.app/security).

## API keys

A key belongs to one dealership account and authenticates every request made with it. Treat it as a secret:

- Store it in a secret manager or an environment variable. Keep it out of browser code, mobile bundles and repositories.
- Call the API from server-side code. Do not forward the key to a client.
- A key can have an expiry and can be deleted at any time in DealerMAX X, under **Settings > Developers**. A deleted key returns `401`.

If a key is exposed, delete it and create a new one.

## Webhooks

Verify the signature and the timestamp of every notification before processing it. See [Signature verification](https://developers.dealermax.app/webhooks/signatures).
