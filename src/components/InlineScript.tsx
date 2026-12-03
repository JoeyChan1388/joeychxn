"use client";

/**
 * A script that runs while the HTML is parsed, before the first paint.
 * The type flips to text/plain on the client so React does not warn about (or
 * try to re-run) a script it renders itself. Pattern from the Next.js guide
 * "How to prevent flash before hydration".
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
