import type { Metadata } from "next";
import "./globals.css";
import { roboto, sora } from "./fonts";

export const metadata: Metadata = {
  title: "Infrench",
  description:
    "Infrench Un site Pour generer les sous-titres Grâce a l'IA pour vos viéos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.className} antialiased`}>{children}</body>
    </html>
  );
}
