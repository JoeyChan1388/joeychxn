import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { CursorDot } from "@/components/CursorDot";
import { InlineScript } from "@/components/InlineScript";
import { IntroLoader } from "@/components/IntroLoader";
import { Magnetic } from "@/components/Magnetic";
import { MorphMenu } from "@/components/MorphMenu";
import { MusicPlayer } from "@/components/MusicPlayer";
import { SiteFooter } from "@/components/SiteFooter";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/content/site";
import { INTRO_SEEN_KEY } from "@/lib/intro";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font",
});

export const metadata: Metadata = {
  // The name leads every title: it is the strongest signal for a name search.
  title: { default: site.title, template: `%s · ${site.owner}` },
  description: site.description,
};

/**
 * Runs before the first paint. The server renders data-intro="skip" (safe
 * without JavaScript); this flips it to "play" on the first load of a tab,
 * unless the visitor prefers reduced motion.
 */
const INTRO_SCRIPT = `(function(){try{if(!sessionStorage.getItem("${INTRO_SEEN_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-intro","play")}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={display.variable} data-intro="skip" suppressHydrationWarning>
      <head>
        <InlineScript html={INTRO_SCRIPT} />
      </head>
      <GoogleTagManager gtmId="GTM-57SW5D8H" />
      <body id="top">
        <IntroLoader />
        <SmoothScroll />
        <CursorDot />
        <header className="header">
          <Magnetic>
            <Link href="/" className="logo">
              {site.name}.
            </Link>
          </Magnetic>
        </header>
        <MorphMenu />
        {children}
        <SiteFooter />
        <MusicPlayer />
      </body>
    </html>
  );
}
