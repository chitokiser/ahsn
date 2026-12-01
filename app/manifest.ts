import type { MetadataRoute } from "next";

// PWA 앱 정보 (/manifest.webmanifest) — 홈 화면에 설치했을 때의 이름·아이콘·색
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "아시아한상 베트남총연합회 북부지부",
    short_name: "한상 북부",
    description: "하노이·북부 한상 기업이 함께 성장하는 실용 비즈니스 플랫폼",
    lang: "ko",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#FFFFFF",
    theme_color: "#0F2557",
    categories: ["business", "news", "social"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "북부 한상 매거진", short_name: "매거진", url: "/webzine?source=pwa", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "회원사 디렉토리", short_name: "회원사", url: "/directory?source=pwa", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "공동구매", short_name: "공동구매", url: "/group-buy?source=pwa", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
