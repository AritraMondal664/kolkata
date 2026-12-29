import Link from "next/link";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="font-serif text-4xl font-bold tracking-tight text-ivory"
            >
              kolkata<span className="text-tram">.</span>
            </Link>
            <p className="text-sm leading-relaxed text-ivory/75 max-w-sm">
              An insider&apos;s cultural guide to the City of Joy — helping
              first-time visitors and locals alike explore Kolkata with honesty,
              context, and calm.
            </p>
            <NewsletterForm dark />
          </div>

          {/* Discover */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-tram">
              Discover
            </h3>
            <ul className="space-y-2 text-sm text-ivory/80">
              <li>
                <Link href="/explore" className="hover:text-ivory transition-colors">
                  Explore Kolkata
                </Link>
              </li>
              <li>
                <Link href="/eat" className="hover:text-ivory transition-colors">
                  Eat &amp; Drink
                </Link>
              </li>
              <li>
                <Link href="/map" className="hover:text-ivory transition-colors">
                  The Kolkata Map
                </Link>
              </li>
              <li>
                <Link href="/culture" className="hover:text-ivory transition-colors">
                  Culture &amp; Stories
                </Link>
              </li>
            </ul>
          </div>

          {/* Plan & Go */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-tram">
              Plan &amp; Go
            </h3>
            <ul className="space-y-2 text-sm text-ivory/80">
              <li>
                <Link href="/plan" className="hover:text-ivory transition-colors">
                  Trip Planner
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="hover:text-ivory transition-colors">
                  Guided Walks
                </Link>
              </li>
              <li>
                <Link href="/whats-on" className="hover:text-ivory transition-colors">
                  What&apos;s On
                </Link>
              </li>
              <li>
                <Link href="/beyond" className="hover:text-ivory transition-colors">
                  Beyond Kolkata
                </Link>
              </li>
              <li>
                <Link href="/durga-puja" className="hover:text-ivory transition-colors">
                  Durga Puja Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Visitor Essentials */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-tram">
              Visitor Essentials
            </h3>
            <p className="text-sm leading-relaxed text-ivory/75">
              First time in the city? Check airport transfers, Metro etiquette,
              cash &amp; UPI tips, closed museum days, and local customs before
              heading out.
            </p>
            <div className="rounded-xl border border-ivory/15 bg-ivory/5 px-4 py-3 text-xs text-ivory/80 space-y-1">
              <p>
                <strong className="text-ivory">Emergency:</strong> 112 ·{" "}
                <strong className="text-ivory">Police:</strong> 100 ·{" "}
                <strong className="text-ivory">Ambulance:</strong> 108
              </p>
              <p>
                <strong className="text-ivory">24×7 Tourist Helpline:</strong> 1363
              </p>
            </div>
            <div className="pt-1 flex flex-wrap gap-4 text-xs">
              <Link
                href="/guide"
                className="underline underline-offset-4 text-tram hover:text-ivory transition-colors"
              >
                Travel Guide
              </Link>
              <Link
                href="/about"
                className="underline underline-offset-4 text-ivory/75 hover:text-ivory transition-colors"
              >
                About &amp; Privacy
              </Link>
              <Link
                href="/about#corrections"
                className="underline underline-offset-4 text-ivory/75 hover:text-ivory transition-colors"
              >
                Corrections
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ivory/15 pt-6 text-xs text-ivory/55">
          <p>© {new Date().getFullYear()} kolkata. — Independent cultural travel guide.</p>
          <p>Always confirm hours &amp; holiday closures directly before travelling.</p>
        </div>
      </div>
    </footer>
  );
}
