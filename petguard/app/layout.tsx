import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PetGuard - Complete Pet Management",
  description: "Organise, care for, and protect your pets in everyday life and emergencies",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body className={`${inter.variable} antialiased bg-gray-50`}>
        <Navigation />
        <main className="min-h-screen pb-20">
          {children}
        </main>
      </body>
    </html>
  );
}
