import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "99 Group - Automated Quiz",
  description: "PropTech Quiz Generator for 99 Group",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
