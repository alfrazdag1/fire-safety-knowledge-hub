'use client';

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function SafetyTipsPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  const sections = [
    {
      titleAr: "الوقاية من الحريق",
      titleEn: "Fire Prevention",
      descriptionAr: "تعرف على أفضل الممارسات لتقليل مخاطر الحرائق.",
      descriptionEn: "Learn best practices to reduce fire risks.",
      href: "/safetyTips/fire-prevention",
    },
    {
      titleAr: "كواشف الدخان",
      titleEn: "Smoke Detectors",
      descriptionAr: "أهمية الكواشف واختبارها وصيانتها.",
      descriptionEn: "Importance, testing, and maintenance of smoke detectors.",
      href: "/safetyTips/smoke-detectors",
    },
    {
      titleAr: "الإخلاء في الطوارئ",
      titleEn: "Emergency Evacuation",
      descriptionAr: "خطوات الإخلاء ومسارات الهروب ونقاط التجمع.",
      descriptionEn: "Evacuation procedures, escape routes, and assembly points.",
      href: "/safetyTips/emergency-evacuation",
    },
    {
      titleAr: "استخدام الطفايات",
      titleEn: "Using Fire Extinguishers",
      descriptionAr: "تعلم الطريقة الصحيحة لاستخدام طفايات الحريق.",
      descriptionEn: "Learn the proper way to use fire extinguishers.",
      href: "/safetyTips/extinguisher-use",
    },
    {
      titleAr: "السلامة المنزلية",
      titleEn: "Home Safety",
      descriptionAr: "إرشادات للحفاظ على سلامة أفراد الأسرة.",
      descriptionEn: "Guidelines to keep your family safe at home.",
      href: "/safetyTips/home-safety",
    },
    {
      titleAr: "السلامة في المكاتب",
      titleEn: "Office Safety",
      descriptionAr: "أفضل ممارسات السلامة في بيئة العمل.",
      descriptionEn: "Best safety practices in office environments.",
      href: "/safetyTips/office-safety",
    },
    {
      titleAr: "السلامة الكهربائية",
      titleEn: "Electrical Safety",
      descriptionAr: "طرق الوقاية من المخاطر الكهربائية.",
      descriptionEn: "Methods to prevent electrical hazards.",
      href: "/safetyTips/electrical-safety",
    },
    {
      titleAr: "سلامة الأطفال",
      titleEn: "Children Safety",
      descriptionAr: "حماية الأطفال من المخاطر المنزلية واليومية.",
      descriptionEn: "Protecting children from everyday hazards.",
      href: "/safetyTips/children-safety",
    },
  ];

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="max-w-6xl mx-auto space-y-10"
    >
      {/* Hero */}
      <section className="text-center py-10">
        <h1 className="text-5xl font-bold text-red-700 mb-4">
          {isAr ? "نصائح السلامة" : "Safety Tips"}
        </h1>

        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          {isAr
            ? "مجموعة من الإرشادات والنصائح العملية التي تساعد على تعزيز السلامة والوقاية من الحوادث والحرائق في المنازل وأماكن العمل والمنشآت المختلفة."
            : "A collection of practical guidelines and recommendations to improve safety and prevent accidents and fires in homes, workplaces, and various facilities."}
        </p>
      </section>

      {/* Overview */}
      <section className="bg-white border rounded-xl p-6">
        <h2 className="text-2xl font-semibold mb-4">
          {isAr ? "لماذا السلامة مهمة؟" : "Why Safety Matters"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "تساهم إجراءات السلامة في حماية الأرواح والممتلكات وتقليل الخسائر الناتجة عن الحوادث. كما تساعد المعرفة الصحيحة والتدريب المستمر على الاستجابة الفعالة للطوارئ وتقليل المخاطر المحتملة."
            : "Safety practices help protect lives and property while reducing losses caused by accidents. Proper knowledge and continuous awareness improve emergency response and reduce potential risks."}
        </p>
      </section>

      {/* Cards */}
      <section>
        <h2 className="text-3xl font-bold mb-6">
          {isAr ? "الأقسام المتاحة" : "Available Topics"}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="border rounded-xl p-6 bg-white hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-red-700 mb-3">
                {isAr ? section.titleAr : section.titleEn}
              </h3>

              <p className="text-gray-600">
                {isAr
                  ? section.descriptionAr
                  : section.descriptionEn}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer Note */}
      <section className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-red-700 mb-3">
          {isAr ? "تذكر دائمًا" : "Always Remember"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "الوقاية خير من العلاج. إن الالتزام بإجراءات السلامة البسيطة يمكن أن يمنع العديد من الحوادث ويحافظ على سلامة الجميع."
            : "Prevention is better than cure. Following simple safety practices can prevent many accidents and help keep everyone safe."}
        </p>
      </section>
    </div>
  );
}