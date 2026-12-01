import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Garuda Posts",
  description: "Technical test PT Garuda Cyber Indonesia - Next.js + Laravel",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="light">
      <body className="min-h-screen bg-base-200">
        <Navbar />
        <main className="container mx-auto max-w-3xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
