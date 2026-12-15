import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { bio } from "@/data";
import "./globals.css";

// Next has no metric overrides for Google Sans, so name the fallback explicitly.
const sans = Google_Sans({ subsets: ["latin"], variable: "--font-google", adjustFontFallback: false, fallback: ["Arial", "sans-serif"] });

export const metadata: Metadata = {
  title: bio.seoTitle,
  description: bio.seoDescription,
  keywords: [...bio.keywords],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
