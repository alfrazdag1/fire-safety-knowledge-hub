'use client';

import Link from "next/link";
import { useLanguage } from "./context/LanguageContext";

export default function Home() {
  const context = useLanguage();
  const lang = context?.lang || 'en';

  return (
    <main dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen p-6 bg-gray-50">


      {/* Hero */}
      <section className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-2">
          {lang === 'en'
            ? 'Fire Safety Knowledge Hub 🔥'
            : 'مركز معرفة السلامة من الحريق 🔥'}
        </h1>

        <p className="text-gray-600">
          {lang === 'en'
            ? 'Learn about fire alarm systems, fire suppression, and safety tips'
            :'تعرف على أنظمة إنذار الحريق والإطفاء وأفضل ممارسات السلامة'}
        </p>
       
      </section>

      {/* Sections */}
      <section className="mt-20 grid md:grid-cols-2 gap-6">
        <Link href='/fireAlarm' className="p-6 mx-5 bg-white border rounded shadow hover-lg hover:scale-105 transition">
          <h2 className="text-xl font-bold">
            {lang === 'en' ? 'Fire Alarm systems 🔔' : 'انظمة إنذار الحريق 🔔'}
          </h2>
           <p className="text-gray-600">
            {lang === "en"
              ? "Learn how fire alarm systems work and their components."
              : "تعرف على كيفية عمل أنظمة الإنذار ومكوناتها."}
          </p>
        </Link>

        <Link href='/fireFighting' className="  p-6 mx-5 bg-white border rounded shadow hover-lg hover:scale-105 transition">
          <h2 className="text-xl font-bold">
            {lang === 'en' ? 'Fire Fighting Systems🧯' :  ' انظمة اطفاء الحريق 🧯'}
          </h2>
           <p className="text-gray-600">
            {lang === "en"
              ? "Different types of fire suppression systems."
              : "أنواع أنظمة الإطفاء المختلفة."}
          </p>
        </Link>


        <Link href='/safetyTips' className="p-6 mx-5 border rounded shadow-sm hover-lg hover:scale-105 transition">
          <h2 className="text-xl font-bold mb-2">
            🧯 {lang === "en" ? "Safety Tips" : "نصائح السلامة"}
          </h2>
          <p className="text-gray-600">
            {lang === "en"
              ? "Important tips to prevent fire accidents."
              : "نصائح مهمة لتجنب الحوادث."}
          </p>
        </Link>

        <Link href='/quiz' className="p-6 mx-5 border rounded shadow-sm hover-lg hover:scale-105 transition">
          <h2 className="text-xl font-bold mb-2">
            ❓ FAQ & Quiz
          </h2>
          <p className="text-gray-600">
            {lang === "en"
              ? "Test your knowledge with quizzes and questions."
              : "اختبر معلوماتك بأسئلة واختبارات."}
          </p>
        </Link>

        <Link href='/articles' className="p-6 mx-5 border rounded shadow-sm hover-lg hover:scale-105 transition">
          <h2 className="text-xl font-bold mb-2">
            {lang === "en" ? "Articles" : "المقالات "}
          </h2>
          <p className="text-gray-600">
            {lang === "en"
              ? "Technical articles about fire alarm and fire fighting systems."
              : "مقالات متخصصة في أنظمة الإنذار والإطفاء والسلامة."}
          </p>
        </Link>
      </section>

    </main>
  );
}