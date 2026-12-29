"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "saved" | "local" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source: dark ? "footer" : "page" }),
      });

      const data = (await res.json()) as { mode?: string; message?: string; error?: string };

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Please enter a valid email address.");
        return;
      }

      if (data.mode === "database") {
        setStatus("saved");
        setMessage(data.message || "You're subscribed to the weekly Kolkata dispatch.");
      } else {
        setStatus("local");
        setMessage(
          data.message ||
            "Newsletter signup is in preview mode right now — saved locally in this browser."
        );
      }
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Unable to submit right now. Please try again shortly.");
    }
  }

  if (status === "saved" || status === "local") {
    return (
      <div
        role="status"
        className={`inline-flex items-start gap-2 rounded-2xl px-4 py-2.5 text-xs font-medium leading-relaxed ${
          dark
            ? "bg-sage/35 text-ivory border border-ivory/20"
            : "bg-sage/10 text-sage border border-sage/30"
        }`}
      >
        <Check className="h-3.5 w-3.5 mt-0.5 shrink-0" />
        <span>{message}</span>
      </div>
    );
  }

  return (
    <div className="space-y-1.5 max-w-sm">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <label htmlFor={`newsletter-${dark ? "dark" : "light"}`} className="sr-only">
          Email address for weekly Kolkata plans
        </label>
        <input
          id={`newsletter-${dark ? "dark" : "light"}`}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email for weekend plans"
          className={`flex-1 rounded-full px-4 py-2 text-xs outline-none transition-colors ${
            dark
              ? "bg-ivory/10 border border-ivory/20 text-ivory placeholder:text-ivory/50 focus:border-tram"
              : "bg-ivory border border-line text-ink placeholder:text-ink-muted focus:border-ink"
          }`}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors disabled:opacity-60 ${
            dark
              ? "bg-tram text-ink hover:bg-ivory"
              : "bg-ink text-ivory hover:bg-terracotta"
          }`}
        >
          {status === "submitting" ? "…" : "Join"}
        </button>
      </form>
      {status === "error" && (
        <p role="alert" className="text-[11px] text-tram pl-2">
          {message}
        </p>
      )}
    </div>
  );
}
