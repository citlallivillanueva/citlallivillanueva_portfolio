/**
 * Sends the shop forms (drop sign-up and custom-order request).
 *
 * The storage/email service isn't chosen yet. When VITE_SHOP_FORM_ENDPOINT is set,
 * submissions are POSTed there as JSON. Until then they open a pre-filled email to
 * Citlalli, so the forms already work without any account or key.
 */
import { contact } from "@/data/projects";

export type ShopForm =
  | { kind: "drop-signup"; email: string; name?: string }
  | { kind: "custom-order"; name: string; email: string; piece: string; details: string };

const endpoint = import.meta.env.VITE_SHOP_FORM_ENDPOINT as string | undefined;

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
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) throw new Error(`Form request failed (${res.status})`);
    return "sent";
  }
  const { subject, body } = asEmail(form);
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return "opened-email";
}
