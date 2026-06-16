'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function WaterTanksPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "خزانات مياه الحريق" : "Fire Water Tanks"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعد خزانات مياه الحريق المصدر الرئيسي للمياه في العديد من أنظمة مكافحة الحريق. يتم تصميمها لتوفير كمية المياه المطلوبة لتشغيل أنظمة الرش الآلي، وشبكات المواسير العمودية، وبكرات الحريق لفترة زمنية محددة وفقًا لمتطلبات التصميم والكود."
            : "Fire water tanks are the primary water source for many fire protection systems. They are designed to provide the required water supply for sprinkler systems, standpipe systems, and hose reels for a specified duration in accordance with design and code requirements."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أهداف خزانات الحريق" : "Purpose of Fire Water Tanks"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "توفير احتياطي مياه مخصص لمكافحة الحريق."
              : "Provide a dedicated water reserve for firefighting."}
          </li>
          <li>
            {isAr
              ? "ضمان استمرارية إمداد المياه أثناء الطوارئ."
              : "Ensure continuous water supply during emergencies."}
          </li>
          <li>
            {isAr
              ? "دعم تشغيل مضخات الحريق بالمعدل المطلوب."
              : "Support fire pumps with the required flow rate."}
          </li>
          <li>
            {isAr
              ? "تحقيق متطلبات الأكواد والمعايير المعتمدة."
              : "Meet applicable code and standard requirements."}
          </li>
        </ul>
      </section>

      {/* Tank Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع خزانات الحريق" : "Types of Fire Water Tanks"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الخزانات الأرضية" : "Underground Tanks"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تُنشأ تحت مستوى الأرض وتستخدم بشكل واسع في المشاريع الكبيرة."
                : "Constructed below ground level and commonly used in large projects."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الخزانات العلوية" : "Above-Ground Tanks"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تُركب فوق سطح الأرض وتتميز بسهولة الفحص والصيانة."
                : "Installed above ground and offer easier inspection and maintenance."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الخزانات الخرسانية" : "Concrete Tanks"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "توفر سعات تخزين كبيرة وعمرًا تشغيليًا طويلًا."
                : "Provide large storage capacities and long service life."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الخزانات الفولاذية" : "Steel Tanks"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تتميز بسرعة التركيب وإمكانية التوسع المستقبلي."
                : "Offer quick installation and future expansion flexibility."}
            </p>
          </div>

        </div>
      </section>

      {/* Main Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "خط التعبئة (Fill Line)."
              : "Fill Line."}
          </li>
          <li>
            {isAr
              ? "خط السحب إلى مضخات الحريق."
              : "Suction Line to Fire Pumps."}
          </li>
          <li>
            {isAr
              ? "خط الفائض (Overflow)."
              : "Overflow Pipe."}
          </li>
          <li>
            {isAr
              ? "خط التصريف (Drain)."
              : "Drain Line."}
          </li>
          <li>
            {isAr
              ? "مؤشر أو حساس مستوى المياه."
              : "Water Level Indicator or Sensor."}
          </li>
          <li>
            {isAr
              ? "فتحات الدخول والفحص."
              : "Access and Inspection Openings."}
          </li>
        </ul>
      </section>

      {/* Design Considerations */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "اعتبارات التصميم" : "Design Considerations"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تحديد السعة المطلوبة وفق نوع الإشغال ومستوى الخطورة."
              : "Determine capacity based on occupancy and hazard classification."}
          </li>
          <li>
            {isAr
              ? "توفير مدة تشغيل كافية لأنظمة الإطفاء."
              : "Provide sufficient operating duration for fire protection systems."}
          </li>
          <li>
            {isAr
              ? "حماية الخزان من التآكل والتلوث."
              : "Protect the tank from corrosion and contamination."}
          </li>
          <li>
            {isAr
              ? "تأمين سهولة الوصول للفحص والصيانة."
              : "Ensure accessibility for inspection and maintenance."}
          </li>
        </ul>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الاستخدامات الشائعة" : "Common Applications"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "الأبراج السكنية والتجارية." : "Residential and commercial towers."}</li>
          <li>{isAr ? "المستشفيات." : "Hospitals."}</li>
          <li>{isAr ? "الفنادق." : "Hotels."}</li>
          <li>{isAr ? "المصانع." : "Industrial facilities."}</li>
          <li>{isAr ? "المستودعات." : "Warehouses."}</li>
          <li>{isAr ? "المجمعات التجارية." : "Shopping centers."}</li>
        </ul>
      </section>

      {/* Standards */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الأكواد والمعايير" : "Codes and Standards"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "يتم تصميم خزانات مياه الحريق وفق متطلبات NFPA 22 بالإضافة إلى متطلبات NFPA 13 وNFPA 20 والكود السعودي للحريق، مع مراعاة السعة التشغيلية ومصدر المياه وموثوقية النظام."
            : "Fire water tanks are designed according to NFPA 22 and related standards such as NFPA 13 and NFPA 20, while complying with applicable local fire code requirements."}
        </p>
      </section>

    </div>
  );
}