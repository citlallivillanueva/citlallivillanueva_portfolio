/** GET /api/unsubscribe?token=… — removes someone from the drop emails. */
import { supabase } from "./_lib";

const page = (text: string, status = 200) =>
  new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>KnittedbyCitlalli</title>
<body style="font-family:Georgia,serif;background:#FBFAF9;color:#1A1A1A;display:grid;place-items:center;min-height:90vh;text-align:center">
<div><p style="font-size:28px;font-style:italic">${text}</p><p><a href="/shop" style="color:#7A6B5C">Back to the shop</a></p></div>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(token)) return page("That link isn't valid.", 400);
  try {
    await supabase(`drop_signups?unsubscribe_token=eq.${token}&unsubscribed_at=is.null`, {
      method: "PATCH",
      prefer: "return=minimal",
      body: JSON.stringify({ unsubscribed_at: new Date().toISOString() }),
    });
    return page("You won't get drop emails anymore.");
  } catch (err) {
    console.error(err);
    return page("Something went wrong. Please try again later.", 500);
  }
}

// Mail apps may unsubscribe with a POST to the List-Unsubscribe link.
export const POST = GET;
