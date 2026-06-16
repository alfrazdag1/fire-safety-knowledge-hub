'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function HoseReelsPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "بكرات الحريق" : "Fire Hose Reels"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "بكرات الحريق هي أحد أنظمة مكافحة الحريق اليدوية التي توفر مصدر مياه سريع وسهل الاستخدام لمكافحة الحرائق الصغيرة في مراحلها الأولى. تُستخدم عادةً من قبل شاغلي المبنى أو فرق الطوارئ المدربة قبل وصول الدفاع المدني."
            : "Fire hose reels are manual firefighting systems that provide a readily available water supply for controlling small fires during their early stages. They are typically used by building occupants or trained emergency personnel before the arrival of the fire department."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أهداف النظام" : "System Objectives"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "مكافحة الحرائق الصغيرة في بدايتها."
              : "Control small fires in their early stages."}
          </li>
          <li>
            {isAr
              ? "الحد من انتشار الحريق قبل وصول فرق الإطفاء."
              : "Limit fire spread before firefighters arrive."}
          </li>
          <li>
            {isAr
              ? "توفير مصدر مياه دائم داخل المبنى."
              : "Provide a permanent water source within the building."}
          </li>
          <li>
            {isAr
              ? "تعزيز مستوى السلامة والحماية."
              : "Enhance overall fire safety protection."}
          </li>
        </ul>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "البكرة المعدنية."
              : "Reel drum."}
          </li>
          <li>
            {isAr
              ? "خرطوم الحريق شبه الصلب."
              : "Semi-rigid hose."}
          </li>
          <li>
            {isAr
              ? "فوهة الرش (Nozzle)."
              : "Nozzle."}
          </li>
          <li>
            {isAr
              ? "صمام التحكم."
              : "Control valve."}
          </li>
          <li>
            {isAr
              ? "خزانة الحريق."
              : "Cabinet enclosure."}
          </li>
        </ul>
      </section>

      {/* Operation */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "طريقة التشغيل" : "Operation"}
        </h2>

        <ol className="list-decimal ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "فتح خزانة الحريق."
              : "Open the hose reel cabinet."}
          </li>
          <li>
            {isAr
              ? "سحب الخرطوم إلى موقع الحريق."
              : "Pull the hose toward the fire location."}
          </li>
          <li>
            {isAr
              ? "فتح صمام المياه."
              : "Open the water supply valve."}
          </li>
          <li>
            {isAr
              ? "توجيه الفوهة نحو قاعدة اللهب."
              : "Aim the nozzle at the base of the fire."}
          </li>
          <li>
            {isAr
              ? "التحكم في نمط تدفق المياه حسب الحاجة."
              : "Adjust the water stream as required."}
          </li>
        </ol>
      </section>

      {/* Installation */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "متطلبات التركيب" : "Installation Requirements"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تركيبها في أماكن واضحة وسهلة الوصول."
              : "Install in visible and easily accessible locations."}
          </li>
          <li>
            {isAr
              ? "توزيعها بحيث تغطي جميع أجزاء المبنى."
              : "Provide coverage for all areas of the building."}
          </li>
          <li>
            {isAr
              ? "تركيبها بالقرب من مخارج الطوارئ ومسارات الهروب."
              : "Locate near exits and escape routes."}
          </li>
          <li>
            {isAr
              ? "توصيلها بشبكة مياه ذات ضغط مناسب."
              : "Connect to a water supply with adequate pressure."}
          </li>
        </ul>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن الاستخدام" : "Applications"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "المباني التجارية." : "Commercial buildings."}</li>
          <li>{isAr ? "المجمعات السكنية." : "Residential complexes."}</li>
          <li>{isAr ? "المستشفيات." : "Hospitals."}</li>
          <li>{isAr ? "الفنادق." : "Hotels."}</li>
          <li>{isAr ? "المصانع والمستودعات." : "Factories and warehouses."}</li>
          <li>{isAr ? "المدارس والجامعات." : "Schools and universities."}</li>
        </ul>
      </section>

      {/* Advantages */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المميزات" : "Advantages"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "سهولة الاستخدام."
              : "Easy to operate."}
          </li>
          <li>
            {isAr
              ? "استجابة سريعة للحريق."
              : "Fast response to fire incidents."}
          </li>
          <li>
            {isAr
              ? "توفر مصدر مياه مستمر."
              : "Provides a continuous water supply."}
          </li>
          <li>
            {isAr
              ? "تساعد على تقليل الخسائر في المراحل الأولى للحريق."
              : "Helps reduce losses during the initial stages of a fire."}
          </li>
        </ul>
      </section>

    </div>
  );
}