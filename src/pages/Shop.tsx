import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import usePageTitle from "@/hooks/use-page-title";
import { submitShopForm, type ShopForm, type SubmitResult } from "@/lib/shop-forms";
import knitImg from "@/assets/work/knit-1.jpg";
import knitHood from "@/assets/projects/knittedbycitlalli/03.jpg";

const INSTAGRAM = "https://instagram.com/knittedbycitlalli";

const PIECES = ["Balaclava", "Hood", "Hat", "Scarf", "Other"];

type Status = "idle" | "sending" | SubmitResult | "error";

const fieldClass =
  "w-full border-b border-foreground/30 bg-transparent py-3 font-sans text-base text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none transition-colors";

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="block">
    <span className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">{label}</span>
    {children}
  </label>
);

const StatusNote = ({ status, sentText }: { status: Status; sentText: string }) => {
  if (status === "sent") return <p className="font-sans text-sm text-foreground" role="status">{sentText}</p>;
  if (status === "opened-email")
    return (
      <p className="font-sans text-sm text-foreground/70" role="status">
        Your email app opened with the message ready. Just press send.
      </p>
    );
  if (status === "error")
    return (
      <p className="font-sans text-sm text-red-700" role="alert">
        Something went wrong. Please try again, or write on Instagram.
      </p>
    );
  return null;
};

const useSubmit = () => {
  const [status, setStatus] = useState<Status>("idle");
  const submit = async (form: ShopForm) => {
    setStatus("sending");
    try {
      setStatus(await submitShopForm(form));
    } catch {
      setStatus("error");
    }
  };
  return { status, submit };
};

const buttonClass =
  "inline-flex items-center justify-center gap-3 border border-foreground bg-foreground px-8 py-4 font-sans text-xs uppercase tracking-[0.3em] text-background transition-colors duration-500 hover:bg-transparent hover:text-foreground disabled:opacity-50";

const DropSignup = () => {
  const { status, submit } = useSubmit();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    submit({
      kind: "drop-signup",
      email: String(data.get("email")),
      name: String(data.get("name") || "") || undefined,
      website: String(data.get("website") || ""),
    });
  };
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Email">
          <input name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={fieldClass} />
        </Field>
        <Field label="Name (optional)">
          <input name="name" type="text" autoComplete="name" placeholder="Your name" className={fieldClass} />
        </Field>
      </div>
      <button type="submit" disabled={status === "sending"} className={buttonClass}>
        {status === "sending" ? "Sending…" : "Notify me"}
      </button>
      <StatusNote status={status} sentText="You're on the list. You'll hear first when the next collection drops." />
    </form>
  );
};

const CustomOrder = () => {
  const { status, submit } = useSubmit();
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    submit({
      kind: "custom-order",
      name: String(data.get("name")),
      email: String(data.get("email")),
      piece: String(data.get("piece")),
      details: String(data.get("details")),
      website: String(data.get("website") || ""),
    });
  };
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name">
          <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={fieldClass} />
        </Field>
        <Field label="Email">
          <input name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={fieldClass} />
        </Field>
      </div>
      <Field label="Piece">
        <select name="piece" required defaultValue="" className={fieldClass}>
          <option value="" disabled>
            Choose a piece
          </option>
          {PIECES.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </Field>
      <Field label="Details">
        <textarea
          name="details"
          required
          rows={4}
          placeholder="Colours, yarn, size, when you need it…"
          className={`${fieldClass} resize-y`}
        />
      </Field>
      <button type="submit" disabled={status === "sending"} className={buttonClass}>
        {status === "sending" ? "Sending…" : "Send request"}
      </button>
      <StatusNote status={status} sentText="Thank you! Citlalli will reply by email about your piece." />
    </form>
  );
};

/** KnittedbyCitlalli shop: limited drops, so it shows an empty state plus sign-up and custom orders. */
const Shop = () => {
  usePageTitle("Shop — KnittedbyCitlalli");
  return (
    <div className="presentation min-h-screen bg-background text-foreground">
      <nav className="px-8 md:px-16 py-8 flex justify-between items-center">
        <Link
          to="/"
          className="inline-flex items-center gap-3 font-sans text-xs tracking-[0.3em] uppercase hover:text-taupe transition-colors duration-500"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          <span className="sm:hidden">Home</span>
          <span className="hidden sm:inline">Citlalli Villanueva</span>
        </Link>
        <Link
          to="/portfolio"
          className="font-sans text-xs tracking-[0.3em] uppercase hover:text-taupe transition-colors duration-500"
        >
          Portfolio
        </Link>
      </nav>

      <main className="px-8 md:px-16 lg:px-32 max-w-7xl mx-auto pb-24">
        <section className="py-12 md:py-20 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="overflow-hidden bg-border aspect-[4/5] opacity-0 animate-fade-in">
            <img
              src={knitImg}
              alt="Model in a dotted hand-knitted balaclava sitting on a white bed"
              className="size-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <p
              className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground opacity-0 animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              Shop · Limited drops
            </p>
            <h1
              className="font-serif text-5xl md:text-7xl font-light tracking-tight opacity-0 animate-fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              KnittedbyCitlalli
            </h1>
            <p
              className="font-sans text-base md:text-lg text-foreground/60 font-light leading-relaxed max-w-md opacity-0 animate-fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              Hand-knitted pieces made slowly, one at a time. Each collection is a small, one-off drop: once it's
              gone, it's gone.
            </p>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 font-sans text-xs tracking-[0.3em] uppercase hover:text-taupe transition-colors duration-500 opacity-0 animate-fade-in"
              style={{ animationDelay: "0.8s" }}
            >
              Follow on Instagram <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
          </div>
        </section>

        <section id="collection" className="border-t border-border py-16 md:py-24 text-center">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">Current collection</p>
          <h2 className="mt-6 font-serif text-4xl md:text-6xl font-light italic tracking-tight">
            No collection available right now
          </h2>
          <p className="mx-auto mt-6 max-w-lg font-sans text-base text-foreground/60 font-light leading-relaxed">
            The next drop is in the works. Leave your email below and you'll be the first to know when the next one
            opens.
          </p>
        </section>

        <section id="notify" className="border-t border-border py-16 md:py-24 grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">01 — Next drop</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-light tracking-tight">Get notified</h2>
            <p className="mt-4 max-w-sm font-sans text-base text-foreground/60 font-light leading-relaxed">
              One email when a new collection launches, with the link to buy before it sells out. No spam.
            </p>
          </div>
          <DropSignup />
        </section>

        <section
          id="custom"
          className="border-t border-border py-16 md:py-24 grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20"
        >
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">02 — Made for you</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-light tracking-tight">Custom orders</h2>
            <p className="mt-4 max-w-sm font-sans text-base text-foreground/60 font-light leading-relaxed">
              Looking for something specific? Tell me the piece, colours and size, and I'll get back to you about
              timing and price.
            </p>
            <img
              src={knitHood}
              alt="Model in a pale blue knitted hood on a subway platform"
              loading="lazy"
              className="mt-10 hidden aspect-[4/3] w-full max-w-sm object-cover md:block"
            />
          </div>
          <CustomOrder />
        </section>
      </main>
    </div>
  );
};

export default Shop;
