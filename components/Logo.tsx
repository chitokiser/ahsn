/* eslint-disable @next/next/no-img-element */

/**
 * 협회 로고 (원본: Google Drive asiahansang_web_front/images/logo.png)
 * - mark: 심볼만 (정사각형) → public/images/logo.png
 * - full: 가로형 워드마크 (밝은 배경용) → public/images/logo-full.png
 * - full-white: 가로형 워드마크 (네이비 등 어두운 배경용) → public/images/logo-full-white.png
 */
const SRC = {
  mark: "/images/logo.png",
  full: "/images/logo-full.png",
  "full-white": "/images/logo-full-white.png",
} as const;

const RATIO = { mark: 1, full: 1400 / 263, "full-white": 1400 / 263 } as const;

export default function Logo({
  variant = "mark",
  size = 40,
  className = "",
}: {
  variant?: keyof typeof SRC;
  /** 높이(px). mark는 정사각형 */
  size?: number;
  className?: string;
}) {
  const width = Math.round(size * RATIO[variant]);
  return (
    <img
      src={SRC[variant]}
      alt="아시아한상 베트남총연합회 북부지부"
      width={width}
      height={size}
      className={`object-contain ${className}`}
      style={{ height: size, width: "auto", maxWidth: "100%" }}
    />
  );
}
