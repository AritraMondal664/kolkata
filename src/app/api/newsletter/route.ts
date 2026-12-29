import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; source?: string };
    const email = (body.email || "").trim().toLowerCase();
    const source = (body.source || "website").slice(0, 40);

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const db = getDb();
    if (!db) {
      return NextResponse.json({
        ok: true,
        mode: "preview",
        message:
          "Email dispatch isn't live yet — we didn't store your address on a server. Bookmark this page or check back soon.",
      });
    }

    await db
      .insert(newsletterSubscribers)
      .values({
        id: `sub-${crypto.randomUUID()}`,
        email,
        source,
      })
      .onConflictDoNothing();

    return NextResponse.json({
      ok: true,
      mode: "database",
      message: "You're subscribed to the Friday Kolkata letter.",
    });
  } catch {
    return NextResponse.json(
      { error: "Could not process signup right now. Please try again." },
      { status: 500 }
    );
  }
}
