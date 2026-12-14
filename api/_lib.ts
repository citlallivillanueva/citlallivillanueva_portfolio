/** Shared helpers for the shop functions: env, Supabase REST and Resend. */

export const env = (name: string) => process.env[name]?.trim() || undefined;

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export const isEmail = (v: unknown): v is string =>
  typeof v === "string" && v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Calls the Supabase REST API (PostgREST) with the service-role key. */
export async function supabase(path: string, init: RequestInit & { prefer?: string } = {}) {
  const url = env("SUPABASE_URL");
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) throw new NotConfigured("Supabase");
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(init.prefer ? { Prefer: init.prefer } : {}),
      ...init.headers,
    },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return res;
}

type Email = {
  from: string;
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  reply_to?: string;
  headers?: Record<string, string>;
};

/** Sends one email, or a batch of up to 100, through Resend. */
export async function resend(emails: Email | Email[]) {
  const key = env("RESEND_API_KEY");
  if (!key) throw new NotConfigured("Resend");
  const batch = Array.isArray(emails);
  const res = await fetch(`https://api.resend.com/emails${batch ? "/batch" : ""}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(emails),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return res.json();
}

export class NotConfigured extends Error {
  constructor(service: string) {
    super(`${service} is not configured`);
  }
}

export const fromAddress = () => env("RESEND_FROM") ?? "KnittedbyCitlalli <onboarding@resend.dev>";
