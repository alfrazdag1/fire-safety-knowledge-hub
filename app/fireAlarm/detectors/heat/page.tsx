'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function HeatDetectorsPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          {isAr ? "كواشف الحرارة" : "Heat Detectors"}
        </h1>

        <p className="text-gray-600">
          {isAr
            ? "أجهزة كشف الحريق التي تعتمد على ارتفاع درجة الحرارة."
            : "Fire detection devices that operate based on temperature increase."}
        </p>
      </div>

      {/* Introduction */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مقدمة" : "Introduction"}
        </h2>

        <p className="text-gray-700 leading-7">
          {isAr
            ? "تستخدم كواشف الحرارة لاكتشاف الحريق من خلال مراقبة درجة الحرارة أو معدل ارتفاعها، وتستخدم عادة في الأماكن التي قد تسبب فيها كواشف الدخان إنذارات كاذبة."
            : "Heat detectors identify fires by monitoring temperature levels or the rate of temperature rise. They are commonly used where smoke detectors may generate false alarms."}
        </p>
      </section>

      {/* Principle */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مبدأ العمل" : "Operating Principle"}
        </h2>

        <div className="bg-gray-50 border rounded-lg p-6 text-center">
          Heat Increase
          <br />
          ↓
          <br />
          Detector Senses Heat
          <br />
          ↓
          <br />
          Alarm Signal
          <br />
          ↓
          <br />
          FACP
        </div>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          {isAr ? "أنواع كواشف الحرارة" : "Types of Heat Detectors"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              {isAr ? "درجة حرارة ثابتة" : "Fixed Temperature Detector"}
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يعمل عند وصول درجة الحرارة إلى قيمة محددة مسبقاً."
                : "Activates when the temperature reaches a predetermined value."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              {isAr ? "معدل ارتفاع الحرارة" : "Rate-of-Rise Detector"}
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يستجيب للارتفاع السريع في درجة الحرارة."
                : "Responds to rapid increases in temperature."}
            </p>
          </div>

        </div>
      </section>

      {/* Fixed Temperature */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "كاشف درجة الحرارة الثابتة" : "Fixed Temperature Detector"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "يصدر إنذاراً عند وصول درجة الحرارة إلى حد معين مثل 57°C أو 68°C حسب نوع الكاشف."
            : "Generates an alarm when the temperature reaches a specified threshold such as 57°C or 68°C depending on the detector type."}
        </p>

        <ul className="list-disc pl-6 mt-3 space-y-2">
          <li>{isAr ? "بسيط وموثوق" : "Simple and reliable"}</li>
          <li>{isAr ? "مناسب للبيئات القاسية" : "Suitable for harsh environments"}</li>
          <li>{isAr ? "أقل عرضة للإنذارات الكاذبة" : "Less prone to false alarms"}</li>
        </ul>
      </section>

      {/* Rate of Rise */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "كاشف معدل ارتفاع الحرارة" : "Rate-of-Rise Detector"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "يعتمد على سرعة تغير درجة الحرارة وليس على قيمة الحرارة فقط."
            : "Operates based on how quickly the temperature increases rather than temperature alone."}
        </p>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن الاستخدام" : "Applications"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>{isAr ? "المطابخ" : "Kitchens"}</li>
          <li>{isAr ? "غرف المولدات" : "Generator Rooms"}</li>
          <li>{isAr ? "المستودعات" : "Warehouses"}</li>
          <li>{isAr ? "مواقف السيارات" : "Parking Garages"}</li>
          <li>{isAr ? "المصانع" : "Industrial Facilities"}</li>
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
              ? "يركب عادة في السقف."
              : "Typically installed on ceilings."}
          </li>

          <li>
            {isAr
              ? "يجب مراعاة ارتفاع السقف عند التصميم."
              : "Ceiling height must be considered during design."}
          </li>

          <li>
            {isAr
              ? "يجب الالتزام بمتطلبات NFPA 72."
              : "Follow NFPA 72 requirements."}
          </li>
        </ul>
      </section>

      {/* Advantages */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المميزات" : "Advantages"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>{isAr ? "موثوقية عالية" : "High reliability"}</li>
          <li>{isAr ? "مقاوم للغبار والبخار" : "Resistant to dust and steam"}</li>
          <li>{isAr ? "معدل إنذارات كاذبة منخفض" : "Low false alarm rate"}</li>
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
              ? "أبطأ من كواشف الدخان في اكتشاف الحريق."
              : "Slower than smoke detectors in detecting fires."}
          </li>

          <li>
            {isAr
              ? "قد لا يكتشف الحرائق الصغيرة مبكراً."
              : "May not detect small fires at an early stage."}
          </li>
        </ul>
      </section>

      {/* Summary */}
      <section className="bg-red-50 border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-3">
          {isAr ? "ملخص" : "Summary"}
        </h2>

        <p>
          {isAr
            ? "تعتبر كواشف الحرارة خياراً مثالياً للأماكن التي تحتوي على غبار أو بخار أو أبخرة قد تؤثر على أداء كواشف الدخان."
            : "Heat detectors are ideal for environments containing dust, steam, or vapors that may affect smoke detector performance."}
        </p>
      </section>

    </div>
  );
}