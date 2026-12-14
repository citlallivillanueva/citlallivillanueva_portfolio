/**
 * Sends the shop forms (drop sign-up and custom-order request) to /api/shop, which
 * saves them in Supabase and emails custom orders to Citlalli through Resend.
 * If the function isn't available or configured yet (local dev, missing keys), the
 * form opens a pre-filled email to Citlalli instead, so it never dead-ends.
 */
import { contact } from "@/data/projects";

export type ShopForm =
  | { kind: "drop-signup"; email: string; name?: string; website?: string }
  | { kind: "custom-order"; name: string; email: string; piece: string; details: string; website?: string };

const ENDPOINT = "/api/shop";

export type SubmitResult = "sent" | "opened-email";

const asEmail = (form: ShopForm) => {
  if (form.kind === "drop-signup") {
    return {
      subject: "Notify me about the next KnittedbyCitlalli drop",
      body: `Please add me to the list for new collections.\n\nEmail: ${form.email}${form.name ? `\nName: ${form.name}` : ""}`,
    };
  }
  return {
    subject: `Custom order request: ${form.piece}`,
    body: `Name: ${form.name}\nEmail: ${form.email}\nPiece: ${form.piece}\n\n${form.details}`,
  };
};

export async function submitShopForm(form: ShopForm): Promise<SubmitResult> {
  let res: Response | undefined;
  try {
    res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(form),
    });
  } catch {
    res = undefined;
  }
  if (res?.ok) return "sent";
  // No function here (404/405) or not configured yet (503): fall back to email.
  if (!res || [404, 405, 503].includes(res.status)) {
    const { subject, body } = asEmail(form);
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return "opened-email";
  }
  throw new Error(`Form request failed (${res.status})`);
}
