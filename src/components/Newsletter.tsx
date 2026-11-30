import { useState } from "react";
import Reveal from "./Reveal";
import { useLanguage } from "../i18n";
import { Check } from "./icons";

type Status = "idle" | "sending" | "success" | "error";

export default function Newsletter() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, email }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="newsletter" className="scroll-mt-24 bg-brand-cream section">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] wash-dark px-6 py-12 sm:px-14 sm:py-16 lg:px-20">
            {/* Ambient blooms drifting behind the panel, purely decorative. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 animate-drift rounded-full bg-brand-yellow/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 animate-drift-slow rounded-full bg-brand-yellow/[0.07] blur-3xl"
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="eyebrow-light mb-5">{t.eyebrows.newsletter}</p>
                <h2 className="text-balance font-display text-3xl font-semibold leading-[1.15] tracking-tight text-brand-cream sm:text-4xl">
                  {t.newsletter.heading}
                </h2>
                <p className="mt-5 max-w-md text-body-lg text-brand-cream/70">
                  {t.newsletter.intro}
                </p>
              </div>

              <div aria-live="polite">
                {status === "success" ? (
                  <div className="animate-fade-up rounded-3xl bg-brand-ink px-8 py-10 text-center">
                    <span
                      aria-hidden="true"
                      className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-yellow/20 text-brand-yellow"
                    >
                      <Check size={22} />
                    </span>
                    <p className="mt-4 font-display text-2xl font-semibold text-brand-cream">
                      {t.newsletter.thanksTitle}
                    </p>
                    <p className="mt-2 text-white/80">
                      {t.newsletter.thanksBody}
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="rounded-3xl bg-white p-3 shadow-xl shadow-brand-ink/10"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="sr-only" htmlFor="newsletter-first-name">
                        {t.newsletter.firstName}
                      </label>
                      <input
                        id="newsletter-first-name"
                        type="text"
                        required
                        autoComplete="given-name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder={t.newsletter.firstName}
                        className="w-full rounded-2xl bg-brand-cream px-5 py-4 text-sm text-brand-charcoal placeholder:text-brand-charcoal/65 focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                      />
                      <label className="sr-only" htmlFor="newsletter-email">
                        {t.newsletter.email}
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.newsletter.email}
                        className="w-full rounded-2xl bg-brand-cream px-5 py-4 text-sm text-brand-charcoal placeholder:text-brand-charcoal/65 focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-primary mt-3 w-full text-base"
                    >
                      {status === "sending" ? "Subscribing…" : t.newsletter.subscribe}
                    </button>
                    {status === "error" && (
                      <p
                        role="alert"
                        className="mt-3 rounded-2xl bg-brand-charcoal/5 px-4 py-3 text-center text-sm font-medium text-brand-charcoal"
                      >
                        Something went wrong. Please try again in a moment.
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
