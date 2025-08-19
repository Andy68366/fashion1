import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";
import { UserProvider } from "@/contexts/UserContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Who What Wear - Celebrity Style and Fashion Trend Coverage",
  description: "Get the latest and greatest celebrity style, runway trends, and shopping suggestions from the fashion and beauty experts at Who What Wear.",
  keywords: "fashion, style, celebrity, trends, shopping, beauty, runway",
  authors: [{ name: "Who What Wear" }],
  openGraph: {
    title: "Who What Wear - Celebrity Style and Fashion Trend Coverage",
    description: "Get the latest and greatest celebrity style, runway trends, and shopping suggestions from the fashion and beauty experts at Who What Wear.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Who What Wear - Celebrity Style and Fashion Trend Coverage",
    description: "Get the latest and greatest celebrity style, runway trends, and shopping suggestions from the fashion and beauty experts at Who What Wear.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <UserProvider>
          <ClientBody>{children}</ClientBody>
        </UserProvider>
      </body>
    </html>
  );
}
