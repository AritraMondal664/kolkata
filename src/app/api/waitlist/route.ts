import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      email?: string;
      experienceSlug?: string;
      experienceTitle?: string;
    };
    const email = (body.email || "").trim().toLowerCase();
    const slug = (body.experienceSlug || "walk").slice(0, 60);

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
          "Live waitlist storage isn't connected yet. No payment has been taken — check back when guided walk dates open.",
      });
    }

    await db
      .insert(newsletterSubscribers)
      .values({
        id: `wl-${crypto.randomUUID()}`,
        email,
        source: `waitlist:${slug}`,
      })
      .onConflictDoNothing();

    return NextResponse.json({
      ok: true,
      mode: "database",
      message: `Thanks! We've noted your interest in "${body.experienceTitle || "this walk"}" and will email when dates open.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not save your request right now. Please try again." },
      { status: 500 }
    );
  }
}
