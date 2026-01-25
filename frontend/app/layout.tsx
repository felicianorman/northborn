import type { Metadata } from "next";
import { Geist, Geist_Mono, Special_Elite, Spectral } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const specialElite = Special_Elite({
  weight: "400",
  variable: "--font-special-elite",
  subsets: ["latin"],
});

const spectral = Spectral({
  weight: ["400", "600", "700"],
  variable: "--font-spectral",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Northborn - Blog",
  description: "A blog powered by Strapi and Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${specialElite.variable} ${spectral.variable} antialiased`}
      >
        <Navigation />
        {children}
      </body>
    </html>
  );
}
