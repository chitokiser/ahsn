import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomTabBar from "@/components/BottomTabBar";
import { PwaProvider } from "@/components/PwaInstall";

export const metadata: Metadata = {
  title: {
    default: "아시아한상 베트남총연합회 북부지부",
    template: "%s | 아시아한상 북부지부",
  },
  description: "하노이·박닌·하이퐁·타이응우옌 한상 기업이 함께 성장하는 실용 비즈니스 플랫폼",
  icons: { icon: "/images/favicon.png", apple: "/icons/apple-touch-icon.png" },
  applicationName: "한상 북부",
  appleWebApp: { capable: true, title: "한상 북부", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F2557",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <PwaProvider>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
          <BottomTabBar />
        </PwaProvider>
        </Providers>
      </body>
    </html>
  );
}
