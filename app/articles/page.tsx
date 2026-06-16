'use client';
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

type Article = {
  slug: string;
  title: string;
  titleAr: string;
};

const articles: Article[] = [
  {
    slug: "fire-alarm",
    title: "What is a Fire Alarm System?",
    titleAr: "ما هو نظام إنذار الحريق؟",
  },
  {
    slug: "smoke-detectors",
    title: "Types of Smoke Detectors",
    titleAr: "أنواع كواشف الدخان",
  },
  {
    slug: "fire-extinguisher",
    title: "How to Use Fire Extinguishers",
    titleAr: "كيفية استخدام طفايات الحريق",
  },
  {
    slug: "fire-alarm-components",
    title: "Fire Alarm System Components Explained",
    titleAr: "شرح مكونات نظام إنذار الحريق",
  },
  {
    slug: "fire-safety-home",
    title: "Fire Safety Tips for Your Home",
    titleAr: "نصائح السلامة من الحريق لمنزلك",
  },
  {
    slug: "fire-hazards",
    title: "Common Fire Hazards and How to Avoid Them",
    titleAr: "أخطار الحريق الشائعة وكيفية تجنبها",  
  },
  {
    slug: "fire-sprinkler-systems",
    title: "How Fire Sprinkler Systems Work",
    titleAr: "كيف تعمل أنظمة الرش الآلي للحريق",
  },
  {
    slug: "fire-safety-offices",
    title: "Fire Safety in Offices and Commercial Buildings",
    titleAr: "السلامة من الحريق في المكاتب والمباني التجارية",
  },
  {
    slug: "fire-evacuation-plan",
    title: "Fire Evacuation Plan Step by Step Guide",
    titleAr: "خطة الإخلاء في حالة الحريق خطوة بخطوة",
  },
  {
    slug: "fire-alarm-vs-firefighting",
    title: "Fire Alarm vs Fire Fighting Systems (Key Differences)",
    titleAr: "الفرق بين أنظمة إنذار الحريق وأنظمة مكافحة الحريق",
  }




];

export default function Articles() {
    const context = useLanguage();
    const lang = context?.lang || 'en';
  return (
    <main dir={lang === 'ar' ? 'rtl' : 'ltr'} className="p-6">
      <h1 className="text-3xl font-bold mb-6">Articles 📚</h1>

      {articles.map((article) => (
        <div key={article.slug} className="mb-4">
          <Link href={`/articles/${article.slug}`}>
            <h2 className="text-xl font-bold text-blue-600 cursor-pointer">
              {lang === 'en' ? article.title : article.titleAr} 
            </h2>
          </Link>
        </div>
      ))}
    </main>
  );
}