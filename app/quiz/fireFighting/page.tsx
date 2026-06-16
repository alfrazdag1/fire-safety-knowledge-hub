'use client';

import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { questions } from "../../data/fightingQ";

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

export default function QuizPage() {
  const { lang } = useLanguage() || { lang: 'en' };

  const [shuffledQuestions, setShuffledQuestions] = useState( shuffleArray(questions) ); 
  const [current, setCurrent] = useState(0);
  const [failed, setFailed] = useState(false);

  const question = shuffledQuestions[current];

  const handleAnswer = (index: number) => {
    if (index === question.answer) {
      // ✅ إجابة صحيحة
      if (current + 1 < shuffledQuestions.length) {
        setCurrent(current + 1);
      } else {
        alert("🎉 Finished All Questions!");
        setShuffledQuestions(shuffleArray(questions));
        setCurrent(0);
      }
    } else {
      // ❌ خطأ → إعادة من البداية
      setFailed(true);
      setTimeout(() => {
        setShuffledQuestions(shuffleArray(questions));
        setCurrent(0);
        setFailed(false);
      }, 1500);
    }
  };

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="p-6 max-w-2xl mx-auto text-center"
    >
      <h1 className="text-2xl font-bold mb-4">
        {lang === "en" ? "Fire Survival Quiz 🔥" : "اختبار التحدي 🔥"}
      </h1>

      <p className="mb-4 text-gray-500">
        {lang === "en"
          ? `Question ${current + 1} / ${shuffledQuestions.length}`
          : `السؤال ${current + 1} / ${shuffledQuestions.length}`}
      </p>

      {failed && (
        <p className="text-red-600 font-bold mb-4">
          {lang === "en"
            ? "Wrong Answer! Restarting..."
            : "إجابة خاطئة! إعادة من البداية..."}
        </p>
      )}

      <h2 className="text-xl mb-6">
        {lang === "en" ? question.questionEn : question.questionAr}
      </h2>

      <div className="space-y-3">
        {(lang === "en" ? question.optionsEn : question.optionsAr).map(
          (opt, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              className="block w-full p-3 border rounded hover:bg-gray-100"
            >
              {opt}
            </button>
          )
        )}
      </div>
    </main>
  );
}