import type { Metadata } from "next";
import { Anek_Latin, Hind } from "next/font/google";
import "./globals.css";

const head = Anek_Latin({ subsets: ["latin"], variable: "--font-head" });
const body = Hind({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "PRAMAAN-AI",
  description: "Check before you trust. Pause before you pay.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}