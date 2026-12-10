import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nirakar Nanda — Developer",
  description:
    "Page-by-page portfolio of Nirakar Nanda, Android Developer at Accenture, Bhubaneswar. From leaves to logic.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
