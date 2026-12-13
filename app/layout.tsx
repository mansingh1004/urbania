import type { Metadata, Viewport } from "next";
import { Gilda_Display, Hanken_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Providers } from "@/components/Providers";
import { menus } from "@/lib/menus";
import { site } from "@/lib/site";
import "./globals.css";

const gilda = Gilda_Display({
  variable: "--font-gilda",
  weight: "400",
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Premium Force Urbania Rentals`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} | Travel Beyond Ordinary`,
    description: site.description,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#071827",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${gilda.variable} ${hanken.variable} antialiased`}
    >
      <body>
        {/* Without JavaScript, skip entrance effects and open every tab. The tab rule
            sits in the theme layer so it can beat Tailwind's own [hidden] rule. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}@layer theme{[data-tab-panel]{display:block!important}}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-gold px-5 py-3 font-semibold text-midnight focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar menus={menus} />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
