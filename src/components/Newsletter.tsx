import { useState } from "react";
import Reveal from "./Reveal";
import { useLanguage } from "../i18n";

export default function Newsletter() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Store the signup in the CMS; show the thank-you either way so a
    // static preview (no API) still feels right.
    fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, email }),
    }).catch(() => {});
    setSubmitted(true);
  };

  return (
    <section id="newsletter" className="scroll-mt-24 bg-brand-cream py-24 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-brand-yellow px-6 py-12 sm:rounded-[2.5rem] sm:px-14 sm:py-16 lg:px-20">
            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-balance font-display text-4xl font-semibold leading-[1.1] tracking-tight text-brand-ink sm:text-5xl">
                  {t.newsletter.heading}
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-brand-ink/70">
                  {t.newsletter.intro}
                </p>
              </div>

              <div aria-live="polite">
                {submitted ? (
                  <div className="animate-fade-up rounded-3xl bg-brand-ink px-8 py-10 text-center">
                    <span
                      aria-hidden="true"
                      className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-yellow/15 text-brand-yellow"
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M5 13l4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <p className="mt-4 font-display text-2xl font-semibold text-brand-yellow">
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
                        className="w-full rounded-2xl bg-brand-cream px-5 py-4 text-sm text-brand-charcoal placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-yellow"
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
                        className="w-full rounded-2xl bg-brand-cream px-5 py-4 text-sm text-brand-charcoal placeholder:text-brand-charcoal/50 focus:outline-none focus:ring-2 focus:ring-brand-yellow"
                      />
                    </div>
                    <button type="submit" className="btn-dark mt-3 w-full text-base">
                      {t.newsletter.subscribe}
                    </button>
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
