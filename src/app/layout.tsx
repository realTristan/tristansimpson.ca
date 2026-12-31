import { Providers } from "@/components/providers";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const description =
  "Tristan Simpson is a full stack developer and University of Guelph co-op student building internal tools, banking systems and fast search.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tristansimpson.ca"),
  title: {
    default: "Tristan Simpson",
    template: "%s | Tristan Simpson",
  },
  description,
  keywords: [
    "portfolio",
    "projects",
    "journey",
    "experience",
    "tristan",
    "simpson",
    "software developer",
    "full stack developer",
    "web developer",
    "software engineer",
    "textnow",
    "yncu",
    "university of guelph",
    "dominion lending",
    "engineering ambition",
    "hermes",
    "versa",
    "graphics",
    "rapier",
    "three.js",
    "react",
    "next.js",
    "typescript",
  ],
  authors: [{ name: "Tristan Simpson" }],
  creator: "Tristan Simpson",
  publisher: "Tristan Simpson",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    title: "Tristan Simpson",
    description,
    siteName: "Tristan Simpson",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${montserrat.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
