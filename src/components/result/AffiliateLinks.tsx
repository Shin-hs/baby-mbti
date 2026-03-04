"use client";

import { sendGAEvent } from "@/lib/gtag";

interface AffiliateLinksProps {
  keywords: string[];
  mbtiType: string;
}

export default function AffiliateLinks({ keywords, mbtiType }: AffiliateLinksProps) {
  const partnerId = process.env.NEXT_PUBLIC_COUPANG_PARTNER_ID;

  // Generate Coupang search URL with partner tracking
  const getCoupangUrl = (keyword: string) => {
    if (partnerId) {
      return `https://www.coupang.com/np/search?component=&q=${encodeURIComponent(keyword + " 아기")}&channel=user`;
    }
    return `https://www.coupang.com/np/search?q=${encodeURIComponent(keyword + " 아기")}`;
  };

  // Map keywords to emoji icons
  const keywordEmojis: Record<string, string> = {
    "트램펄린": "🤸",
    "킥보드": "🛴",
    "공놀이세트": "⚽",
    "원목블록": "🪵",
    "퍼즐": "🧩",
    "루틴차트": "📋",
    "인형놀이세트": "🧸",
    "감정카드": "🎴",
    "그림책": "📚",
    "감성동화책": "📖",
    "클래식음악CD": "🎵",
    "미술놀이": "🎨",
    "과학장난감": "🔬",
    "STEM교구": "🧬",
    "모래놀이세트": "🏖️",
    "촉감블록": "🖐️",
    "공구놀이": "🔧",
    "미술놀이세트": "🖌️",
    "점토": "🫧",
    "악기장난감": "🎹",
    "상상력동화책": "🌈",
    "역할놀이세트": "🎭",
    "스케치북": "📝",
    "과학실험키트": "⚗️",
    "자석놀이": "🧲",
    "코딩교구": "💻",
    "춤추는장난감": "💃",
    "역할놀이": "🎪",
    "창의미술세트": "🖼️",
    "모험동화책": "🗺️",
    "블록놀이": "🏗️",
    "조립교구": "🔩",
    "발명키트": "💡",
    "과학실험": "🧪",
    "보드게임": "🎲",
    "정리정돈함": "🗄️",
    "리더십동화": "👑",
    "소꿉놀이": "🍳",
    "요리놀이세트": "👨‍🍳",
    "감정그림책": "💝",
    "단체놀이": "👫",
    "감성동화": "💫",
    "리더십보드게임": "🏆",
    "대형블록": "🧱",
    "목표달성스티커": "⭐",
    "리더십놀이": "🦸",
  };

  return (
    <div className="w-full bg-white rounded-3xl shadow-lg p-6 animate-fade-in-up">
      <h2 className="text-lg font-bold text-stone-800 mb-2 flex items-center gap-2">
        🛒 이런 장난감은 어때요?
      </h2>
      <p className="text-stone-400 text-xs mb-4">
        {mbtiType} 성향의 아기에게 추천하는 장난감이에요
      </p>
      <div className="grid grid-cols-1 gap-3">
        {keywords.map((keyword) => (
          <a
            key={keyword}
            href={getCoupangUrl(keyword)}
            target="_blank"
            rel="noopener noreferrer nofollow"
            onClick={() => sendGAEvent({ action: "affiliate_click", category: "monetization", label: keyword })}
            className="flex items-center gap-3 bg-stone-50 hover:bg-amber-50 border border-stone-100 hover:border-amber-200 rounded-xl p-3 transition-all duration-200 group"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">
              {keywordEmojis[keyword] || "🎁"}
            </span>
            <div className="flex-1">
              <span className="text-stone-700 font-medium text-sm">
                {keyword}
              </span>
              <span className="text-stone-400 text-xs ml-2">검색하기 →</span>
            </div>
          </a>
        ))}
      </div>
      {partnerId && (
        <p className="text-stone-300 text-[10px] mt-3 text-center">
          이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
        </p>
      )}
    </div>
  );
}
