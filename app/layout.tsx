import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Self-hosted via next/font - preloaded, font-display: swap, zero layout shift.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
  display: "swap",
});

// Shared defaults only. Every page sets its own alternates.canonical and openGraph
// (title, description, url) - never add a canonical here or every page inherits it.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.digitales.pk"),
  title: {
    default: "Digital Marketing Agency in Pakistan, UK & USA | Digitales",
    template: "%s | Digitales",
  },
  description:
    "Full-service digital marketing agency and performance marketing agency delivering data-driven digital marketing services, SEO, media buying, and custom software solutions across PK, UK, and USA.",
  openGraph: { siteName: "Digitales", type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
  alternates: {
    languages: {
      "en-PK": "https://www.digitales.pk",
      "en-GB": "https://digitalesuk.com",
      "en-US": "https://digitalesusa.org",
    },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  // Google Search Console ownership check (same value as the DNS TXT record).
  verification: { google: "lWk2iRjivak4QLKTWqtyLqaUHVTTZckuDNmoz534lpw" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${mono.variable}`}
    >
      <head>
        {/* Google tag (GTM-599GNNVC), first in <head> as Google asks. Only one Google tag per page. */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-599GNNVC" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`,
          }}
        />
      </head>
      <body>
        <Navbar />
        <main className="min-w-0 overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
