import type { Metadata } from "next";
import { Gloock } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SkipLink } from "@/components/SkipLink";
import "./globals.css";

const gloock = Gloock({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gloock",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Innovation Lab",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={gloock.variable}>
      <head>
        <link rel="preconnect" href="https://use.typekit.net" />
        <link rel="preconnect" href="https://p.typekit.net" />
        <link rel="stylesheet" href="https://use.typekit.net/uag5dlc.css" />
      </head>
      <body>
        <div className="page-shell">
          <SkipLink />
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
