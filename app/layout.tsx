import "@/styles/globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "SEO Blog Platform",
    template: "%s | SEO Blog",
  },
  description: "A high-performance SEO-optimized blog built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-gray-900">
        <Navbar />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
