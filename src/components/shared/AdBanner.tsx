"use client";

import { useEffect, useRef } from "react";

interface AdBannerProps {
  slot?: string;
  format?: "auto" | "rectangle" | "horizontal";
  className?: string;
}

export default function AdBanner({
  slot,
  format = "auto",
  className = "",
}: AdBannerProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const isAdLoaded = useRef(false);

  useEffect(() => {
    if (isAdLoaded.current) return;

    const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;
    if (!adsenseId || !slot) return;

    try {
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      isAdLoaded.current = true;
    } catch (err) {
      console.error("AdSense error:", err);
    }
  }, [slot]);

  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;

  // Show placeholder if AdSense is not configured
  if (!adsenseId || !slot) {
    return (
      <div className={`my-4 ${className}`}>
        <div className="bg-stone-50 border-2 border-dashed border-stone-200 rounded-2xl p-6 text-center">
          <p className="text-stone-300 text-xs">📢 광고 영역</p>
          <p className="text-stone-300 text-[10px] mt-1">
            AdSense 설정 후 광고가 표시됩니다
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`my-4 flex justify-center ${className}`} ref={adRef}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={adsenseId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
