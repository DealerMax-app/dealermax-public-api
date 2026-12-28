#!/usr/bin/env bash
# List the vehicles for sale of the dealership. Replace REWIND with NOS or NLT for the other services.
set -euo pipefail
: "${DEALERMAX_API_KEY:?set DEALERMAX_API_KEY}"
BASE="${DEALERMAX_BASE_URL:-https://api.dealermax.app}"

curl -s "${BASE}/dealer/REWIND/listing?page=1&page_size=20" \
  -H "X-Api-Key: ${DEALERMAX_API_KEY}"
