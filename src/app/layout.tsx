import type { Metadata } from "next";
import { Poppins, Quicksand } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ToasterProvider } from "@/components/providers/ToasterProvider";
import { SpeedInsights } from "@vercel/speed-insights/next" 
const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});
const quicksand = Quicksand({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Canovet - India's Pet Care Platform",
  description: "Connect with trusted vets, groomers & pet services. Your pet's care, all in one place.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} ${quicksand.variable}`}>
        <Header />
        {children}
        <SpeedInsights />
        <Footer />
        <ToasterProvider />
      </body>
    </html>
  );
}