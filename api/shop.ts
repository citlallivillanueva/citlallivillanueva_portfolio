/**
 * POST /api/shop — saves a shop form.
 *   { kind: "drop-signup", email, name? }                   -> drop_signups (upsert by email)
 *   { kind: "custom-order", name, email, piece, details }   -> custom_orders, and emails Citlalli
 * Answers 503 { error: "not_configured" } until the Supabase env vars are set,
 * so the site falls back to opening a pre-filled email.
 */
import { NotConfigured, clean, env, escapeHtml, fromAddress, isEmail, json, resend, supabase } from "./_lib";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  // Honeypot: real visitors never fill the hidden "website" field.
  if (clean(body.website, 200)) return json({ ok: true });

  const email = clean(body.email, 254).toLowerCase();
  if (!isEmail(email)) return json({ error: "invalid_email" }, 400);

  try {
    if (body.kind === "drop-signup") {
      const name = clean(body.name, 120) || null;
      await supabase("drop_signups?on_conflict=email", {
        method: "POST",
        prefer: "resolution=merge-duplicates,return=minimal",
        // Signing up again re-subscribes someone who had unsubscribed.
        body: JSON.stringify({ email, name, unsubscribed_at: null }),
      });
      return json({ ok: true });
    }

    if (body.kind === "custom-order") {
      const order = {
        name: clean(body.name, 120),
        email,
        piece: clean(body.piece, 60),
        details: clean(body.details, 4000),
      };
      if (!order.name || !order.piece || !order.details) return json({ error: "missing_fields" }, 400);
      await supabase("custom_orders", {
        method: "POST",
        prefer: "return=minimal",
        body: JSON.stringify(order),
      });

      const owner = env("SHOP_OWNER_EMAIL");
      if (owner && env("RESEND_API_KEY")) {
        // The order is already saved, so a failed notification doesn't fail the request.
        await resend({
          from: fromAddress(),
          to: owner,
          reply_to: email,
          subject: `New custom order: ${order.piece} from ${order.name}`,
          html: `<p><strong>${escapeHtml(order.name)}</strong> (${escapeHtml(email)}) asked for a <strong>${escapeHtml(
            order.piece,
          )}</strong>.</p><p style="white-space:pre-wrap">${escapeHtml(order.details)}</p><p>Reply to this email to answer them.</p>`,
        }).catch((err) => console.error("Order notification failed", err));
      }
      return json({ ok: true });
    }

    return json({ error: "unknown_kind" }, 400);
  } catch (err) {
    if (err instanceof NotConfigured) return json({ error: "not_configured" }, 503);
    console.error(err);
    return json({ error: "server_error" }, 500);
  }
}
