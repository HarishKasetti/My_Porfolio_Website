import type { Metadata } from "next";
import {Outfit,Ovo} from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight:["400","500","600","700"]
});
const ovo = Ovo({
  subsets: ["latin"],
  weight:["400"]
});



export const metadata: Metadata = {
  title: "Portfolio-Harish",
  description: "Portfolio of Harish",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.className} ${ovo.className} antialiased leading-8 overflow-x-hidden bg-white text-gray-900 dark:bg-[#0b0d11] dark:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
