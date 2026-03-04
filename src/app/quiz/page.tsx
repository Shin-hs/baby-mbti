"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { questions, TOTAL_QUESTIONS } from "@/data/questions";
import { calculateMbti } from "@/lib/calculateMbti";
import { Answer, MbtiLetter } from "@/types";
import { sendGAEvent } from "@/lib/gtag";

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [slideDirection, setSlideDirection] = useState<"in" | "out">("in");

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / TOTAL_QUESTIONS) * 100;

  const handleSelect = useCallback(
    (selected: "A" | "B", value: MbtiLetter) => {
      if (isAnimating) return;

      const newAnswer: Answer = {
        questionId: currentQuestion.id,
        selected,
        value,
      };

      const newAnswers = [...answers, newAnswer];
      setAnswers(newAnswers);

      if (currentIndex + 1 >= TOTAL_QUESTIONS) {
        const mbtiType = calculateMbti(newAnswers);
        sessionStorage.setItem("baby-mbti-result", mbtiType);
        sessionStorage.setItem("baby-mbti-answers", JSON.stringify(newAnswers));
        sendGAEvent({ action: "quiz_complete", category: "engagement", label: mbtiType });
        router.push("/result");
        return;
      }

      sendGAEvent({ action: "quiz_progress", category: "engagement", value: currentIndex + 1 });

      // Animate transition
      setIsAnimating(true);
      setSlideDirection("out");

      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
        setSlideDirection("in");
        setTimeout(() => {
          setIsAnimating(false);
        }, 300);
      }, 200);
    },
    [currentIndex, answers, isAnimating, currentQuestion, router]
  );

  const handleBack = useCallback(() => {
    if (currentIndex === 0 || isAnimating) return;

    setIsAnimating(true);
    setSlideDirection("out");

    setTimeout(() => {
      setCurrentIndex((prev) => prev - 1);
      setAnswers((prev) => prev.slice(0, -1));
      setSlideDirection("in");
      setTimeout(() => {
        setIsAnimating(false);
      }, 300);
    }, 200);
  }, [currentIndex, isAnimating]);

  return (
    <main className="flex flex-col min-h-screen px-6 py-8">
      {/* Progress Bar */}
      <div className="mb-2">
        <div className="flex justify-between items-center mb-2">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="text-stone-400 hover:text-stone-600 disabled:opacity-30 transition-colors text-sm"
          >
            ← 이전
          </button>
          <span className="text-stone-400 text-sm font-medium">
            {currentIndex + 1} / {TOTAL_QUESTIONS}
          </span>
        </div>
        <div className="w-full bg-amber-100 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-amber-400 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex flex-col justify-center">
        <div
          key={currentIndex}
          className={`${
            slideDirection === "in" ? "animate-slide-in" : "opacity-0"
          }`}
        >
          {/* Question Number Badge */}
          <div className="flex justify-center mb-4">
            <span className="inline-block bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
              Q{currentIndex + 1}
            </span>
          </div>

          {/* Question Text */}
          <h2 className="text-xl font-bold text-stone-800 text-center mb-8 leading-relaxed">
            {currentQuestion.text}
          </h2>

          {/* Options */}
          <div className="space-y-4">
            {/* Option A */}
            <button
              onClick={() => handleSelect("A", currentQuestion.optionA.value)}
              disabled={isAnimating}
              className="w-full bg-white hover:bg-amber-50 active:bg-amber-100 border-2 border-amber-200 hover:border-amber-400 rounded-2xl p-5 text-left transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 group"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl group-hover:scale-110 transition-transform">
                  {currentQuestion.optionA.emoji}
                </span>
                <span className="text-stone-700 font-medium leading-relaxed">
                  {currentQuestion.optionA.text}
                </span>
              </div>
            </button>

            {/* Option B */}
            <button
              onClick={() => handleSelect("B", currentQuestion.optionB.value)}
              disabled={isAnimating}
              className="w-full bg-white hover:bg-amber-50 active:bg-amber-100 border-2 border-amber-200 hover:border-amber-400 rounded-2xl p-5 text-left transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 group"
            >
              <div className="flex items-center gap-4">
                <span className="text-3xl group-hover:scale-110 transition-transform">
                  {currentQuestion.optionB.emoji}
                </span>
                <span className="text-stone-700 font-medium leading-relaxed">
                  {currentQuestion.optionB.text}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Footer hint */}
      <div className="text-center mt-6">
        <p className="text-stone-300 text-xs">
          선택하면 자동으로 다음 문항으로 넘어가요
        </p>
      </div>
    </main>
  );
}
