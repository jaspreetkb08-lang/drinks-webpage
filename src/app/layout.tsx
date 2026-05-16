import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nano Banana | Future of Freshness",
  description: "A premium juice brand, future of freshness.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${outfit.className} no-scrollbar antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
