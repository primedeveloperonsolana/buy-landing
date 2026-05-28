import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { STEALTH_MODE } from "@/lib/config";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Stealth metadata — completely empty to hide from scrapers
const stealthMetadata: Metadata = {
  title: " ",
  description: " ",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    noimageindex: true,
  },
};

// Launch metadata — full SEO + social cards
const launchMetadata: Metadata = {
  metadataBase: new URL("https://your-domain.vercel.app"),
  title: "$BUY",
  description: "No communication is needed when we all see the same thing.",
  openGraph: {
    title: "$BUY",
    description: "No communication is needed when we all see the same thing.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "$BUY",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "$BUY",
    description: "No communication is needed when we all see the same thing.",
    images: ["/opengraph-image.png"],
  },
};

export const metadata: Metadata = STEALTH_MODE ? stealthMetadata : launchMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
