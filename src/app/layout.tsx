import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import AIChatButton from "@/components/AIChatButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NewAgeSys Solutions — Solving tomorrow’s problems, today",
  description:
    "NewAgeSys is a group of four specialist companies — recruiting, software & AI, clinical data, and government facility services — serving Fortune 1000 clients from Princeton, NJ and Kochi, India since 1994.",
};

export const viewport: Viewport = {
  themeColor: "#04154c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <body>
        {/* Marks JS as available before paint so the hero intro can start hidden. */}
        <Script id="js-flag" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js')"}
        </Script>
        <SmoothScroll>{children}</SmoothScroll>
        <AIChatButton />
      </body>
    </html>
  );
}
