#!/usr/bin/env bash
# Request the maintenance schedule of a VIN and poll until the request closes.
# Requires a read and lookups key; the request is billed. Needs curl and jq.
# Usage: async-request.sh <VIN> <BRAND>
set -euo pipefail
: "${DEALERMAX_API_KEY:?set DEALERMAX_API_KEY}"
BASE="${DEALERMAX_BASE_URL:-https://api.dealermax.app}"
VIN="${1:?VIN}"
BRAND="${2:?BRAND}"

accepted=$(curl -s -X POST "${BASE}/dealer/v1/lookup/service-schedule" \
  -H "X-Api-Key: ${DEALERMAX_API_KEY}" \
  -H "Content-Type: application/json" \
  -d "$(jq -n --arg vin "$VIN" --arg brand "$BRAND" '{vin: $vin, brand: $brand}')")
result_url=$(echo "$accepted" | jq -er '.result_url')

for _ in $(seq 1 120); do
  result=$(curl -s "$result_url" -H "X-Api-Key: ${DEALERMAX_API_KEY}")
  status=$(echo "$result" | jq -r '.status')
  if [ "$status" != "pending" ]; then
    echo "$result" | jq .
    exit 0
  fi
  sleep 5
done
echo "request still pending" >&2
exit 1
