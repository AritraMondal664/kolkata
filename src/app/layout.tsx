import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://kolkata-guide.netlify.app"
  ),
  title: {
    default: "kolkata. — Experience the City of Joy Like a Local",
    template: "%s",
  },
  description:
    "An insider's guide to Kolkata: dish-first food discovery, interactive heritage trails, living culture, first-timer essentials, and neighbourhood-smart trip planning.",
  openGraph: {
    title: "kolkata. — Experience the City of Joy Like a Local",
    description:
      "Dish-first food discovery, interactive trails, Metro tips, and first-timer guidance for Kolkata.",
    type: "website",
    locale: "en_IN",
    images: ["/images/victoria-memorial.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "kolkata. — Experience the City of Joy Like a Local",
    description:
      "Food, history, walking trails, and practical guidance for exploring Kolkata.",
    images: ["/images/victoria-memorial.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-cream text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-ivory"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
