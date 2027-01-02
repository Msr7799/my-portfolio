import DocumentShell from "@/components/DocumentShell";
import { Identity } from "@/components/Directory";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { AppProvider } from "@/context/AppContext";
import { Analytics } from "@vercel/analytics/react";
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
  metadataBase: new URL("https://portfolio-msr-bh.vercel.app"),
  other: {
    "google-adsense-account": "ca-pub-2259594031936212",
  },
  robots: { index: true, follow: true },
  verification: {
    google: "tedQd55zrvYnRtg8uOcxm7sTuI3AZhKVSyQU-2Gq9pg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <DocumentShell>
      <head>
        <Script id="theme-settings" strategy="beforeInteractive">{`(() => {
          let theme = "dark";
          try {
            const savedTheme = localStorage.getItem("theme");
            if (savedTheme === "light" || savedTheme === "dark") theme = savedTheme;
          } catch { /* Use defaults when storage is unavailable. */ }
          const root = document.documentElement;
          root.dataset.theme = theme;
        })();`}</Script>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2259594031936212"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Identity />
        <AppProvider>
          <div className="bg-noise" />
          {children}
          <Analytics />
        </AppProvider>
      </body>
    </DocumentShell>
  );
}
