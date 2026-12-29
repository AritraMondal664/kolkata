import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center space-y-5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
        404 · Wrong lane
      </p>
      <h1 className="font-serif text-5xl sm:text-6xl font-semibold text-ink">
        Looks like this gully ends here.
      </h1>
      <p className="text-base text-ink-muted max-w-md">
        We couldn&apos;t find the page you were looking for. Head back to the
        main avenue or search across places, dishes, and trails.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-ivory hover:bg-terracotta-dark transition-colors"
        >
          Back home <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-ivory px-6 py-3 text-sm font-semibold text-ink hover:border-ink transition-colors"
        >
          Search Kolkata
        </Link>
      </div>
    </div>
  );
}
