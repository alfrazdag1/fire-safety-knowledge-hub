'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function SprinklersPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "أنظمة الرش الآلي" : "Sprinkler Systems"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعد أنظمة الرش الآلي من أكثر أنظمة مكافحة الحريق فعالية وانتشارًا. تعمل هذه الأنظمة تلقائيًا عند وصول الحرارة إلى درجة تشغيل الرشاش، حيث يتم إطلاق المياه مباشرة على منطقة الحريق للسيطرة عليه أو إخماده."
            : "Sprinkler systems are among the most effective and widely used fire protection systems. They operate automatically when the sprinkler activation temperature is reached, discharging water directly onto the fire area to control or extinguish the fire."}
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
              ? "السيطرة على الحريق في مراحله المبكرة."
              : "Control fires during their early stages."}
          </li>
          <li>
            {isAr
              ? "تقليل انتشار الحريق والدخان."
              : "Reduce the spread of fire and smoke."}
          </li>
          <li>
            {isAr
              ? "حماية الأرواح والممتلكات."
              : "Protect lives and property."}
          </li>
          <li>
            {isAr
              ? "تقليل الخسائر المادية وزمن توقف الأعمال."
              : "Minimize property damage and business interruption."}
          </li>
        </ul>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع أنظمة الرش الآلي" : "Types of Sprinkler Systems"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "النظام الرطب" : "Wet Pipe System"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "أكثر الأنظمة استخدامًا، حيث تكون الأنابيب مملوءة بالمياه بشكل دائم."
                : "The most common type, with piping permanently filled with water."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "النظام الجاف" : "Dry Pipe System"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تحتوي الأنابيب على هواء أو نيتروجين مضغوط ويتم ضخ المياه بعد فتح الرشاش."
                : "Pipes contain pressurized air or nitrogen, and water enters after sprinkler activation."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "نظام ما قبل التشغيل" : "Preaction System"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يتطلب إشارة من نظام الإنذار قبل دخول المياه إلى الشبكة."
                : "Requires a fire alarm signal before water is admitted into the piping."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "نظام الغمر" : "Deluge System"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تكون جميع الرشاشات مفتوحة ويتم إطلاق المياه من جميع المخارج عند التشغيل."
                : "Uses open sprinklers and discharges water from all outlets simultaneously."}
            </p>
          </div>

        </div>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "رشاشات الحريق."
              : "Fire sprinklers."}
          </li>
          <li>
            {isAr
              ? "شبكة الأنابيب."
              : "Piping network."}
          </li>
          <li>
            {isAr
              ? "صمامات التحكم والإنذار."
              : "Control and alarm valves."}
          </li>
          <li>
            {isAr
              ? "مضخات الحريق."
              : "Fire pumps."}
          </li>
          <li>
            {isAr
              ? "مصدر المياه أو الخزان."
              : "Water supply source or tank."}
          </li>
        </ul>
      </section>

      {/* Sprinkler Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع الرشاشات" : "Types of Sprinklers"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "رشاش قائم (Upright)."
              : "Upright Sprinkler."}
          </li>
          <li>
            {isAr
              ? "رشاش متدلي (Pendant)."
              : "Pendant Sprinkler."}
          </li>
          <li>
            {isAr
              ? "رشاش جانبي (Sidewall)."
              : "Sidewall Sprinkler."}
          </li>
          <li>
            {isAr
              ? "رشاش مخفي (Concealed)."
              : "Concealed Sprinkler."}
          </li>
          <li>
            {isAr
              ? "رشاش الاستجابة السريعة (Quick Response)."
              : "Quick Response Sprinkler."}
          </li>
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
              ? "تشغيل تلقائي دون تدخل بشري."
              : "Automatic operation without human intervention."}
          </li>
          <li>
            {isAr
              ? "فعالية عالية في السيطرة على الحرائق."
              : "Highly effective fire control performance."}
          </li>
          <li>
            {isAr
              ? "تقليل الأضرار والخسائر."
              : "Reduces fire damage and losses."}
          </li>
          <li>
            {isAr
              ? "توافق مع متطلبات NFPA 13 والكود السعودي."
              : "Compliant with NFPA 13 and local fire codes."}
          </li>
        </ul>
      </section>

    </div>
  );
}