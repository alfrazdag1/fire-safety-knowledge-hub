'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function MCPPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "نقاط النداء اليدوية (MCP)" : "Manual Call Points (MCP)"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُستخدم نقاط النداء اليدوية لتمكين الأشخاص من تشغيل نظام إنذار الحريق يدويًا عند اكتشاف حريق أو حالة طوارئ. تعتبر أحد أهم مكونات نظام الإنذار وتوفر وسيلة مباشرة وسريعة للإبلاغ عن الحريق."
            : "Manual Call Points (MCPs) allow occupants to manually activate the fire alarm system when a fire or emergency is detected. They provide a fast and direct method of reporting a fire."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الغرض من MCP" : "Purpose of MCP"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تشغيل نظام الإنذار يدويًا عند اكتشاف الحريق."
              : "Manual activation of the fire alarm system."}
          </li>
          <li>
            {isAr
              ? "تنبيه شاغلي المبنى بسرعة."
              : "Rapid notification of building occupants."}
          </li>
          <li>
            {isAr
              ? "إرسال إشارة إنذار إلى لوحة التحكم."
              : "Transmit an alarm signal to the control panel."}
          </li>
          <li>
            {isAr
              ? "المساعدة في تقليل زمن الاستجابة للطوارئ."
              : "Reduce emergency response time."}
          </li>
        </ul>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع نقاط النداء اليدوية" : "Types of Manual Call Points"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الكسر الزجاجي" : "Break Glass Type"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يتم تشغيله عن طريق كسر الزجاج أو العنصر القابل للكسر."
                : "Activated by breaking a glass element."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "القابل لإعادة الضبط" : "Resettable Type"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يمكن إعادة ضبطه باستخدام مفتاح خاص دون الحاجة لاستبدال الزجاج."
                : "Can be reset using a special key without replacing the glass."}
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
              ? "تركيبها بالقرب من مخارج الطوارئ ومسارات الهروب."
              : "Install near exits and escape routes."}
          </li>
          <li>
            {isAr
              ? "أن تكون ظاهرة وسهلة الوصول."
              : "Must be clearly visible and accessible."}
          </li>
          <li>
            {isAr
              ? "الارتفاع المعتاد حوالي 1.2 إلى 1.4 متر من مستوى الأرض."
              : "Typically installed 1.2 to 1.4 meters above floor level."}
          </li>
          <li>
            {isAr
              ? "يجب عدم إعاقة الوصول إليها."
              : "Access must remain unobstructed."}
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
              ? "سهولة وسرعة التشغيل."
              : "Easy and fast activation."}
          </li>
          <li>
            {isAr
              ? "رفع مستوى السلامة في المبنى."
              : "Improves building safety."}
          </li>
          <li>
            {isAr
              ? "موثوقية عالية في حالات الطوارئ."
              : "Highly reliable during emergencies."}
          </li>
          <li>
            {isAr
              ? "تكلفة صيانة منخفضة."
              : "Low maintenance requirements."}
          </li>
        </ul>
      </section>

    </div>
  );
}