#!/usr/bin/env bash
# Look up a vehicle by plate. Requires a read and lookups key; the request is billed.
# Usage: plate-lookup.sh AB123CD
set -euo pipefail
: "${DEALERMAX_API_KEY:?set DEALERMAX_API_KEY}"
BASE="${DEALERMAX_BASE_URL:-https://api.dealermax.app}"
PLATE="${1:-AB123CD}"

curl -s "${BASE}/dealer/v1/lookup/plate/${PLATE}" \
  -H "X-Api-Key: ${DEALERMAX_API_KEY}"
