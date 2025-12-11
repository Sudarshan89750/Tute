import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Titenium Engine - No-Code Visual App Builder",
  description: "Build full-stack applications visually with our premium no-code platform. Drag-and-drop interface, pre-built templates, and marketplace for sharing custom templates.",
  keywords: "no-code, visual builder, app development, templates, marketplace, full-stack",
  openGraph: {
    title: "Titenium Engine - No-Code Visual App Builder",
    description: "Build full-stack applications visually with our premium no-code platform",
    url: "https://titenium-engine.com",
    siteName: "Titenium Engine",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Titenium Engine - No-Code Visual App Builder",
    description: "Build full-stack applications visually with our premium no-code platform",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
