import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KaamFlow",
  description:
    "Voice-first home-maintenance and repair management platform for India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
