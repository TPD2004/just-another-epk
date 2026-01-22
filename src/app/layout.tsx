
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PRESS_KIT } from "@/data/press-kit";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${PRESS_KIT.artistName} - ${PRESS_KIT.tagline}`,
  description: PRESS_KIT.bio.short,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-black text-white`}>
        {children}
      </body>
    </html>
  );
}
