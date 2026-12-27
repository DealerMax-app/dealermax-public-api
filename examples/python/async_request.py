"""Request the maintenance schedule of a VIN and poll until the request closes.

Requires a read and lookups key; the request is billed.

    pip install httpx
    python async_request.py <VIN> <BRAND>
"""

import json
import os
import sys
import time

import httpx

base_url = os.getenv("DEALERMAX_BASE_URL", "https://api.dealermax.app")
headers = {"X-Api-Key": os.environ["DEALERMAX_API_KEY"]}
vin, brand = sys.argv[1], sys.argv[2]

with httpx.Client(headers=headers, timeout=30) as client:
    accepted = client.post(
        f"{base_url}/dealer/v1/lookup/service-schedule",
        json={"vin": vin, "brand": brand},
    )
    if accepted.status_code != 202:
        sys.exit(f"{accepted.status_code} {accepted.text}")
    result_url = accepted.json()["result_url"]

    for _ in range(120):
        result = client.get(result_url).json()
        if result["status"] != "pending":
            print(json.dumps(result, indent=2))
            sys.exit(0 if result["status"] == "ready" else 1)
        time.sleep(5)

sys.exit("request still pending")
