import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { bio } from "@/data";
import { getSiteUrl, sanitizeForMeta } from "@/lib/site";
import { buildStructuredData } from "@/lib/structured-data";
import "./globals.css";

// Next has no metric overrides for Google Sans, so name the fallback explicitly.
const sans = Google_Sans({ subsets: ["latin"], variable: "--font-google", adjustFontFallback: false, fallback: ["Arial", "sans-serif"] });

const site = getSiteUrl();
const title = sanitizeForMeta(bio.seoTitle);
const description = sanitizeForMeta(bio.seoDescription);

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  keywords: [...bio.keywords],
  authors: [{ name: bio.preferredName, url: site }],
  creator: bio.preferredName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site,
    siteName: `${bio.preferredName} Portfolio`,
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        {children}
        <script
          type="application/ld+json"
          // JSON-LD is built from our own data, so it is safe to inline.
          dangerouslySetInnerHTML={{ __html: buildStructuredData() }}
        />
      </body>
    </html>
  );
}
