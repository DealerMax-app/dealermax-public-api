// Look up a vehicle by plate. Requires a read and lookups key; the request is billed.
//   node plate-lookup.mjs AB123CD
const base = process.env.DEALERMAX_BASE_URL ?? "https://api.dealermax.app";
const plate = process.argv[2] ?? "AB123CD";
const response = await fetch(`${base}/dealer/v1/lookup/plate/${encodeURIComponent(plate)}`, {
  headers: { "X-Api-Key": process.env.DEALERMAX_API_KEY },
});
console.log(response.status, JSON.stringify(await response.json(), null, 2));
