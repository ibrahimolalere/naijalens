import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "lens 9 | Nigeria's Perspective",
    template: "%s | lens 9"
  },
  description: "Independent journal of reporting and analysis for the Nigerian media landscape. Breaking news, politics, and culture from a 9th-degree perspective.",
  keywords: ["Nigeria News", "Lagos News", "Nigerian Politics", "LENS 9", "Breaking News Nigeria", "Journalism Africa"],
  authors: [{ name: "lens 9 Editorial Team" }],
  creator: "lens 9 Media Group",
  publisher: "lens 9 Media Group",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://lens9.com",
    siteName: "lens 9",
    title: "lens 9 | Nigeria's Perspective",
    description: "High-performance news portal for the Nigerian media landscape.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "lens 9 - Nigeria's Perspective",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "lens 9 | Nigeria's Perspective",
    description: "Independent journal of reporting and analysis for the Nigerian media landscape.",
    creator: "@lens9",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://lens9.com",
  },
};

import { ThemeProvider } from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${merriweather.variable} font-sans antialiased bg-background text-foreground transition-colors duration-300`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
