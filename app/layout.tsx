import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"]
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  title: "12 Trees Carpentry | Boutique Outdoor Carpentry in Melbourne",
  description:
    "Boutique outdoor carpentry for Melbourne homes, from decks and pergolas to fencing, gates and thoughtful renovation detail.",
  metadataBase: new URL("https://www.twelvetreescarpentry.com"),
  openGraph: {
    title: "12 Trees Carpentry",
    description:
      "Boutique outdoor carpentry for Melbourne homes, built with craftsmanship, detail and clear communication.",
    siteName: "12 Trees Carpentry",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
