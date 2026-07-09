import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.nriuniversity.edu.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NRI University - Excellence in Education | Premier Institution",
    template: "%s | NRI University",
  },
  description:
    "Welcome to NRI University - a premier institution offering world-class education, innovative research, and a vibrant campus experience. Explore our programs, faculty, and campus life.",
  keywords: [
    "university",
    "college",
    "education",
    "NRI University",
    "higher education",
    "admissions",
    "courses",
    "campus",
    "faculty",
    "placements",
  ],
  authors: [{ name: "NRI University" }],
  creator: "NRI University",
  publisher: "NRI University",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "NRI University - Excellence in Education",
    description:
      "Premier institution offering world-class education, innovative research, and a vibrant campus experience.",
    url: siteUrl,
    type: "website",
    locale: "en_US",
    siteName: "NRI University",
  },
  twitter: {
    card: "summary_large_image",
    title: "NRI University - Excellence in Education",
    description:
      "Premier institution offering world-class education, innovative research, and a vibrant campus experience.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0F3D91" },
    { media: "(prefers-color-scheme: dark)", color: "#071d4a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-white font-body antialiased">
        {children}
      </body>
    </html>
  );
}
