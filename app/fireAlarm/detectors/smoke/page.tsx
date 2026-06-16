'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function SmokeDetectorsPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          {isAr ? "كواشف الدخان" : "Smoke Detectors"}
        </h1>

        <p className="text-gray-600">
          {isAr
            ? "أكثر أجهزة الكشف استخداماً في أنظمة إنذار الحريق."
            : "The most commonly used detection devices in fire alarm systems."}
        </p>
      </div>

      {/* Introduction */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مقدمة" : "Introduction"}
        </h2>

        <p className="text-gray-700 leading-7">
          {isAr
            ? "تم تصميم كواشف الدخان لاكتشاف جزيئات الدخان الناتجة عن الحريق في مراحله المبكرة، مما يسمح بإطلاق الإنذار قبل انتشار الحريق."
            : "Smoke detectors are designed to detect smoke particles generated during the early stages of a fire, providing early warning before the fire spreads."}
        </p>
      </section>

      {/* Principle */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مبدأ العمل" : "Operating Principle"}
        </h2>

        <div className="bg-gray-50 border rounded-lg p-6 text-center">
          Smoke
          <br />
          ↓
          <br />
          Detector Senses Smoke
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
          {isAr ? "أنواع كواشف الدخان" : "Types of Smoke Detectors"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              {isAr ? "الكاشف الضوئي" : "Photoelectric Detector"}
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يعتمد على تشتت الضوء داخل غرفة الاستشعار عند دخول الدخان."
                : "Uses light scattering inside a sensing chamber when smoke enters."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              {isAr ? "الكاشف التأيني" : "Ionization Detector"}
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يعتمد على تغير التيار الكهربائي داخل غرفة التأين."
                : "Uses changes in electrical current within an ionization chamber."}
            </p>
          </div>

        </div>
      </section>

      {/* Photoelectric */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الكاشف الضوئي" : "Photoelectric Smoke Detector"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "يعتبر الأكثر استخداماً حالياً بسبب قدرته العالية على اكتشاف حرائق الاشتعال البطيء."
            : "The most widely used detector today due to its effectiveness in detecting smoldering fires."}
        </p>

        <ul className="list-disc pl-6 mt-3 space-y-2">
          <li>{isAr ? "استجابة ممتازة للدخان المرئي" : "Excellent response to visible smoke"}</li>
          <li>{isAr ? "معدل إنذارات كاذبة أقل" : "Lower false alarm rate"}</li>
          <li>{isAr ? "الأكثر شيوعاً في المشاريع الحديثة" : "Most common in modern projects"}</li>
        </ul>
      </section>

      {/* Ionization */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الكاشف التأيني" : "Ionization Smoke Detector"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "يتميز بسرعة الاستجابة للحرائق سريعة الاشتعال لكنه أقل استخداماً حالياً."
            : "Responds quickly to fast-flaming fires but is less common today."}
        </p>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن الاستخدام" : "Applications"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>{isAr ? "المكاتب" : "Offices"}</li>
          <li>{isAr ? "الفنادق" : "Hotels"}</li>
          <li>{isAr ? "المستشفيات" : "Hospitals"}</li>
          <li>{isAr ? "المدارس" : "Schools"}</li>
          <li>{isAr ? "المراكز التجارية" : "Shopping Malls"}</li>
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
              ? "يجب تركيب الكاشف في السقف قدر الإمكان."
              : "Install detectors on the ceiling whenever possible."}
          </li>

          <li>
            {isAr
              ? "تجنب التركيب بالقرب من مخارج الهواء."
              : "Avoid installation near air supply diffusers."}
          </li>

          <li>
            {isAr
              ? "يجب مراعاة متطلبات NFPA 72."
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
          <li>{isAr ? "الكشف المبكر" : "Early detection"}</li>
          <li>{isAr ? "حماية الأرواح" : "Life safety"}</li>
          <li>{isAr ? "سهولة التركيب" : "Easy installation"}</li>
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
              ? "قد تتأثر بالغبار."
              : "Can be affected by dust."}
          </li>

          <li>
            {isAr
              ? "قد تتسبب الأبخرة في إنذارات كاذبة."
              : "Steam may cause false alarms."}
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
            ? "تعتبر كواشف الدخان أكثر وسائل الكشف استخداماً في أنظمة الإنذار الحديثة نظراً لقدرتها على اكتشاف الحريق في مراحله المبكرة."
            : "Smoke detectors are the most commonly used fire detection devices because they provide early warning during the initial stages of a fire."}
        </p>
      </section>

    </div>
  );
}