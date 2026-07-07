import type { Metadata } from "next";
import { Geist, Geist_Mono, Rajdhani } from "next/font/google";
import { Providers } from "@/components/effects/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ballintweaks.com"),
  title: {
    default: "Ballin Tweaks | Elevate Your Fortnite Performance",
    template: "%s | Ballin Tweaks",
  },
  description:
    "Professional Fortnite performance tweaks for lower input delay, higher FPS, better aim, and maximum consistency. Instant delivery for Xbox, PlayStation, and PC.",
  keywords: [
    "Fortnite tweaks",
    "Fortnite settings",
    "Fortnite FPS boost",
    "Fortnite input delay",
    "Fortnite console settings",
    "Ballin Tweaks",
  ],
  openGraph: {
    title: "Ballin Tweaks | Elevate Your Fortnite Performance",
    description:
      "Professional tweaks built for competitive Fortnite players — lower input delay, higher FPS, better aim, and maximum consistency.",
    url: "https://ballintweaks.com",
    siteName: "Ballin Tweaks",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ballin Tweaks | Elevate Your Fortnite Performance",
    description:
      "Professional tweaks built for competitive Fortnite players — lower input delay, higher FPS, better aim, and maximum consistency.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${rajdhani.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
