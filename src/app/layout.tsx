import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy 23rd Birthday, Saheli Paul ✨ | 29 · 11 · 2026",
  description:
    "An interactive 3D birthday universe celebrating Saheli Paul turning 23 — with love since 20 August 2022.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Oxanium:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-obsidian text-[#fdf8f5] antialiased selection:bg-rose-400/30">
        {children}
      </body>
    </html>
  );
}
