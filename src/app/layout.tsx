import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "joeychxn",
  description: "Coming soon",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-57SW5D8H" />
      <body>{children}</body>
    </html>
  );
}
