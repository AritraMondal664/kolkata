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
              An insider&apos;s digital gateway to the City of Joy — helping
              travellers experience Kolkata like a local, without needing to
              know a local.
            </p>
            <NewsletterForm dark />
          </div>

          {/* Columns */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-tram">
              Discover
            </h3>
            <ul className="space-y-2 text-sm text-ivory/80">
              <li>
                <Link href="/explore" className="hover:text-ivory">
                  Explore Kolkata
                </Link>
              </li>
              <li>
                <Link href="/eat" className="hover:text-ivory">
                  Eat &amp; Drink
                </Link>
              </li>
              <li>
                <Link href="/map" className="hover:text-ivory">
                  The Kolkata Map
                </Link>
              </li>
              <li>
                <Link href="/culture" className="hover:text-ivory">
                  Culture &amp; Stories
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-tram">
              Go Further
            </h3>
            <ul className="space-y-2 text-sm text-ivory/80">
              <li>
                <Link href="/experiences" className="hover:text-ivory">
                  Experiences
                </Link>
              </li>
              <li>
                <Link href="/whats-on" className="hover:text-ivory">
                  What&apos;s On
                </Link>
              </li>
              <li>
                <Link href="/beyond" className="hover:text-ivory">
                  Beyond Kolkata
                </Link>
              </li>
              <li>
                <Link href="/durga-puja" className="hover:text-ivory">
                  Durga Puja Special
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-tram">
              Platform Architecture
            </h3>
            <p className="text-sm leading-relaxed text-ivory/75">
              Built on a $0 commercial-friendly stack: Next.js, Cloudflare,
              NeonDB (Postgres + Drizzle ORM), MapLibre GL JS + OpenFreeMap,
              Cloudflare R2, and Clerk-ready auth.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs">
              <Link
                href="/plan"
                className="underline underline-offset-4 text-tram hover:text-ivory"
              >
                Plan My Trip
              </Link>
              <Link
                href="/admin"
                className="underline underline-offset-4 text-ivory/70 hover:text-ivory"
              >
                Editorial Admin
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ivory/15 pt-6 text-xs text-ivory/55">
          <p>© {new Date().getFullYear()} kolkata. — Independent cultural tourism guide.</p>
          <p>Clearly labelled editorial recommendations · Zero intrusive banner ads</p>
        </div>
      </div>
    </footer>
  );
}
