'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function SoundersPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "أجهزة الإنذار الصوتية" : "Fire Alarm Sounders"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "أجهزة الإنذار الصوتية هي وسائل الإخطار الأساسية في أنظمة إنذار الحريق، حيث تقوم بإصدار أصوات تحذيرية مرتفعة لتنبيه شاغلي المبنى بوجود حالة طوارئ تستدعي الإخلاء أو اتخاذ الإجراءات المناسبة."
            : "Sounders are the primary audible notification appliances in fire alarm systems. They generate warning sounds to alert building occupants of an emergency requiring evacuation or immediate action."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "وظيفة الأجهزة الصوتية" : "Purpose of Sounders"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تنبيه شاغلي المبنى عند حدوث حريق."
              : "Alert occupants when a fire occurs."}
          </li>
          <li>
            {isAr
              ? "المساعدة في تنفيذ خطة الإخلاء."
              : "Support emergency evacuation procedures."}
          </li>
          <li>
            {isAr
              ? "تحذير الأشخاص في المناطق البعيدة عن موقع الحريق."
              : "Warn people located away from the fire source."}
          </li>
          <li>
            {isAr
              ? "توفير إشعار فوري بحالة الطوارئ."
              : "Provide immediate emergency notification."}
          </li>
        </ul>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع أجهزة الإنذار الصوتية" : "Types of Sounders"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "صافرات إلكترونية" : "Electronic Sounders"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تصدر نغمات إلكترونية متعددة بمستويات صوت مختلفة."
                : "Generate electronic tones with adjustable sound patterns."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "أجراس إنذار" : "Alarm Bells"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "أجهزة ميكانيكية أو كهربائية تصدر صوت الجرس التقليدي."
                : "Mechanical or electrical devices producing a traditional bell sound."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "أبواق إنذار" : "Alarm Horns"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تستخدم لإنتاج صوت قوي وواضح في المساحات الكبيرة."
                : "Provide powerful audible warnings in large areas."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "مكبرات الصوت" : "Voice Sounders"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تتيح بث رسائل صوتية للإخلاء والطوارئ."
                : "Allow voice evacuation and emergency announcements."}
            </p>
          </div>

        </div>
      </section>

      {/* Installation */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "متطلبات التركيب" : "Installation Requirements"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "توزيع الأجهزة بحيث يصل الصوت إلى جميع المناطق."
              : "Devices should be distributed to cover all occupied areas."}
          </li>
          <li>
            {isAr
              ? "مراعاة مستويات الضوضاء المحيطة."
              : "Consider ambient noise levels during design."}
          </li>
          <li>
            {isAr
              ? "تركيبها وفق متطلبات NFPA 72 والكود السعودي."
              : "Install according to NFPA 72 and local code requirements."}
          </li>
          <li>
            {isAr
              ? "اختيار مستوى الصوت المناسب لطبيعة المبنى."
              : "Select suitable sound levels for the building occupancy."}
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
              ? "استجابة فورية لحالات الطوارئ."
              : "Immediate emergency notification."}
          </li>
          <li>
            {isAr
              ? "سهولة الملاحظة حتى دون النظر إلى الجهاز."
              : "Can be noticed without visual contact."}
          </li>
          <li>
            {isAr
              ? "مناسبة للمباني السكنية والتجارية والصناعية."
              : "Suitable for residential, commercial, and industrial buildings."}
          </li>
          <li>
            {isAr
              ? "تتوفر بأشكال وأصوات متعددة."
              : "Available in various designs and sound patterns."}
          </li>
        </ul>
      </section>

    </div>
  );
}