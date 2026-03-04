"use client";

import { useEffect, useState } from "react";

const loadingMessages = [
  "우리 아기의 성향을 분석하고 있어요...",
  "기질 데이터를 정리하는 중이에요...",
  "결과를 준비하고 있어요...",
  "거의 다 됐어요! 🎉",
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const messageTimer = setInterval(() => {
      setMessageIndex((prev) => {
        if (prev >= loadingMessages.length - 1) {
          clearInterval(messageTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => {
      clearInterval(messageTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6">
      {/* Animated emoji */}
      <div className="text-7xl mb-8 animate-float">🔍</div>

      {/* Loading message */}
      <p className="text-stone-600 font-medium text-center mb-8 animate-pulse-soft min-h-[3rem]">
        {loadingMessages[messageIndex]}
      </p>

      {/* Bouncing dots */}
      <div className="flex gap-2">
        <div
          className="w-3 h-3 bg-amber-400 rounded-full animate-bounce-dot"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="w-3 h-3 bg-amber-400 rounded-full animate-bounce-dot"
          style={{ animationDelay: "0.16s" }}
        />
        <div
          className="w-3 h-3 bg-amber-400 rounded-full animate-bounce-dot"
          style={{ animationDelay: "0.32s" }}
        />
      </div>

      {/* Progress bar */}
      <div className="w-48 bg-amber-100 rounded-full h-1.5 mt-8 overflow-hidden">
        <div
          className="bg-amber-400 h-full rounded-full transition-all duration-[4000ms] ease-linear"
          style={{ width: "100%", animation: "none", transition: "width 4s linear" }}
          ref={(el) => {
            if (el) {
              el.style.width = "0%";
              requestAnimationFrame(() => {
                el.style.width = "100%";
              });
            }
          }}
        />
      </div>
    </div>
  );
}
