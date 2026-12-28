// Verify a DealerMAX webhook notification (Standard Webhooks, HMAC-SHA256).
//   node verify-webhook.mjs    # checks the implementation against the public test vector
import { createHmac, timingSafeEqual } from "node:crypto";
import { pathToFileURL } from "node:url";

export function verify(secret, headers, body, seen, tolerance = 300, now = Date.now() / 1000) {
  // Return "ok", "duplicate" (reply 2xx, do not reprocess) or "rejected" (reply 4xx).
  const timestamp = headers["webhook-timestamp"];
  if (Math.abs(now - Number(timestamp)) > tolerance) return "rejected";
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const signed = Buffer.concat([
    Buffer.from(`${headers["webhook-id"]}.${timestamp}.`),
    body,
  ]);
  const expected = Buffer.from(
    "v1," + createHmac("sha256", key).update(signed).digest("base64"),
  );
  const valid = headers["webhook-signature"].split(" ").some((part) => {
    const candidate = Buffer.from(part);
    return candidate.length === expected.length && timingSafeEqual(candidate, expected);
  });
  if (!valid) return "rejected";
  if (seen.has(headers["webhook-id"])) return "duplicate";
  seen.add(headers["webhook-id"]);
  return "ok";
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Public test vector of the Standard Webhooks specification. Not a DealerMAX secret.
  const secret = "whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw";
  const headers = {
    "webhook-id": "msg_p5jXN8AQM9LWM0D4loKWxJek",
    "webhook-timestamp": "1614265330",
    "webhook-signature": "v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=",
  };
  const body = Buffer.from('{"test": 2432232314}');
  const now = 1614265330;
  const seen = new Set();
  const results = [
    verify(secret, headers, body, seen, 300, now),
    verify(secret, headers, body, seen, 300, now),
    verify(secret, headers, Buffer.concat([body, Buffer.from(" ")]), new Set(), 300, now),
    verify(secret, headers, body, new Set(), 300, now + 3600),
  ];
  const expected = ["ok", "duplicate", "rejected", "rejected"];
  if (JSON.stringify(results) !== JSON.stringify(expected)) {
    console.error("test vector failed", results);
    process.exit(1);
  }
  console.log("test vector: ok");
}
