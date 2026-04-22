import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import { ToastProvider } from "@/src/components/providers/toast-provider";
import { SITE_NAME, SITE_URL } from "@/src/lib/seo";

import "./globals.css";

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const displayFont = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Global emoji knowledge base with category pages, trending pages, multilingual support, and instant copy interactions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-950 text-slate-100">
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
