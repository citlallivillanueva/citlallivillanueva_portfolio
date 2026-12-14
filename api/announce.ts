/**
 * POST /api/announce — emails everyone on the drop list about a new collection.
 * Protected: send header `Authorization: Bearer <SHOP_ADMIN_TOKEN>`.
 * Body: { subject, message, link?, test? }  ("test": true sends only to SHOP_OWNER_EMAIL)
 */
import { NotConfigured, clean, env, escapeHtml, fromAddress, json, resend, supabase } from "./_lib";

type Signup = { email: string; name: string | null; unsubscribe_token: string };

export const config = { maxDuration: 60 };

export async function POST(request: Request) {
  const token = env("SHOP_ADMIN_TOKEN");
  if (!token || request.headers.get("authorization") !== `Bearer ${token}`) {
    return json({ error: "unauthorized" }, 401);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }
  const subject = clean(body.subject, 150);
  const message = clean(body.message, 5000);
  const link = clean(body.link, 500) || `${env("SITE_URL") ?? ""}/shop`;
  if (!subject || !message) return json({ error: "missing_fields" }, 400);

  try {
    let list: Signup[];
    if (body.test) {
      const owner = env("SHOP_OWNER_EMAIL");
      if (!owner) return json({ error: "SHOP_OWNER_EMAIL not set" }, 400);
      list = [{ email: owner, name: null, unsubscribe_token: "test" }];
    } else {
      const res = await supabase("drop_signups?select=email,name,unsubscribe_token&unsubscribed_at=is.null");
      list = await res.json();
    }

    const site = env("SITE_URL") ?? "";
    const emails = list.map((s) => {
      const unsubscribe = `${site}/api/unsubscribe?token=${s.unsubscribe_token}`;
      return {
        from: fromAddress(),
        to: s.email,
        subject,
        headers: { "List-Unsubscribe": `<${unsubscribe}>` },
        html: `<div style="font-family:Georgia,serif;max-width:560px;margin:auto;color:#1A1A1A">
<p>${s.name ? `Hi ${escapeHtml(s.name)},` : "Hi,"}</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>
<p><a href="${escapeHtml(link)}" style="display:inline-block;padding:14px 28px;background:#1A1A1A;color:#FBFAF9;text-decoration:none;letter-spacing:.2em;font-family:Arial,sans-serif;font-size:12px">SHOP THE DROP</a></p>
<p style="font-size:12px;color:#737373">You're getting this because you asked to hear about KnittedbyCitlalli drops. <a href="${unsubscribe}" style="color:#737373">Unsubscribe</a>.</p>
</div>`,
      };
    });

    for (let i = 0; i < emails.length; i += 100) await resend(emails.slice(i, i + 100));
    return json({ ok: true, sent: emails.length });
  } catch (err) {
    if (err instanceof NotConfigured) return json({ error: err.message }, 503);
    console.error(err);
    return json({ error: "server_error" }, 500);
  }
}
