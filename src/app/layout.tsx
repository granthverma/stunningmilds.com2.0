import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import TopNav from "@/components/TopNav";
import MainNav from "@/components/MainNav";
import Footer from "@/components/Footer";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Stunning Milds - Premium Adventures",
  description: "Experience accessible luxury adventures with Stunning Milds",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <TopNav />
        <MainNav />
        
        {/* <MobileNav /> */}
        {children}
        <Footer />
      </body>
    </html>
  );
}