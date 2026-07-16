import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://tpam.example";
const title = "TPAM — Own the Moments That Matter";
const description =
  "Buy and sell tickets to the world's biggest events. Every ticket is a verifiable token — impossible to fake, instant to transfer, and truly yours. Verified on blockchain.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · TPAM",
  },
  description,
  applicationName: "TPAM",
  keywords: [
    "tokenized tickets",
    "event tickets",
    "verified tickets",
    "ticket marketplace",
    "resale tickets",
    "anti-scalping",
    "blockchain tickets",
    "NFT tickets",
    "sports tickets",
    "concert tickets",
  ],
  authors: [{ name: "TPAM" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "TPAM",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
