import type { Metadata } from "next";
import { Inter, Fraunces, Cormorant_Garamond, Outfit } from "next/font/google";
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
        className={`${inter.variable} ${fraunces.variable} ${cormorant.variable} ${metropolis.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
