import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hybrid NFT Scalability Platform — Doctoral Research",
  description:
    "Academic research implementation: Ethereum NFT scalability via hybrid Optimistic Rollup, ZK-Rollup, and sidechain architecture.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background font-sans antialiased">{children}</body>
    </html>
  );
}