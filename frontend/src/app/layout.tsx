import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Providers } from "./providers";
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
  title: "AI Research Assistant",
  description: "Executive-ready insights from aggregated sources",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="min-h-screen grid grid-rows-[auto_1fr]">
          <header className="border-b border-black/[.08] dark:border-white/[.145] bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <Link href="/" className="font-semibold tracking-tight">AI Research Assistant</Link>
                <nav className="hidden md:flex items-center gap-4 text-sm">
                  <Link href="/" className="hover:underline">Overview</Link>
                  <Link href="/explorer" className="hover:underline">Explorer</Link>
                  <Link href="/watchlists" className="hover:underline">Watchlists</Link>
                  <Link href="/briefings" className="hover:underline">Briefings</Link>
                  <Link href="/workspaces" className="hover:underline">Workspaces</Link>
                  <Link href="/sources" className="hover:underline">Sources</Link>
                  <Link href="/settings" className="hover:underline">Settings</Link>
                </nav>
              </div>
            </div>
          </header>
          <Providers>
            <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
              {children}
            </main>
          </Providers>
        </div>
      </body>
    </html>
  );
}
