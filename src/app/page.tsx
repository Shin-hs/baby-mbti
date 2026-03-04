"use client";

import Link from "next/link";
import { sendGAEvent } from "@/lib/gtag";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 py-12">
      {/* Hero Character */}
      <div className="animate-float mb-8">
        <div className="text-8xl">🍼</div>
      </div>

      {/* Title */}
      <div className="text-center mb-10 animate-fade-in">
        <p className="text-amber-600 font-medium text-lg mb-2">3분 만에 알아보는</p>
        <h1 className="text-4xl font-black text-stone-800 mb-3 leading-tight">
          우리 아이
          <br />
          <span className="text-amber-500">미래 MBTI</span>
        </h1>
        <p className="text-stone-500 text-sm mt-4 leading-relaxed">
          0~3세 아기의 행동 패턴으로
          <br />
          미래 성격 유형을 재미로 알아보세요!
        </p>
      </div>

      {/* CTA Button */}
      <Link
        href="/quiz"
        onClick={() => sendGAEvent({ action: "quiz_start", category: "engagement" })}
        className="animate-fade-in-up w-full max-w-xs bg-amber-400 hover:bg-amber-500 active:bg-amber-600 text-white font-bold text-lg py-4 px-8 rounded-2xl shadow-lg shadow-amber-200 transition-all duration-200 text-center hover:shadow-xl hover:-translate-y-0.5"
      >
        테스트 시작하기 →
      </Link>

      {/* Sub info */}
      <div className="mt-8 text-center animate-fade-in">
        <p className="text-stone-400 text-xs">총 16문항 · 약 3분 소요</p>
        <p className="text-stone-400 text-xs mt-1">
          ⚠️ 이 테스트는 재미 목적이며, 실제 MBTI와 다를 수 있어요
        </p>
      </div>

      {/* Decorative elements */}
      <div className="fixed top-10 left-6 text-3xl opacity-20 animate-float" style={{ animationDelay: "0.5s" }}>
        🧸
      </div>
      <div className="fixed top-20 right-8 text-2xl opacity-20 animate-float" style={{ animationDelay: "1s" }}>
        🎀
      </div>
      <div className="fixed bottom-20 left-10 text-2xl opacity-20 animate-float" style={{ animationDelay: "1.5s" }}>
        ⭐
      </div>
      <div className="fixed bottom-32 right-6 text-3xl opacity-20 animate-float" style={{ animationDelay: "2s" }}>
        🌙
      </div>
    </main>
  );
}
