/**
 * Fake a PayControl checkout.paid webhook (no real payment).
 *
 * Usage (PowerShell from repo root):
 *   node scripts/test-paid-webhook.mjs
 *   node scripts/test-paid-webhook.mjs https://www.portugaliptvpro.shop
 *
 * Needs PAYCONTROL_WEBHOOK_SECRET in .env.local (same as Vercel).
 */
import crypto from "crypto";
import fs from "fs";
import path from "path";

function loadEnvLocal() {
  const file = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i === -1) continue;
    const key = t.slice(0, i).trim();
    let val = t.slice(i + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvLocal();

let secret = process.env.PAYCONTROL_WEBHOOK_SECRET?.trim() || "";
if (
  (secret.startsWith('"') && secret.endsWith('"')) ||
  (secret.startsWith("'") && secret.endsWith("'"))
) {
  secret = secret.slice(1, -1).trim();
}
if (!secret) {
  console.error("Missing PAYCONTROL_WEBHOOK_SECRET in .env.local");
  process.exit(1);
}
const secretFp = crypto.createHash("sha256").update(secret).digest("hex").slice(0, 8);
console.log("local secretLen", secret.length, "secretFp", secretFp);
console.log("local unix t", Math.floor(Date.now() / 1000));

const base = (process.argv[2] || "https://www.portugaliptvpro.shop").replace(/\/$/, "");
const url = `${base}/api/paycontrol/webhook`;
// Prefix = market (PT/ES/FR/NL). PT hub forwards non-PT orders to that site.
const market = (process.env.TEST_MARKET || "PT").toUpperCase();
const orderId = `${market}-TEST-${Date.now()}`;

const bodyObj = {
  id: 999001,
  at: new Date().toISOString(),
  type: "checkout.paid",
  checkout: {
    id: 999001,
    link_id: null,
    link_name: "manual-test",
    buyer_id: "test_buyer",
    order_id: orderId,
    email: "test-buyer@example.com",
    name: "Test Buyer",
    amount: 2500,
    currency: "EUR",
    status: "paid",
    url: null,
    paid_at: new Date().toISOString(),
    payment: {
      email: "test-buyer@example.com",
      name: "Test Buyer",
    },
  },
};

const rawBody = JSON.stringify(bodyObj);

// Sign with server time — local Windows clock can be minutes/hours off and fail the 5‑min window.
let serverUnix = Math.floor(Date.now() / 1000);
try {
  const probe = await fetch(base + "/", { method: "HEAD", redirect: "follow" });
  const dateHdr = probe.headers.get("date");
  if (dateHdr) {
    const ms = Date.parse(dateHdr);
    if (Number.isFinite(ms)) serverUnix = Math.floor(ms / 1000);
  }
} catch {
  /* keep local time */
}
const localUnix = Math.floor(Date.now() / 1000);
const skewSec = localUnix - serverUnix;
console.log("server unix t", serverUnix, "local skew sec", skewSec);
if (Math.abs(skewSec) > 60) {
  console.log("WARNING: PC clock is off by", Math.round(Math.abs(skewSec) / 60), "min — using server time to sign.");
}

const t = String(serverUnix);
const v1 = crypto.createHmac("sha256", secret).update(`${t}.${rawBody}`).digest("hex");
const signature = `t=${t},v1=${v1}`;

console.log("POST", url);
console.log("order_id", orderId);

const res = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-Paycontrol-Signature": signature,
  },
  body: rawBody,
});

const text = await res.text();
console.log("status", res.status);
console.log("body", text);

if (res.ok) {
  console.log("\nWebhook accepted.");
  try {
    const j = JSON.parse(text);
    console.log("mail result:", JSON.stringify(j.mail, null, 2));
    if (j.mail?.status === "sent" && j.mail?.adminSent) {
      console.log("Admin mail should be in ORDER_NOTIFY_EMAIL (check spam):");
      console.log(`[Paid] #${orderId} — 25.00 EUR`);
      console.log("notifyTo:", j.mail.notifyTo);
    } else if (j.mail?.status === "failed") {
      console.error("SMTP failed:", j.mail.error);
    } else if (j.mail?.status === "skipped") {
      console.error("SMTP not configured on Vercel:", j.mail.reason);
    }
  } catch {
    console.log("Check ORDER_NOTIFY_EMAIL + Vercel logs.");
  }
} else {
  console.error("\nFailed.");
  try {
    const j = JSON.parse(text);
    if (j.secretFp && j.secretFp !== secretFp) {
      console.error("Vercel secretFp differs from local — env on Vercel is NOT the same value.");
      console.error("localFp", secretFp, "vercelFp", j.secretFp, "vercelLen", j.secretLen);
    } else if (j.reason === "expired") {
      console.error("PC clock skew > 5 minutes vs Vercel. Fix Windows time (sync clock).");
    } else if (j.secretFp === secretFp) {
      console.error("Same secret fingerprint but still rejected — check reason:", j.reason);
    }
  } catch {
    /* ignore */
  }
  process.exit(1);
}
