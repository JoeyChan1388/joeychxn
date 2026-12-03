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
      <GoogleTagManager gtmId="GTM-WC4DBSZ3" />
      <body>{children}</body>
    </html>
  );
}
