import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "Stocker — Smart stock tracker",
    template: "%s · Stocker",
  },
  description:
    "Track real-time stock prices, build watchlists, follow market news and get AI-powered insights with Stocker.",
  keywords: [
    "stocks",
    "stock tracker",
    "watchlist",
    "market news",
    "investing",
    "stocker",
  ],
  openGraph: {
    title: "Stocker — Smart stock tracker",
    description:
      "Real-time quotes, watchlists, market news and AI-powered insights in one clean dashboard.",
    siteName: "Stocker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stocker — Smart stock tracker",
    description:
      "Real-time quotes, watchlists, market news and AI-powered insights in one clean dashboard.",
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
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        {children}
        <Toaster theme="dark" position="top-right" richColors />
      </body>
    </html>
  );
}
