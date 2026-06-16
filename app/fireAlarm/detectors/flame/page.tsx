'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function FlameDetectorsPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          {isAr ? "كواشف اللهب" : "Flame Detectors"}
        </h1>

        <p className="text-gray-600">
          {isAr
            ? "أجهزة كشف الحريق التي تستجيب للإشعاعات الصادرة من اللهب."
            : "Fire detection devices that respond to radiation emitted by flames."}
        </p>
      </div>

      {/* Introduction */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مقدمة" : "Introduction"}
        </h2>

        <p className="text-gray-700 leading-7">
          {isAr
            ? "تستخدم كواشف اللهب لاكتشاف الحريق من خلال تحليل الأشعة فوق البنفسجية أو الأشعة تحت الحمراء المنبعثة من اللهب. تتميز بسرعة الاستجابة مقارنة بالعديد من أنواع الكواشف الأخرى."
            : "Flame detectors identify fires by analyzing ultraviolet (UV) or infrared (IR) radiation emitted by flames. They provide very fast fire detection compared to many other detector types."}
        </p>
      </section>

      {/* Principle */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مبدأ العمل" : "Operating Principle"}
        </h2>

        <div className="bg-gray-50 border rounded-lg p-6 text-center">
          Flame
          <br />
          ↓
          <br />
          UV / IR Radiation
          <br />
          ↓
          <br />
          Detector Senses Radiation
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
          {isAr ? "أنواع كواشف اللهب" : "Types of Flame Detectors"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              UV Detector
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يعتمد على اكتشاف الأشعة فوق البنفسجية الصادرة من اللهب."
                : "Detects ultraviolet radiation emitted by flames."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              IR Detector
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يعتمد على اكتشاف الأشعة تحت الحمراء الناتجة عن الاحتراق."
                : "Detects infrared radiation produced by combustion."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              UV/IR Detector
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يجمع بين تقنيتي UV و IR لزيادة الدقة وتقليل الإنذارات الكاذبة."
                : "Combines UV and IR technologies for higher accuracy and fewer false alarms."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              Triple IR Detector
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يستخدم ثلاثة نطاقات مختلفة من الأشعة تحت الحمراء لتحقيق أعلى مستويات الاعتمادية."
                : "Uses three infrared wavelengths to achieve maximum reliability."}
            </p>
          </div>

        </div>
      </section>

      {/* UV Detector */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          UV Detector
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "يمتاز بسرعة استجابة عالية جداً ولكنه قد يتأثر بمصادر الأشعة فوق البنفسجية مثل أعمال اللحام."
            : "Provides extremely fast response but may be affected by ultraviolet sources such as welding operations."}
        </p>
      </section>

      {/* IR Detector */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          IR Detector
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "أكثر مقاومة للإنذارات الكاذبة ويستخدم في العديد من التطبيقات الصناعية."
            : "Offers improved immunity to false alarms and is widely used in industrial applications."}
        </p>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن الاستخدام" : "Applications"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>{isAr ? "مصافي النفط" : "Oil Refineries"}</li>
          <li>{isAr ? "منصات الغاز" : "Gas Facilities"}</li>
          <li>{isAr ? "حظائر الطائرات" : "Aircraft Hangars"}</li>
          <li>{isAr ? "محطات الوقود" : "Fuel Stations"}</li>
          <li>{isAr ? "المستودعات الخطرة" : "Hazardous Storage Areas"}</li>
          <li>{isAr ? "المصانع الكيميائية" : "Chemical Plants"}</li>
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
              ? "يجب أن يكون مجال الرؤية للكاشف واضحاً ومباشراً."
              : "The detector must have a clear line of sight to the hazard."}
          </li>

          <li>
            {isAr
              ? "تجنب وجود عوائق بين الكاشف والمنطقة المحمية."
              : "Avoid obstructions between the detector and the protected area."}
          </li>

          <li>
            {isAr
              ? "مراعاة مصادر الأشعة أو الحرارة التي قد تسبب إنذارات كاذبة."
              : "Consider radiation and heat sources that may cause false alarms."}
          </li>

          <li>
            {isAr
              ? "الالتزام بمتطلبات NFPA 72 وتعليمات الشركة المصنعة."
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
          <li>{isAr ? "استجابة فائقة السرعة" : "Very fast response"}</li>
          <li>{isAr ? "تغطية مساحات واسعة" : "Large coverage areas"}</li>
          <li>{isAr ? "مثالي للحرائق السريعة الاشتعال" : "Ideal for fast-flaming fires"}</li>
          <li>{isAr ? "مناسب للمناطق عالية الخطورة" : "Suitable for high-risk areas"}</li>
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
              ? "يتطلب خط رؤية مباشر إلى اللهب."
              : "Requires a direct line of sight to the flame."}
          </li>

          <li>
            {isAr
              ? "قد يتأثر باللحام أو مصادر الإشعاع القوية."
              : "Can be affected by welding and strong radiation sources."}
          </li>

          <li>
            {isAr
              ? "تكلفته أعلى من كواشف الدخان والحرارة التقليدية."
              : "More expensive than conventional smoke and heat detectors."}
          </li>
        </ul>
      </section>

      {/* Summary */}
      <section className="bg-orange-50 border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-3">
          {isAr ? "ملخص" : "Summary"}
        </h2>

        <p>
          {isAr
            ? "تعتبر كواشف اللهب من أسرع وسائل الكشف عن الحرائق، وتستخدم بشكل واسع في المنشآت الصناعية ومناطق تخزين المواد القابلة للاشتعال حيث تكون سرعة الاستجابة عاملاً حاسماً."
            : "Flame detectors are among the fastest fire detection technologies and are widely used in industrial facilities and hazardous areas where rapid response is critical."}
        </p>
      </section>

    </div>
  );
}