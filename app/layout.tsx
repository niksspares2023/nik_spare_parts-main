import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import LenisProvider from "@/components/layout/LenisProvider";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./tanstack-providers";
import { TooltipProvider } from "@/components/ui/tooltip";
import MakeACall from "@/components/layout/MakeACall";
import ChatBot from "@/components/layout/ChatBot";
import WhatsappBot from "@/components/layout/WhatsappBot";
import MaintenancePopup from "@/components/layout/MaintenancePopup";

const font = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
});
export const metadata: Metadata = {
  title: "Niks Spares",
  description: "A Symbol of Belife!",
  icons: {
    icon: "/construction.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", font.variable, "font-sans")}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-background"
        suppressHydrationWarning
      >
        <Providers>
          <LenisProvider />

          <TopBar />
          <Navbar />
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster position="top-right" />
          {/* ===== MAINTENANCE POPUP =====
               Comment out this block to hide the popup. ===== */}
          <MaintenancePopup />
          {/* ===== END MAINTENANCE POPUP ===== */}

          <Footer />
          <MakeACall />
          <ChatBot />
          <WhatsappBot />
        </Providers>
      </body>
    </html>
  );
}
