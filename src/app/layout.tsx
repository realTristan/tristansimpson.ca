import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionPreferences } from "@/components/motion-preferences";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const NAME = "Tristan Simpson";

// Pages fade in with JavaScript, so without it everything would stay invisible
const SHOW_WITHOUT_SCRIPTS =
  "main [style*='opacity'], nav[style*='opacity'], nav [style*='opacity'] { opacity: 1 !important; transform: none !important; }";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: NAME, template: `%s | ${NAME}` },
  description:
    "Tristan Simpson is a software developer at TextNow and a University of Guelph co-op student who's built internal tools, banking systems and a really fast search engine.",
  authors: [{ name: NAME, url: SITE_URL }],
  alternates: { canonical: "./" },
  formatDetection: { email: false, address: false, telephone: false },
  // Each page's own title and description fill in the rest
  openGraph: { type: "website", locale: "en_CA", siteName: NAME, url: "./" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${figtree.variable} font-sans antialiased`}>
        <noscript>
          <style>{SHOW_WITHOUT_SCRIPTS}</style>
        </noscript>
        <MotionPreferences>{children}</MotionPreferences>
        <Analytics />
      </body>
    </html>
  );
}
