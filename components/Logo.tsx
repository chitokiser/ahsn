"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 협회 로고. public/images/logo.png 를 우선 사용하고,
 * 파일이 없으면 임시 엠블럼(텍스트 배지)으로 대체합니다.
 */
export const LOGO_SRC = "/images/logo.png";

export default function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // SSR된 이미지가 하이드레이션 전에 이미 실패한 경우도 감지
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full border-2 border-gold-500 bg-navy-800 font-bold text-gold-500 ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.32 }}
        aria-label="아시아한상 북부지부 로고"
      >
        韓商
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={LOGO_SRC}
      alt="아시아한상 베트남총연합회 북부지부 로고"
      width={size}
      height={size}
      className={`object-contain ${className}`}
      style={{ width: size, height: size }}
      onError={() => setFailed(true)}
    />
  );
}
