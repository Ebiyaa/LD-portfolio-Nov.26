import type { Metadata } from "next";
import { Fraunces, Geist, Inter, Inter_Tight } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/site/Nav";
import TopBlur from "@/components/site/TopBlur";
import Footer from "@/components/site/Footer";
import FooterGate from "@/components/site/FooterGate";
import ThemeToggle from "@/components/site/ThemeToggle";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Reveal from "@/components/motion/Reveal";
import "./globals.css";
import "./motion.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Serif used inside the WeWire app mockups. Figma: "Fraunces SuperSoft 28pt" (SOFT 100, opsz 28).
const fraunces = Fraunces({ subsets: ["latin"], axes: ["SOFT", "opsz"], variable: "--font-fraunces" });

// Title and description shown in search results and link previews. Icons and the share image are
// file conventions (public/favicon.ico, app/icon1/2.png, apple-icon.png, opengraph-/twitter-image.jpg).
const TITLE = "Ebi-Yaa Kwaw | UX & Product Designer";
const DESCRIPTION =
  "UX & Product Designer | Fintech | From OTC desk to a $3B+ payments platform | Researching how AI agents will hold financial agency | MSc Interaction & Experience Design";

export const metadata: Metadata = {
  // Share images need absolute URLs; this is the live domain.
  metadataBase: new URL("https://www.ebi-yaa.com"),
  title: { default: TITLE, template: "%s | Ebi-Yaa Kwaw" },
  description: DESCRIPTION,
  openGraph: { type: "website", url: "/", title: TITLE, description: DESCRIPTION },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Before first paint: hold the first screen's text back until Reveal.tsx animates it in
// (skipped with reduced motion; cleared after 2.5s in case scripts never run).
const revealPending = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.dataset.revealPending='';setTimeout(function(){delete d.dataset.revealPending},2500)}}catch(e){}`;

// Before first paint: the saved theme (components/site/ThemeToggle), else the system setting.
const themeInit = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${interTight.variable} ${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        <Script id="reveal-pending" strategy="beforeInteractive">
          {revealPending}
        </Script>
        <TopBlur />
        <Nav />
        <main>{children}</main>
        <FooterGate>
          <Footer />
        </FooterGate>
        <ThemeToggle />
        <SmoothScroll />
        <Reveal />
        {/* Vercel Web Analytics: cookie-free page views. Only reports on Vercel deployments. */}
        <Analytics />
      </body>
    </html>
  );
}
