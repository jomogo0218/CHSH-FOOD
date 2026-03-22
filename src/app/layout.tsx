import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CHSH Lunch-Data Pro",
  description: "彰化高中智慧午餐管理系統",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <header className="chsh-gradient text-white shadow-lg sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-lg">🍱</div>
              CHSH Lunch-Data Pro
            </h1>
          </div>
        </header>
        <main className="flex-1 container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="py-6 text-center text-slate-400 text-sm">
          &copy; 2026 CHSH Lunch-Data Pro | Data-Driven Excellence
        </footer>
      </body>
    </html>
  );
}
