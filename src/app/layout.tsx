import type { Metadata } from "next";
import { Inter, Fraunces, Cormorant_Garamond, Outfit, DM_Mono, Allura, Tangerine } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Metropolis is not on Google Fonts; Outfit is the closest geometric
// sans-serif stand-in and is exposed as --font-metropolis so label styles
// (uppercase, letterspaced) match the Elixir Royal computed look.
const metropolis = Outfit({
  variable: "--font-metropolis",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Per-template fonts (Jalur B — audit envelope.id round 2):
// DM Mono → Velvet uses this for modern/contemporary monospace labels
//   (envelope.id Velvet audit: font-family:'DM Mono' 4x)
// Allura → Heritage/Elixir script font for couple names
//   (envelope.id Elixir uses 'Belgan Aesthetic' — Allura is the closest
//   free Google Fonts alternative: elegant calligraphic script)
// Tangerine → Velvet script font for couple names
//   (envelope.id Velvet uses 'Starllet' — Tangerine is the closest free
//   alternative: refined, narrow, formal script)
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const tangerine = Tangerine({
  variable: "--font-tangerine",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karsa — Undangan yang mengerti hati",
  description:
    "Karsa adalah platform undangan pernikahan digital dengan personalisasi AI. Ceritakan kisah Anda, biarkan AI menulis ucapan untuk setiap tamu.",
  keywords: [
    "undangan digital",
    "undangan pernikahan",
    "Karsa",
    "karsa.id",
    "undangan online Indonesia",
    "AI love story",
  ],
  authors: [{ name: "Karsa" }],
  openGraph: {
    title: "Karsa — Undangan yang mengerti hati",
    description:
      "Undangan pernikahan digital dengan personalisasi AI. Momen pertama dimulai saat tamu membuka undangan.",
    siteName: "Karsa",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${fraunces.variable} ${cormorant.variable} ${metropolis.variable} ${dmMono.variable} ${allura.variable} ${tangerine.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
