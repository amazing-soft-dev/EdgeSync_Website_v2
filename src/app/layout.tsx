import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EdgeSync",
  description: "Offline-first sync for applications that cannot count on the network.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
