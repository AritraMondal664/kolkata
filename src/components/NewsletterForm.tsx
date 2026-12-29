"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const existing = JSON.parse(
        localStorage.getItem("kolkata_newsletter") || "[]"
      );
      localStorage.setItem(
        "kolkata_newsletter",
        JSON.stringify([...new Set([...existing, email.trim()])])
      );
    } catch {
      // ignore storage errors
    }
    setSubscribed(true);
    setEmail("");
  }

  if (subscribed) {
    return (
      <div
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium ${
          dark
            ? "bg-sage/40 text-ivory border border-ivory/20"
            : "bg-sage/10 text-sage border border-sage/30"
        }`}
      >
        <Check className="h-3.5 w-3.5" />
        You&apos;re on the Friday Kolkata letter list.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm">
      <input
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
        className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
          dark
            ? "bg-tram text-ink hover:bg-ivory"
            : "bg-ink text-ivory hover:bg-terracotta"
        }`}
      >
        Join
      </button>
    </form>
  );
}
