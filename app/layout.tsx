import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JGUni Reimagined",
  description:
    "A modern, student-first landing page concept for a future-ready university experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
