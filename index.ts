// ============================================================================
// ORDER EMAIL (supabase/functions/order-email/index.ts)
// A Supabase Edge Function that sends two emails for every new order:
//   1. a "new order" mail to YOU
//   2. a confirmation mail to the CUSTOMER
// It is started by a Database Webhook on the "orders" table (event: Update).
// Emails are sent through Resend (resend.com).
//
// Secrets to set in Supabase > Edge Functions > Secrets:
//   RESEND_API_KEY  your Resend key
//   FROM_EMAIL      sender, for example: Shop <orders@jonathan-gan.com>
//   OWNER_EMAIL     your own inbox, where "new order" mails arrive
//   WEBHOOK_SECRET  a long random text, also added as header x-webhook-secret in the webhook
// (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically.)
// ============================================================================
import { createClient } from "npm:@supabase/supabase-js@2";

// Makes text safe to put inside an email (prevents customers injecting HTML)
const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

// Turns cents into a price text: 1500 becomes "€ 15,00"
const eur = (cents: number) =>
  new Intl.NumberFormat("en-NL", { style: "currency", currency: "EUR" }).format(cents / 100);

// Sends one email through Resend. A failure is only logged, so the other mail still goes out.
async function send(to: string, subject: string, html: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: Deno.env.get("FROM_EMAIL"), to, subject, html }),
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text());
}

Deno.serve(async (req) => {
  // 1. Only accept calls that carry your secret (otherwise anyone could trigger emails)
  if (req.headers.get("x-webhook-secret") !== Deno.env.get("WEBHOOK_SECRET")) {
    return new Response("forbidden", { status: 403 });
  }

  // 2. Only react once per order: when total_cents is filled in for the first time
  //    (place_order does this after all order lines are saved)
  const { type, record, old_record } = await req.json();
  if (type !== "UPDATE" || !record?.total_cents || old_record?.total_cents) {
    return new Response("skipped");
  }

  // 3. Load the order lines (service role = full access, only available inside this function)
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: items } = await db
    .from("order_items")
    .select("quantity, unit_price_cents, variant_label, products(name)")
    .eq("order_id", record.id);

  // 4. Build the shared parts of the emails
  const rows = (items ?? [])
    .map((i: any) => `<tr><td>${esc(i.products?.name)}${i.variant_label ? " (" + esc(i.variant_label) + ")" : ""}</td><td>${i.quantity} × ${eur(i.unit_price_cents)}</td></tr>`)
    .join("");
  // Shipping line (record.shipping_cents is saved by place_order). total_cents already includes shipping.
  const shipRow = `<tr><td>Shipping</td><td>${record.shipping_cents ? eur(record.shipping_cents) : "Free"}</td></tr>`;
  // Discount line, only when a code was used
  const discountRow = record.discount_cents
    ? `<tr><td>Discount (${esc(record.discount_code)})</td><td>-${eur(record.discount_cents)}</td></tr>`
    : "";
  const body = `<table cellpadding="6">${rows}${discountRow}${shipRow}</table><p><b>Total: ${eur(record.total_cents)}</b></p>`;
  const address = `${esc(record.first_name)} ${esc(record.last_name)}<br>${esc(record.street)}<br>` +
                  `${esc(record.postal_code)} ${esc(record.city)}<br>${esc(record.country)}`;
  const ref = String(record.id).slice(0, 8).toUpperCase(); // short order reference

  // 5. Mail to you
  await send(Deno.env.get("OWNER_EMAIL")!, `New order ${ref}`,
    `<h2>New order ${ref}</h2>${body}<p>${address}<br>${esc(record.email)}</p><p>Note: ${esc(record.note) || "-"}</p>`);

  // 6. Confirmation to the customer
  await send(record.email, `Your order ${ref}`,
    `<h2>Thank you for your order</h2>${body}<p>Shipping to:<br>${address}</p>` +
    `<p>You can follow your order in your account on jonathan-gan.com.</p>`);

  return new Response("ok");
});
