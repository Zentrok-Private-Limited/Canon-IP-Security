import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Canon IP Security | Enterprise Network & Endpoint Defense",
  description:
    "Hardware-enforced Canon IP Security for imageRUNNER ADVANCE, uniFLOW, and enterprise endpoints. IP filtering, TLS 1.3, TPM 2.0, and zero-day protection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-white text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
