import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import { themeScript } from "@/components/ui/theme-toggle";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"] });
const departure = localFont({ variable: "--font-departure", src: "../fonts/DepartureMono-Regular.woff2" });

export const metadata: Metadata = {
  title: "Cofounder Design System",
  description: "Components built on design tokens extracted from cofounder.co.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${plexMono.variable} ${departure.variable}`}>
      <body className="min-h-dvh">
        <Script id="theme-init" strategy="beforeInteractive">{themeScript}</Script>
        {children}
      </body>
    </html>
  );
}
