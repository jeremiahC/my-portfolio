import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import Script from "next/script";
import { site } from "@/content/site";
import { gaId } from "@/lib/analytics";
import { isLive, siteUrl } from "@/lib/env";
import { motionScript } from "@/lib/motion";
import { tokens } from "@/lib/tokens";
import "./tokens.css";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "600"], display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["600", "700"], display: "swap" });

// The self-hosted fonts go in front of the design system's font stacks.
const fontVars = {
  "--font-sans": `${inter.style.fontFamily}, ${tokens.type["font-sans"]}`,
  "--font-display": `${interTight.style.fontFamily}, ${tokens.type["font-display"]}`,
} as React.CSSProperties;

const title = `${site.name} · ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: site.description,
  robots: isLive ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { canonical: "/" },
  openGraph: { type: "website", title, description: site.description, url: "/", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description: site.description },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: tokens.color.navy,
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // .motion is added before paint by motionScript, so React must not fight over the class.
    <html lang="en" style={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        {children}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${gaId}");`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
