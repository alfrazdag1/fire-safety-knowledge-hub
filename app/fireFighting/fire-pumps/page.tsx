'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function FirePumpsPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "مضخات الحريق" : "Fire Pumps"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعد مضخات الحريق من أهم مكونات أنظمة مكافحة الحريق، حيث توفر معدل التدفق والضغط اللازمين لتشغيل أنظمة الرش الآلي، وشبكات المواسير العمودية، وبكرات الحريق. تعمل المضخات عند انخفاض ضغط الشبكة أو عند الطلب على المياه أثناء حالات الطوارئ."
            : "Fire pumps are critical components of fire protection systems. They provide the required flow and pressure for sprinkler systems, standpipe systems, and hose reels. Fire pumps operate when system pressure drops or when firefighting water demand increases during an emergency."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "وظيفة مضخة الحريق" : "Purpose of Fire Pumps"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "زيادة ضغط المياه داخل شبكة الإطفاء."
              : "Increase water pressure within the fire protection system."}
          </li>
          <li>
            {isAr
              ? "توفير معدل التدفق المطلوب أثناء الحريق."
              : "Provide the required flow rate during fire emergencies."}
          </li>
          <li>
            {isAr
              ? "ضمان وصول المياه إلى أعلى وأبعد نقاط الشبكة."
              : "Ensure water reaches the highest and most remote points of the system."}
          </li>
          <li>
            {isAr
              ? "دعم أداء أنظمة الرش الآلي والـ Standpipe."
              : "Support sprinkler and standpipe system performance."}
          </li>
        </ul>
      </section>

      {/* Pump Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع مضخات الحريق" : "Types of Fire Pumps"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "المضخة الأفقية" : "Horizontal Split Case Pump"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "من أكثر الأنواع استخدامًا بسبب كفاءتها العالية وسهولة صيانتها."
                : "One of the most common fire pump types due to its efficiency and ease of maintenance."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "المضخة الرأسية التوربينية" : "Vertical Turbine Pump"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تستخدم عندما يكون مصدر المياه بئرًا أو خزانًا تحت الأرض."
                : "Used when the water source is a well or underground tank."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "المضخة الرأسية الخطية" : "Vertical Inline Pump"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "توفر المساحة وتستخدم في بعض التطبيقات الخاصة."
                : "Space-saving design used in specific applications."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "مضخة الشفط النهائي" : "End Suction Pump"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تستخدم في الأنظمة الصغيرة والمتوسطة."
                : "Commonly used in small to medium-sized systems."}
            </p>
          </div>

        </div>
      </section>

      {/* Drivers */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنظمة التشغيل" : "Pump Drivers"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "محرك كهربائي (Electric Motor)."
              : "Electric Motor."}
          </li>
          <li>
            {isAr
              ? "محرك ديزل (Diesel Engine)."
              : "Diesel Engine."}
          </li>
        </ul>

        <p className="mt-3 text-gray-700">
          {isAr
            ? "في العديد من المشاريع يتم استخدام مضخة رئيسية كهربائية مع مضخة احتياطية تعمل بالديزل لضمان استمرارية التشغيل."
            : "Many projects use an electric main pump with a diesel backup pump to ensure reliability."}
        </p>
      </section>

      {/* Fire Pump Set */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مجموعة مضخات الحريق" : "Fire Pump Set"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "المضخة الرئيسية (Main Pump)."
              : "Main Fire Pump."}
          </li>
          <li>
            {isAr
              ? "المضخة الاحتياطية (Standby Pump)."
              : "Standby Fire Pump."}
          </li>
          <li>
            {isAr
              ? "مضخة المحافظة على الضغط (Jockey Pump)."
              : "Jockey Pump."}
          </li>
          <li>
            {isAr
              ? "لوحات التحكم."
              : "Controllers."}
          </li>
          <li>
            {isAr
              ? "صمامات وأنظمة القياس."
              : "Valves and monitoring devices."}
          </li>
        </ul>
      </section>

      {/* Jockey Pump */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مضخة الجوكي" : "Jockey Pump"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "تُستخدم مضخة الجوكي للمحافظة على ضغط الشبكة ومنع التشغيل المتكرر للمضخة الرئيسية نتيجة التسربات البسيطة أو تغيرات الضغط الطبيعية داخل النظام."
            : "The jockey pump maintains system pressure and prevents unnecessary operation of the main fire pump due to minor leaks or pressure fluctuations."}
        </p>
      </section>

      {/* Installation Requirements */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "متطلبات التركيب" : "Installation Requirements"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "توفير مصدر مياه موثوق."
              : "Provide a reliable water supply."}
          </li>
          <li>
            {isAr
              ? "توفير غرفة مضخات مناسبة."
              : "Install within a dedicated pump room."}
          </li>
          <li>
            {isAr
              ? "توفير تهوية وتصريف مناسبين."
              : "Provide adequate ventilation and drainage."}
          </li>
          <li>
            {isAr
              ? "إمكانية الوصول لأعمال الفحص والصيانة."
              : "Allow access for inspection and maintenance."}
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
            ? "يتم تصميم وتركيب واختبار مضخات الحريق وفق متطلبات NFPA 20 بالإضافة إلى متطلبات الكود السعودي للحريق والجهات المختصة."
            : "Fire pumps are designed, installed, and tested in accordance with NFPA 20 and applicable local fire code requirements."}
        </p>
      </section>

    </div>
  );
}