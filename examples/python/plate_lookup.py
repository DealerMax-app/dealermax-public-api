"""Look up a vehicle by plate. Requires a read and lookups key; the request is billed.

    pip install httpx
    python plate_lookup.py AB123CD
"""

import json
import os
import sys

import httpx

base_url = os.getenv("DEALERMAX_BASE_URL", "https://api.dealermax.app")
plate = sys.argv[1] if len(sys.argv) > 1 else "AB123CD"

response = httpx.get(
    f"{base_url}/dealer/v1/lookup/plate/{plate}",
    headers={"X-Api-Key": os.environ["DEALERMAX_API_KEY"]},
    timeout=30,
)
print(response.status_code, json.dumps(response.json(), indent=2))
