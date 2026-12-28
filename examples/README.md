# Examples

The examples read the API key from the `DEALERMAX_API_KEY` environment variable and run on a server. The base URL is `https://api.dealermax.app`; `DEALERMAX_BASE_URL` overrides it.

```bash
export DEALERMAX_API_KEY="dmx_..."
```

| Example | cURL | Node.js (18 or later) | Python (`pip install httpx`) |
|---|---|---|---|
| Inventory listing | [`inventory-listing.sh`](curl/inventory-listing.sh) | [`inventory-listing.mjs`](node/inventory-listing.mjs) | [`inventory_listing.py`](python/inventory_listing.py) |
| Plate lookup | [`plate-lookup.sh`](curl/plate-lookup.sh) | [`plate-lookup.mjs`](node/plate-lookup.mjs) | [`plate_lookup.py`](python/plate_lookup.py) |
| Asynchronous request with polling | [`async-request.sh`](curl/async-request.sh) | [`async-request.mjs`](node/async-request.mjs) | [`async_request.py`](python/async_request.py) |
| Webhook signature verification | | [`verify-webhook.mjs`](node/verify-webhook.mjs) | [`verify_webhook.py`](python/verify_webhook.py) |

The plate lookup and the asynchronous request need a key of type *read and lookups*, and are billed: see [Credits](https://developers.dealermax.app/credits). The asynchronous example requests the maintenance schedule of a VIN and takes the VIN and the brand as arguments.

The webhook files run a check against the public Standard Webhooks test vector when executed directly:

```bash
node examples/node/verify-webhook.mjs
python examples/python/verify_webhook.py
```
