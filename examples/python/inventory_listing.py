"""List the vehicles for sale of the dealership.

    export DEALERMAX_API_KEY="dmx_..."
    pip install httpx
    python inventory_listing.py

Replace REWIND with NOS or NLT for the other services.
"""

import os

import httpx

base_url = os.getenv("DEALERMAX_BASE_URL", "https://api.dealermax.app")
headers = {"X-Api-Key": os.environ["DEALERMAX_API_KEY"]}

response = httpx.get(
    f"{base_url}/dealer/REWIND/listing",
    headers=headers,
    params={"page": 1, "page_size": 20},
    timeout=20,
)
body = response.json()
print(response.status_code, f"{len(body.get('items', []))} vehicles")
for item in body.get("items", []):
    print(item["id_auto"], item["nome_canonico"])
