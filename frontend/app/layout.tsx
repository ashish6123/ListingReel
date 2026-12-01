import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ListingReel — Faceless Video Generator for Real Estate Agents",
  description:
    "Turn property listings into ready-to-post vertical videos with AI voiceover and captions in under 3 minutes.",
  // Google Search Console ownership proof, required for OAuth branding verification. Don't remove.
  verification: {
    google: "IX9MXwgvgF8IqGABS9gETJM5BnokNj_UUhsbXgf9t_Y",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
