"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Clock, User, X } from "lucide-react";
import { EXPERIENCES, getNeighborhoodById, type Experience } from "@/data/kolkata";

export function ExperiencesClient() {
  const [selected, setSelected] = useState<Experience | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [preferredMonth, setPreferredMonth] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected || !email.trim()) return;
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          experienceSlug: selected.slug,
          experienceTitle: selected.title,
          name: name.trim(),
          email: email.trim(),
          preferredMonth: preferredMonth.trim(),
        }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setFeedback({ ok: false, text: data.error || "Please check your email and try again." });
      } else {
        setFeedback({
          ok: true,
          text: data.message || "Your interest has been noted — we'll share upcoming dates.",
        });
        setName("");
        setEmail("");
        setPreferredMonth("");
      }
    } catch {
      setFeedback({ ok: false, text: "Network issue. Please try again shortly." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {EXPERIENCES.map((ex) => {
          const nb = getNeighborhoodById(ex.neighborhoodId);
          return (
            <article
              key={ex.id}
              className="overflow-hidden rounded-2xl border border-line bg-ivory flex flex-col"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={ex.image}
                  alt={ex.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/92 px-3 py-1 text-[11px] font-semibold text-ink">
                  {ex.category}
                </span>
                <span
                  className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold ${
                    ex.status === "pilot"
                      ? "bg-sage text-ivory"
                      : "bg-ink/80 text-ivory"
                  }`}
                >
                  {ex.status === "pilot" ? "Limited pilot" : "Waitlist"}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                  {nb?.name}
                </p>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {ex.title}
                </h2>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {ex.summary}
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                  <div className="flex items-center gap-4 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {ex.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3.5 w-3.5" /> {ex.hostType}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-xl font-bold text-ink">
                      ₹{ex.priceInr.toLocaleString("en-IN")}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(ex);
                        setFeedback(null);
                      }}
                      className="rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-ivory hover:bg-terracotta transition-colors"
                    >
                      Register interest
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="waitlist-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-line bg-ivory p-6 sm:p-7 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-cream text-ink hover:border-ink"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-8 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-terracotta">
                Small-group walk request
              </p>
              <h3
                id="waitlist-modal-title"
                className="font-serif text-2xl font-semibold text-ink"
              >
                {selected.title}
              </h3>
              <p className="text-xs text-ink-muted">
                {selected.duration} · ₹{selected.priceInr.toLocaleString("en-IN")} per guest (no payment required today)
              </p>
            </div>

            {feedback?.ok ? (
              <div className="rounded-2xl border border-sage/30 bg-sage/10 p-4 text-xs text-sage flex items-start gap-2">
                <Check className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{feedback.text}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label htmlFor="wl-name" className="block text-xs font-medium text-ink mb-1">
                    Your name
                  </label>
                  <input
                    id="wl-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aritra"
                    className="w-full rounded-xl border border-line bg-cream px-3.5 py-2 text-sm text-ink outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label htmlFor="wl-email" className="block text-xs font-medium text-ink mb-1">
                    Email address *
                  </label>
                  <input
                    id="wl-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-line bg-cream px-3.5 py-2 text-sm text-ink outline-none focus:border-terracotta"
                  />
                </div>
                <div>
                  <label htmlFor="wl-month" className="block text-xs font-medium text-ink mb-1">
                    When are you visiting? (optional)
                  </label>
                  <input
                    id="wl-month"
                    type="text"
                    value={preferredMonth}
                    onChange={(e) => setPreferredMonth(e.target.value)}
                    placeholder="e.g. January 2027"
                    className="w-full rounded-xl border border-line bg-cream px-3.5 py-2 text-sm text-ink outline-none focus:border-terracotta"
                  />
                </div>
                {feedback && !feedback.ok && (
                  <p role="alert" className="text-xs text-terracotta">
                    {feedback.text}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-terracotta-dark transition-colors disabled:opacity-60"
                >
                  {submitting ? "Sending request…" : "Notify me when dates open"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
