import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "snipvault — code snippet manager",
  description: "Save, tag, and search your code snippets. All in the browser.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
