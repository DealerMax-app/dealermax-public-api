// Request the maintenance schedule of a VIN and poll until the request closes.
// Requires a read and lookups key; the request is billed.
//   node async-request.mjs <VIN> <BRAND>
const base = process.env.DEALERMAX_BASE_URL ?? "https://api.dealermax.app";
const headers = { "X-Api-Key": process.env.DEALERMAX_API_KEY };
const [vin, brand] = process.argv.slice(2);
if (!vin || !brand) throw new Error("usage: node async-request.mjs <VIN> <BRAND>");

const accepted = await fetch(`${base}/dealer/v1/lookup/service-schedule`, {
  method: "POST",
  headers: { ...headers, "Content-Type": "application/json" },
  body: JSON.stringify({ vin, brand }),
});
if (accepted.status !== 202) {
  console.error(accepted.status, await accepted.text());
  process.exit(1);
}
const { result_url } = await accepted.json();

for (let attempt = 0; attempt < 120; attempt += 1) {
  const result = await (await fetch(result_url, { headers })).json();
  if (result.status !== "pending") {
    console.log(JSON.stringify(result, null, 2));
    process.exit(result.status === "ready" ? 0 : 1);
  }
  await new Promise((resolve) => setTimeout(resolve, 5000));
}
console.error("request still pending");
process.exit(1);
