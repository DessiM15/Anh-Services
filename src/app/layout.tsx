import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

const siteUrl = "https://anh-services.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Doan Financial Services | Your Financial Future, Secured",
    template: "%s | Doan Financial Services",
  },
  description:
    "Comprehensive financial services for individuals and families. Insurance (Medicare, Life, P&C, Health), Financial Planning, Retirement, Wealth Management, and Tax Strategy. 27+ years of experience. Sugar Land, TX.",
  keywords: [
    "financial services",
    "insurance advisor",
    "Medicare insurance",
    "life insurance",
    "retirement planning",
    "wealth management",
    "tax strategy",
    "financial planning",
    "P&C insurance",
    "health insurance",
    "Sugar Land TX",
    "Doan Financial Services",
    "independent financial advisor",
  ],
  authors: [{ name: "Anh Doan", url: siteUrl }],
  creator: "Doan Financial Services",
  publisher: "Doan Financial Services",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Doan Financial Services",
    title: "Doan Financial Services | Your Financial Future, Secured",
    description:
      "Protect what matters most. Comprehensive insurance, retirement planning, wealth management, and tax strategy — tailored to your life.",
    images: [
      {
        url: "/assets/doan-fs-logo.png",
        width: 1200,
        height: 630,
        alt: "Doan Financial Services",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
