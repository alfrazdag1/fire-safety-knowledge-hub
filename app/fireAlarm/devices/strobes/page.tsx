'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function StrobesPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "أجهزة الإنذار الضوئية" : "Fire Alarm Strobes"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "أجهزة الإنذار الضوئية (Strobes) هي وحدات إخطار مرئية تستخدم ومضات ضوئية عالية الشدة لتنبيه شاغلي المبنى عند حدوث حالة طوارئ. تعتبر ضرورية في الأماكن التي قد لا يكون فيها التنبيه الصوتي كافياً، وخاصة لدعم الأشخاص ذوي الإعاقة السمعية."
            : "Strobes are visual notification appliances that use high-intensity flashing lights to alert occupants during emergencies. They are essential where audible notification may not be sufficient, particularly for individuals with hearing impairments."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الغرض من أجهزة Strobe" : "Purpose of Strobes"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "توفير تنبيه مرئي عند حدوث حريق أو طوارئ."
              : "Provide visual notification during fire emergencies."}
          </li>
          <li>
            {isAr
              ? "دعم الأشخاص ذوي الإعاقة السمعية."
              : "Assist individuals with hearing impairments."}
          </li>
          <li>
            {isAr
              ? "تعزيز فعالية نظام الإخطار في المبنى."
              : "Enhance the effectiveness of the notification system."}
          </li>
          <li>
            {isAr
              ? "تنبيه الأشخاص في المناطق ذات الضوضاء العالية."
              : "Alert occupants in high-noise environments."}
          </li>
        </ul>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع أجهزة Strobe" : "Types of Strobes"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "Strobe جداري" : "Wall-Mounted Strobe"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يتم تركيبه على الجدران ويوفر تغطية بصرية للممرات والغرف."
                : "Installed on walls to provide visual coverage in rooms and corridors."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "Strobe سقفي" : "Ceiling-Mounted Strobe"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يستخدم في المساحات المفتوحة لتوفير تغطية متجانسة."
                : "Used in open spaces to provide uniform visual coverage."}
            </p>
          </div>

        </div>
      </section>

      {/* Installation Requirements */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "متطلبات التركيب" : "Installation Requirements"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "اختيار شدة الإضاءة المناسبة (Candela) حسب مساحة المكان."
              : "Select the proper candela rating based on room size."}
          </li>
          <li>
            {isAr
              ? "ضمان رؤية الوميض من جميع نقاط الإشغال."
              : "Ensure visibility from all occupied locations."}
          </li>
          <li>
            {isAr
              ? "تركيب الأجهزة وفق متطلبات NFPA 72 والكود المعتمد."
              : "Install according to NFPA 72 and applicable codes."}
          </li>
          <li>
            {isAr
              ? "مراعاة ارتفاع التركيب ومتطلبات التغطية."
              : "Follow mounting height and coverage requirements."}
          </li>
        </ul>
      </section>

      {/* Common Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الاستخدامات الشائعة" : "Common Applications"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "المكاتب الإدارية."
              : "Office buildings."}
          </li>
          <li>
            {isAr
              ? "المستشفيات والمراكز الصحية."
              : "Hospitals and healthcare facilities."}
          </li>
          <li>
            {isAr
              ? "الفنادق والشقق السكنية."
              : "Hotels and residential buildings."}
          </li>
          <li>
            {isAr
              ? "المدارس والجامعات."
              : "Schools and universities."}
          </li>
          <li>
            {isAr
              ? "المصانع والمناطق ذات الضوضاء المرتفعة."
              : "Industrial and high-noise environments."}
          </li>
        </ul>
      </section>

      {/* Benefits */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المميزات" : "Advantages"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "رفع مستوى السلامة وإمكانية الوصول."
              : "Improves life safety and accessibility."}
          </li>
          <li>
            {isAr
              ? "تكمل أجهزة الإنذار الصوتية لتحقيق إخطار أكثر فعالية."
              : "Complements audible notification appliances."}
          </li>
          <li>
            {isAr
              ? "فعالة في البيئات الصاخبة."
              : "Effective in noisy environments."}
          </li>
          <li>
            {isAr
              ? "متوفرة بقيم Candela متعددة لتناسب مختلف التطبيقات."
              : "Available in multiple candela ratings for various applications."}
          </li>
        </ul>
      </section>

    </div>
  );
}