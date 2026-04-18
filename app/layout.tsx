import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ProgressProvider } from "@/context/ProgressContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import SettingsInitializer from "@/components/SettingsInitializer";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";

export const metadata: Metadata = {
  title: "ZDF Academy - Military Education Hub",
  description: "An immersive, scenario-based military training app for the Zambia Defence Force",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ZDF Academy",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#4A5D23",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col bg-[var(--color-background)]">
        <ServiceWorkerRegistration />
        <SettingsInitializer>
          <ProgressProvider>
            <Header />
            <main className="flex-1 pb-20">
              {children}
            </main>
            <BottomNav />
          </ProgressProvider>
        </SettingsInitializer>
      </body>
    </html>
  );
}
