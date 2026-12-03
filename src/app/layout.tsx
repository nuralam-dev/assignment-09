import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/toast";
import { Toaster as SonnerToaster } from "sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "FixMate | Smart Repair Service Platform";
const description =
  "A full-stack platform for booking, managing, tracking, and paying for device and home appliance repair services.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fixmate-client-orpin.vercel.app"),
  title,
  description,
  openGraph: {
    type: "website",
    url: "https://fixmate-client-orpin.vercel.app",
    siteName: "FixMate",
    locale: "en_US",
    title,
    description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "FixMate — Smart Repair Service Platform for devices and home appliances",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      {
        url: "/og-image.png",
        alt: "FixMate — Smart Repair Service Platform for devices and home appliances",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
        <SonnerToaster richColors position="top-right" />
      </body>
    </html>
  );
}
