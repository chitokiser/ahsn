import type { Flags } from "@/lib/flags";

export type NavItem = { href: string; label: string; enabled: (f: Flags) => boolean };

export const NAV_ITEMS: NavItem[] = [
  { href: "/about", label: "협회 소개", enabled: () => true },
  { href: "/webzine", label: "매거진", enabled: () => true },
  { href: "/directory", label: "회원사 디렉토리", enabled: () => true },
  { href: "/group-buy", label: "공동구매·자원공유", enabled: (f) => f.groupBuy || f.exchange },
  { href: "/benefits", label: "단체우대·정보", enabled: (f) => f.benefits || f.briefing },
  { href: "/marketing-erp", label: "공동마케팅·ERP", enabled: (f) => f.membershipCard || f.coupons || f.erp },
  { href: "/community", label: "친목·소모임", enabled: (f) => f.community },
  { href: "/join", label: "가입·문의", enabled: () => true },
];
