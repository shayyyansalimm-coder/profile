import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Samra Ahmed | Biochemistry Student & Researcher",
  description: "Academic research portfolio of Samra Ahmed, Biochemistry student and future scientist from Pakistan. Exploring innovation through scientific discovery, biochemistry research, and academic excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" style={{ scrollBehavior: 'smooth' }}>
      <body className={`${inter.className} min-h-full bg-[#121212] text-white flex flex-col overflow-x-hidden selection:bg-indigo-500/30`}>
        {children}
      </body>
    </html>
  );
}
