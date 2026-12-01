/* eslint-disable @next/next/no-img-element */

/**
 * 협회 마스코트 — 한복 차림 호랑이 (원본: images/mascot.png, 2400×1792 흰 배경)
 * - tiger: 호랑이만 오려낸 투명 배경 (620×640) → public/images/mascot-tiger.png
 * - scene: 선물·복주머니까지 포함한 전체 장면, 투명 배경 (1200px) → public/images/mascot.png
 * 발밑에 옅은 그림자가 있어 흰색·밝은 원형 배경 위에 두는 것이 가장 자연스럽다.
 */
const SRC = { tiger: "/images/mascot-tiger.png", scene: "/images/mascot.png" } as const;
const RATIO = { tiger: 620 / 640, scene: 1200 / 825 } as const;

export default function Mascot({
  variant = "tiger",
  size = 160,
  className = "",
  alt = "아시아한상 북부지부 마스코트 호랑이",
}: {
  variant?: keyof typeof SRC;
  /** 높이(px) */
  size?: number;
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src={SRC[variant]}
      alt={alt}
      width={Math.round(size * RATIO[variant])}
      height={size}
      decoding="async"
      className={`select-none object-contain ${className}`}
      style={{ height: size, width: "auto", maxWidth: "100%" }}
      draggable={false}
    />
  );
}
