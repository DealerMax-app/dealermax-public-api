<div align="center">

<img src="assets/wordmark.png" alt="DealerMAX.app" width="280">

# DealerMAX API

OpenAPI 3.1 specification and examples for the DealerMAX REST API.

[![Docs](https://img.shields.io/badge/docs-developers.dealermax.app-FDB825)](https://developers.dealermax.app)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-3.1.0-3fb950)](openapi/dealer-public-api.json)
[![License: MIT](https://img.shields.io/badge/spec%20%26%20examples-MIT-blue)](LICENSE)

[Documentation](https://developers.dealermax.app) · [Quickstart](https://developers.dealermax.app/quickstart) · [API reference](https://developers.dealermax.app/api) · [Errors](https://developers.dealermax.app/errors) · [Status](https://status.dealermax.app)

</div>

---

## Contents

| Path | Description |
|---|---|
| [`openapi/dealer-public-api.json`](openapi/dealer-public-api.json) | OpenAPI 3.1 description of every endpoint in the [API reference](https://developers.dealermax.app/api), including the webhook notifications. |
| [`examples/`](examples/) | Runnable cURL, Node.js and Python examples. |

The API gives a server-side program access to the data and the services of one dealership account: inventory and published content, the technical catalog, vehicle lookups, valuation, rental calculations, document reading and studio images. Endpoints that read data from external sources, or generate images, are billed in credits. The developer portal is the reference for each endpoint.

## Base URL

```text
https://api.dealermax.app
```

All endpoints are served from this host. Paths start with `/dealer`.

## Authentication

Send an API key in the `X-Api-Key` header, or as `Authorization: Bearer`. Keys start with `dmx_` and belong to one dealership account. Keys are created in DealerMAX X, under **Settings > Developers**, and the full value is shown once. Send keys from server-side code only.

There are two key types: read only, and read and lookups. A read-only key is refused with `403` on the endpoints that require lookups. See [Authentication](https://developers.dealermax.app/authentication).

## First request

```bash
export DEALERMAX_API_KEY="dmx_..."

curl "https://api.dealermax.app/dealer/v1/pricing" \
  -H "X-Api-Key: $DEALERMAX_API_KEY"
```

A `200` response confirms that the key is valid. Vehicles for sale:

```bash
curl "https://api.dealermax.app/dealer/REWIND/listing?page_size=20" \
  -H "X-Api-Key: $DEALERMAX_API_KEY"
```

## Resources

| Resource | Endpoints | Reference |
|---|---|---|
| Inventory | Vehicles for sale (`REWIND`), used vehicles for no-scoring rental (`NOS`, *noleggio no scoring*), long-term rental offers (`NLT`), quality programs. | [Inventory](https://developers.dealermax.app/api/inventory) |
| Content | News, FAQ, videos, podcasts, search. | [Content](https://developers.dealermax.app/api/content) |
| Vehicle lookups | Plate, VIN, ownership transfers, last inspection, registry check. | [Vehicle lookups](https://developers.dealermax.app/api/vehicle-lookups) |
| Vehicle history | Vehicle history report, service records, supported brands. | [Vehicle history](https://developers.dealermax.app/api/vehicle-history) |
| Service schedule | Manufacturer maintenance schedule for a VIN. Asynchronous. | [Service schedule](https://developers.dealermax.app/api/service-schedule) |
| Factory equipment | Factory-fitted equipment for a VIN. | [Factory equipment](https://developers.dealermax.app/api/factory-equipment) |
| Documents | Registration document reading. Asynchronous. | [Documents](https://developers.dealermax.app/api/documents) |
| Company | Business register data from a VAT number. | [Company](https://developers.dealermax.app/api/company) |
| Valuation | Market quotes and valuations. | [Valuation](https://developers.dealermax.app/api/valuation) |
| Rental | Long-term rental quotes and offer sheets. | [Rental](https://developers.dealermax.app/api/rental) |
| Catalog | Brands, models, trims and technical sheets. | [Catalog](https://developers.dealermax.app/api/catalog) |
| Photos | Studio images generated from vehicle photographs. Asynchronous. | [Photos](https://developers.dealermax.app/api/photos) |
| Pricing | The credit price list. | [Pricing](https://developers.dealermax.app/api/pricing) |
| Webhooks | Signed notifications for asynchronous requests. | [Webhooks](https://developers.dealermax.app/webhooks) |

Billing modes and prices: [Credits](https://developers.dealermax.app/credits).

## Asynchronous requests and webhooks

Some endpoints answer `202` with an `id` and a `result_url`, and complete in the background. Retrieve the result with `GET {result_url}`, or register a webhook endpoint to receive `request.ready` and `request.failed` notifications. Notifications follow the Standard Webhooks signature scheme: [Async requests](https://developers.dealermax.app/async-requests), [Webhooks](https://developers.dealermax.app/webhooks), [Signature verification](https://developers.dealermax.app/webhooks/signatures). The examples include a signature verifier in Python and Node.js, tested with the public test vector.

## Errors

Every endpoint returns errors as `application/problem+json`:

```json
{
  "type": "https://developers.dealermax.app/errors/missing_api_key",
  "title": "Missing API key",
  "status": 401,
  "code": "missing_api_key",
  "detail": "Missing API key",
  "request_id": "c1ce05c9-edb3-47ed-aa0c-90565e4638b4"
}
```

Branch on `code`. It is stable; `detail` is always a string and is for people. A `validation_error` adds `errors`, a list of `{loc, msg, type}` objects, and a refused rental quote adds `available`. `request_id` is present on inventory, content and catalog errors. A response produced before the request reaches the API can have no JSON body: read the status first. Every code is listed in [Errors](https://developers.dealermax.app/errors).

## Rate limits

Limits are per key or per account, depending on the endpoint family, and are counted over one minute. A request over a limit returns `429` with a `Retry-After` header. The values are in [Rate limits](https://developers.dealermax.app/rate-limits).

## Versions

The specification is versioned in `info.version`. Changes to the API are listed in the [changelog](https://developers.dealermax.app/changelog), also available as an Atom feed.

The December 2026 documentation update refreshes five section descriptions and omits credit amounts from response examples. The schemas still describe the cost fields. To retrieve current service prices, call [`GET /dealer/v1/pricing`](https://developers.dealermax.app/api/pricing) with an API key.

## MCP server

A separate, keyless MCP server exposes public search tools to AI agents: [documentation](https://developers.dealermax.app/mcp), [source](https://github.com/DealerMax-app/dealermax-mcp). It does not use the API key of a dealership.

## License

The specification and the examples in this repository are released under the [MIT license](LICENSE). The licence of the content returned by the API is stated in the same file.

## Links

- Developer portal: https://developers.dealermax.app
- Service status: https://status.dealermax.app
- Support: support@dealermax.app
