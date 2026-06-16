'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function BeamDetectorsPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          {isAr ? "كواشف الشعاع الضوئي" : "Beam Smoke Detectors"}
        </h1>

        <p className="text-gray-600">
          {isAr
            ? "حل مثالي لحماية المساحات الكبيرة والأسقف المرتفعة."
            : "An ideal solution for protecting large open areas and high ceilings."}
        </p>
      </div>

      {/* Introduction */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مقدمة" : "Introduction"}
        </h2>

        <p className="text-gray-700 leading-7">
          {isAr
            ? "تعتمد كواشف الشعاع الضوئي على إرسال شعاع ضوئي بين جهاز الإرسال وجهاز الاستقبال أو العاكس. عند مرور الدخان خلال مسار الشعاع تنخفض شدة الضوء مما يؤدي إلى إصدار إنذار حريق."
            : "Beam smoke detectors operate by transmitting a light beam between a transmitter and a receiver or reflector. When smoke enters the beam path, the light intensity decreases and an alarm is generated."}
        </p>
      </section>

      {/* Principle */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مبدأ العمل" : "Operating Principle"}
        </h2>

        <div className="bg-gray-50 border rounded-lg p-6 text-center">
          Transmitter
          <br />
          ↓
          <br />
          Light Beam
          <br />
          ↓
          <br />
          Smoke Obscures Beam
          <br />
          ↓
          <br />
          Receiver Detects Loss
          <br />
          ↓
          <br />
          Alarm Signal
        </div>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          {isAr ? "أنواع كواشف الشعاع" : "Types of Beam Detectors"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              {isAr ? "مرسل ومستقبل" : "End-to-End Beam"}
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يتكون من وحدة إرسال ووحدة استقبال منفصلتين."
                : "Uses separate transmitter and receiver units."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              {isAr ? "عاكس ضوئي" : "Reflective Beam"}
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يعتمد على وحدة واحدة مع عاكس في الجهة المقابلة."
                : "Uses a single unit with a reflector mounted opposite."}
            </p>
          </div>

        </div>
      </section>

      {/* End-to-End */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "نظام المرسل والمستقبل" : "End-to-End Beam Detector"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "يوفر أعلى مستويات الدقة والاستقرار في المشاريع الكبيرة والمرافق الصناعية."
            : "Provides excellent accuracy and stability for large facilities and industrial projects."}
        </p>
      </section>

      {/* Reflective */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "نظام العاكس الضوئي" : "Reflective Beam Detector"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "الأكثر استخداماً بسبب سهولة التركيب وانخفاض تكلفة التمديدات."
            : "The most common type due to simpler installation and lower wiring costs."}
        </p>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن الاستخدام" : "Applications"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>{isAr ? "المستودعات الكبيرة" : "Large Warehouses"}</li>
          <li>{isAr ? "المصانع" : "Industrial Facilities"}</li>
          <li>{isAr ? "صالات المعارض" : "Exhibition Halls"}</li>
          <li>{isAr ? "المساجد" : "Mosques"}</li>
          <li>{isAr ? "المطارات" : "Airports"}</li>
          <li>{isAr ? "مراكز التسوق" : "Shopping Malls"}</li>
          <li>{isAr ? "القاعات الرياضية" : "Sports Arenas"}</li>
        </ul>
      </section>

      {/* Installation Notes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "ملاحظات التركيب" : "Installation Notes"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            {isAr
              ? "يجب محاذاة الشعاع بدقة بين الوحدات."
              : "Accurate beam alignment is essential."}
          </li>

          <li>
            {isAr
              ? "يجب تجنب الاهتزازات المستمرة في المبنى."
              : "Avoid locations subject to excessive vibration."}
          </li>

          <li>
            {isAr
              ? "يجب تنظيف العدسات بشكل دوري."
              : "Detector lenses should be cleaned periodically."}
          </li>

          <li>
            {isAr
              ? "مراعاة متطلبات NFPA 72 وتعليمات الشركة المصنعة."
              : "Follow NFPA 72 requirements and manufacturer recommendations."}
          </li>
        </ul>
      </section>

      {/* Advantages */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المميزات" : "Advantages"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>{isAr ? "يغطي مساحات واسعة" : "Covers large areas"}</li>
          <li>{isAr ? "مناسب للأسقف المرتفعة" : "Ideal for high ceilings"}</li>
          <li>{isAr ? "يقلل عدد الكواشف المطلوبة" : "Reduces the number of detectors required"}</li>
          <li>{isAr ? "اقتصادي للمساحات المفتوحة الكبيرة" : "Cost-effective for large open spaces"}</li>
        </ul>
      </section>

      {/* Limitations */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "القيود" : "Limitations"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            {isAr
              ? "يتطلب محاذاة دقيقة أثناء التركيب."
              : "Requires precise alignment."}
          </li>

          <li>
            {isAr
              ? "قد يتأثر بحركة المبنى أو الاهتزازات."
              : "May be affected by building movement or vibration."}
          </li>

          <li>
            {isAr
              ? "الأوساخ على العدسات قد تؤثر على الأداء."
              : "Dirty lenses can affect performance."}
          </li>
        </ul>
      </section>

      {/* Summary */}
      <section className="bg-blue-50 border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-3">
          {isAr ? "ملخص" : "Summary"}
        </h2>

        <p>
          {isAr
            ? "تعتبر كواشف الشعاع الضوئي الخيار الأفضل للمساحات الواسعة والأسقف العالية حيث يصعب أو يكون غير اقتصادي استخدام العدد الكبير من كواشف الدخان التقليدية."
            : "Beam smoke detectors are the preferred choice for large open spaces and high ceilings where conventional spot-type smoke detectors are impractical or uneconomical."}
        </p>
      </section>

    </div>
  );
}