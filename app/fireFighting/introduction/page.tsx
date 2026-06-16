'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function FireFightingIntroductionPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "أنظمة الإطفاء" : "Fire Fighting Systems"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "أنظمة الإطفاء هي مجموعة من المعدات والتجهيزات المصممة لاكتشاف الحرائق أو السيطرة عليها أو إخمادها والحد من انتشارها. تلعب هذه الأنظمة دورًا أساسيًا في حماية الأرواح والممتلكات واستمرارية الأعمال."
            : "Fire fighting systems are collections of equipment and technologies designed to control, suppress, or extinguish fires and limit their spread. These systems play a vital role in protecting lives, property, and business continuity."}
        </p>
      </div>

      {/* Objectives */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أهداف أنظمة الإطفاء" : "Objectives of Fire Fighting Systems"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "حماية الأرواح وتقليل المخاطر على شاغلي المبنى."
              : "Protect lives and reduce risks to building occupants."}
          </li>
          <li>
            {isAr
              ? "الحد من انتشار الحريق داخل المنشأة."
              : "Limit the spread of fire within the facility."}
          </li>
          <li>
            {isAr
              ? "تقليل الأضرار المادية والخسائر التشغيلية."
              : "Reduce property damage and operational losses."}
          </li>
          <li>
            {isAr
              ? "دعم فرق الطوارئ والدفاع المدني أثناء الاستجابة للحريق."
              : "Support emergency responders and fire departments."}
          </li>
        </ul>
      </section>

      {/* Main Systems */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع أنظمة الإطفاء" : "Types of Fire Fighting Systems"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "أنظمة الرش الآلي" : "Sprinkler Systems"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تعمل تلقائيًا عند ارتفاع درجة الحرارة لتوفير المياه مباشرة على منطقة الحريق."
                : "Operate automatically when heat is detected, delivering water directly to the fire area."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "شبكات المواسير العمودية" : "Standpipe Systems"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "توفر نقاط مياه لفرق الإطفاء داخل المباني متعددة الطوابق."
                : "Provide water outlets for firefighters within multi-story buildings."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "بكرات الحريق" : "Hose Reel Systems"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تستخدم لمكافحة الحرائق الصغيرة في مراحلها الأولى."
                : "Used to combat small fires during their early stages."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "أنظمة الإطفاء الخاصة" : "Special Suppression Systems"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تشمل أنظمة الغاز والرغوة والمواد الكيميائية الخاصة."
                : "Include gas, foam, and special chemical suppression systems."}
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
              ? "خزانات المياه."
              : "Water storage tanks."}
          </li>
          <li>
            {isAr
              ? "مضخات الحريق."
              : "Fire pumps."}
          </li>
          <li>
            {isAr
              ? "شبكات الأنابيب."
              : "Piping networks."}
          </li>
          <li>
            {isAr
              ? "الرشاشات وأنظمة التوزيع."
              : "Sprinklers and distribution systems."}
          </li>
          <li>
            {isAr
              ? "الصمامات وأجهزة التحكم."
              : "Valves and control devices."}
          </li>
        </ul>
      </section>

      {/* Standards */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الأكواد والمعايير" : "Codes and Standards"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "يتم تصميم وتركيب وصيانة أنظمة الإطفاء وفقًا لمجموعة من المعايير الدولية والمحلية، مثل NFPA 13 لأنظمة الرش الآلي، NFPA 14 لأنظمة المواسير العمودية، NFPA 20 لمضخات الحريق، وNFPA 25 للفحص والاختبار والصيانة، بالإضافة إلى متطلبات الكود السعودي للحريق."
            : "Fire fighting systems are designed, installed, and maintained according to international and local standards such as NFPA 13, NFPA 14, NFPA 20, NFPA 25, and applicable Saudi Fire Code requirements."}
        </p>
      </section>

    </div>
  );
}