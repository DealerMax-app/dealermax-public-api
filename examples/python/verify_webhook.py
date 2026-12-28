"""Verify a DealerMAX webhook notification (Standard Webhooks, HMAC-SHA256).

    python verify_webhook.py    # checks the implementation against the public test vector
"""

import base64
import hashlib
import hmac
import time


def verify(secret, headers, body: bytes, seen: set, tolerance=300, now=None) -> str:
    """Return "ok", "duplicate" (reply 2xx, do not reprocess) or "rejected" (reply 4xx)."""
    now = time.time() if now is None else now
    if abs(now - int(headers["webhook-timestamp"])) > tolerance:
        return "rejected"
    key = base64.b64decode(secret.removeprefix("whsec_"))
    signed = (
        headers["webhook-id"].encode()
        + b"."
        + headers["webhook-timestamp"].encode()
        + b"."
        + body
    )
    expected = "v1," + base64.b64encode(hmac.new(key, signed, hashlib.sha256).digest()).decode()
    if not any(
        hmac.compare_digest(expected, part)
        for part in headers["webhook-signature"].split(" ")
    ):
        return "rejected"
    if headers["webhook-id"] in seen:
        return "duplicate"
    seen.add(headers["webhook-id"])
    return "ok"


if __name__ == "__main__":
    # Public test vector of the Standard Webhooks specification. Not a DealerMAX secret.
    secret = "whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw"
    headers = {
        "webhook-id": "msg_p5jXN8AQM9LWM0D4loKWxJek",
        "webhook-timestamp": "1614265330",
        "webhook-signature": "v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=",
    }
    body = b'{"test": 2432232314}'
    seen: set = set()
    now = 1614265330
    assert verify(secret, headers, body, seen, now=now) == "ok"
    assert verify(secret, headers, body, seen, now=now) == "duplicate"
    assert verify(secret, headers, body + b" ", set(), now=now) == "rejected"
    assert verify(secret, headers, body, set(), now=now + 3600) == "rejected"
    print("test vector: ok")
