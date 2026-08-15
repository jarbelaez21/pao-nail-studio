import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Pao's Nail Studio | Miami Nail Salon",
  description:
    "Modern nail artistry in Miami. Detailed manicures, structured gel, extensions and custom nail art in an elevated studio experience.",
  metadataBase: new URL("https://paonailstudio.com"),
  openGraph: {
    title: "Pao's Nail Studio | Miami",
    description: "Polished. Precise. Unmistakably Pao.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
      <Analytics />
    </html>
  );
}
