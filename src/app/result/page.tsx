"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { mbtiResults } from "@/data/results";
import { MbtiResult } from "@/types";
import LoadingScreen from "@/components/shared/LoadingScreen";
import AdBanner from "@/components/shared/AdBanner";
import AffiliateLinks from "@/components/result/AffiliateLinks";
import { sendGAEvent } from "@/lib/gtag";

export default function ResultPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [result, setResult] = useState<MbtiResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const mbtiType = sessionStorage.getItem("baby-mbti-result");
    if (!mbtiType || !mbtiResults[mbtiType]) {
      router.replace("/");
      return;
    }
    setResult(mbtiResults[mbtiType]);
  }, [router]);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
    if (result) {
      sendGAEvent({ action: "result_view", category: "engagement", label: result.type });
    }
  }, [result]);

  const handleCopyLink = useCallback(async () => {
    sendGAEvent({ action: "share_link", category: "share", label: result?.type });
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = window.location.origin;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [result]);

  const handleSaveImage = useCallback(async () => {
    sendGAEvent({ action: "share_image", category: "share", label: result?.type });
    const element = document.getElementById("result-card");
    if (!element) return;

    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: "#FFFBEB",
        useCORS: true,
      });
      const link = document.createElement("a");
      link.download = `baby-mbti-${result?.type || "result"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Image capture failed:", err);
    }
  }, [result]);

  const handleShareKakao = useCallback(() => {
    if (typeof window === "undefined" || !result) return;

    const Kakao = (window as any).Kakao;
    if (!Kakao) {
      alert("카카오 SDK가 로드되지 않았어요. 링크 복사를 이용해 주세요!");
      return;
    }

    if (!Kakao.isInitialized()) {
      const kakaoKey = process.env.NEXT_PUBLIC_KAKAO_JS_KEY;
      if (!kakaoKey) {
        alert("카카오 앱 키가 설정되지 않았어요. 링크 복사를 이용해 주세요!");
        return;
      }
      Kakao.init(kakaoKey);
    }

    sendGAEvent({ action: "share_kakao", category: "share", label: result.type });
    Kakao.Share.sendDefault({
      objectType: "feed",
      content: {
        title: `우리 아기는 "${result.nickname}" (${result.type})`,
        description: "우리 아기의 미래 MBTI를 알아보세요! 3분이면 충분해요 🍼",
        imageUrl: `${window.location.origin}/opengraph-image`,
        link: {
          mobileWebUrl: window.location.origin,
          webUrl: window.location.origin,
        },
      },
      buttons: [
        {
          title: "나도 테스트하기",
          link: {
            mobileWebUrl: window.location.origin,
            webUrl: window.location.origin,
          },
        },
      ],
    });
  }, [result]);

  if (!result) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-stone-400">잠시만 기다려주세요...</div>
      </div>
    );
  }

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <main className="flex flex-col items-center px-6 py-8 pb-20">
      {/* Result Card (capturable area) */}
      <div
        id="result-card"
        className="w-full bg-white rounded-3xl shadow-lg p-8 mb-6 animate-fade-in-up"
      >
        {/* Character & Type */}
        <div className="text-center mb-6">
          <div className="text-7xl mb-4">{result.emoji}</div>
          <h1 className="text-2xl font-black text-stone-800 mb-2">
            {result.nickname}
          </h1>
          <div className="inline-block bg-amber-100 text-amber-700 font-bold text-lg px-4 py-1 rounded-full">
            {result.type}
          </div>
        </div>

        {/* Summary */}
        <p className="text-stone-600 text-center leading-relaxed mb-6">
          {result.summary}
        </p>

        {/* Divider */}
        <div className="border-t border-amber-100 my-6" />

        {/* Description */}
        <p className="text-stone-600 text-sm leading-relaxed">
          {result.description}
        </p>
      </div>

      {/* Trait Details */}
      <div className="w-full bg-white rounded-3xl shadow-lg p-6 mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
        <h2 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
          📊 성향 분석
        </h2>
        <div className="space-y-4">
          {[
            { label: result.type[0] === "E" ? "E (외향)" : "I (내향)", desc: result.traits.E_or_I, color: "bg-rose-50 text-rose-600" },
            { label: result.type[1] === "S" ? "S (감각)" : "N (직관)", desc: result.traits.S_or_N, color: "bg-blue-50 text-blue-600" },
            { label: result.type[2] === "T" ? "T (사고)" : "F (감정)", desc: result.traits.T_or_F, color: "bg-green-50 text-green-600" },
            { label: result.type[3] === "J" ? "J (판단)" : "P (인식)", desc: result.traits.J_or_P, color: "bg-purple-50 text-purple-600" },
          ].map((trait) => (
            <div key={trait.label} className="flex gap-3">
              <span className={`shrink-0 text-xs font-bold px-2 py-1 rounded-lg ${trait.color}`}>
                {trait.label}
              </span>
              <p className="text-stone-600 text-sm leading-relaxed">{trait.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Parenting Guide */}
      <div className="w-full bg-white rounded-3xl shadow-lg p-6 mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
        <h2 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
          🎯 육아 가이드
        </h2>
        <div className="space-y-4">
          <div className="bg-amber-50 rounded-2xl p-4">
            <h3 className="text-sm font-bold text-amber-700 mb-1">🎮 추천 놀이</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              {result.parentingTips.playStyle}
            </p>
          </div>
          <div className="bg-blue-50 rounded-2xl p-4">
            <h3 className="text-sm font-bold text-blue-700 mb-1">💆 스트레스 해소</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              {result.parentingTips.stressRelief}
            </p>
          </div>
          <div className="bg-rose-50 rounded-2xl p-4">
            <h3 className="text-sm font-bold text-rose-700 mb-1">💬 소통 팁</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              {result.parentingTips.communicationTip}
            </p>
          </div>
        </div>
      </div>

      {/* Ad Banner - Top */}
      <AdBanner slot="top-banner" format="horizontal" className="w-full" />

      {/* Share Buttons */}
      <div className="w-full bg-white rounded-3xl shadow-lg p-6 mb-6 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
        <h2 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
          📤 결과 공유하기
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleShareKakao}
            className="flex items-center justify-center gap-2 bg-[#FEE500] hover:bg-[#F5DC00] text-[#3C1E1E] font-medium py-3 px-4 rounded-xl transition-colors"
          >
            💬 카카오톡
          </button>
          <button
            onClick={handleSaveImage}
            className="flex items-center justify-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium py-3 px-4 rounded-xl transition-colors"
          >
            📸 이미지 저장
          </button>
          <button
            onClick={handleCopyLink}
            className="flex items-center justify-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium py-3 px-4 rounded-xl transition-colors col-span-2"
          >
            {copied ? "✅ 복사 완료!" : "🔗 링크 복사"}
          </button>
        </div>
      </div>

      {/* Affiliate Links */}
      <div className="w-full mb-6">
        <AffiliateLinks keywords={result.affiliateKeywords} mbtiType={result.type} />
      </div>

      {/* Ad Banner - Bottom */}
      <AdBanner slot="bottom-banner" format="rectangle" className="w-full mb-6" />

      {/* Retry Button */}
      <button
        onClick={() => {
          sessionStorage.removeItem("baby-mbti-result");
          sessionStorage.removeItem("baby-mbti-answers");
          router.push("/");
        }}
        className="w-full bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-amber-200 transition-all duration-200 mb-4"
      >
        다시 테스트하기 🔄
      </button>

      {/* Disclaimer */}
      <p className="text-stone-400 text-xs text-center leading-relaxed mt-4">
        ⚠️ 이 테스트는 재미 목적으로 만들어졌으며,
        <br />
        실제 MBTI 검사와 다를 수 있습니다.
        <br />
        3세 미만 영유아의 기질을 기반으로 한 추정입니다.
      </p>
    </main>
  );
}
