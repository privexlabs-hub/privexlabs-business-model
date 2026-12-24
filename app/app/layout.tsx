import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation, Footer } from "@/components/navigation";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Privex Labs — Software & AI Engineering Company",
  description:
    "Transparent software engineering, AI and automation services for Nigerian, African and international businesses. Clear pricing, recurring costs disclosed up front.",
  openGraph: {
    title: "Privex Labs — Software & AI Engineering Company",
    description: "Software engineering, AI agents, automation and managed infrastructure for African and international businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: React.PropsWithChildren) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
