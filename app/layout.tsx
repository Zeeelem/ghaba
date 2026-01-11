import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/contexts/CartContext";
import SupportChat from "@/components/SupportChat";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "GHABVA Shop - Интернет магазин",
    description: "GHABVA Shop - лучший интернет магазин модной одежды, обуви и аксессуаров",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru">
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <CartProvider>
                    {children}
                    <SupportChat />
                </CartProvider>
            </body>
        </html>
    );
}
