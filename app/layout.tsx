import type { ReactNode } from "react";
import "./globals.css";

/**
 * Root layout is a passthrough so each `[locale]` layout can own `<html>` / `<body>`
 * (lang + dir). Global CSS is imported here once.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
