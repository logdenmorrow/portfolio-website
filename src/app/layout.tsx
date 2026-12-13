import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://logannester.dev"),
  title: {
    default:
      "Logan Nester | Systems Administration, Infrastructure & AI-Assisted Development",
    template: "%s | Logan Nester",
  },
  description:
    "Personal technical portfolio for Logan Nester, an IT Support Analyst at KMK Law in Cincinnati focused on systems administration, infrastructure, and endpoint management.",
  applicationName: "Logan Nester Portfolio",
  authors: [{ name: "Logan Nester" }],
  creator: "Logan Nester",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://logannester.dev",
    siteName: "Logan Nester Portfolio",
    title:
      "Logan Nester | Systems Administration, Infrastructure & AI-Assisted Development",
    description:
      "Logan Nester, IT Support Analyst at KMK Law in Cincinnati, working across help desk support and systems administration.",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
