// List the vehicles for sale of the dealership. Replace REWIND with NOS or NLT for the other services.
const base = process.env.DEALERMAX_BASE_URL ?? "https://api.dealermax.app";
const response = await fetch(`${base}/dealer/REWIND/listing?page=1&page_size=20`, {
  headers: { "X-Api-Key": process.env.DEALERMAX_API_KEY },
});
const body = await response.json();
console.log(response.status, `${body.items?.length ?? 0} vehicles`);
for (const item of body.items ?? []) console.log(item.id_auto, item.nome_canonico);
