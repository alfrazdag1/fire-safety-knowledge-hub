'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function FireDepartmentConnectionPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr
            ? "وصلة الدفاع المدني"
            : "Fire Department Connection (FDC)"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "وصلة الدفاع المدني (FDC) هي نقطة اتصال خارجية تسمح لفرق الإطفاء بتزويد أنظمة مكافحة الحريق بالمياه من سيارات الإطفاء أثناء حالات الطوارئ. وتُعد جزءًا أساسيًا من أنظمة الرش الآلي وشبكات المواسير العمودية."
            : "A Fire Department Connection (FDC) is an external connection that allows firefighters to supply water from fire apparatus into a building's fire protection system during emergencies. It is a critical component of sprinkler and standpipe systems."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الغرض من FDC" : "Purpose of FDC"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "توفير مصدر مياه إضافي أثناء مكافحة الحريق."
              : "Provide an additional water supply during firefighting operations."}
          </li>
          <li>
            {isAr
              ? "دعم أنظمة الرش الآلي عند زيادة الطلب على المياه."
              : "Support sprinkler systems when water demand increases."}
          </li>
          <li>
            {isAr
              ? "تعزيز أداء شبكات المواسير العمودية."
              : "Enhance standpipe system performance."}
          </li>
          <li>
            {isAr
              ? "تمكين فرق الإطفاء من ضخ المياه مباشرة إلى الشبكة."
              : "Allow firefighters to pump water directly into the system."}
          </li>
        </ul>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "مداخل الخراطيم (Inlets)."
              : "Hose inlets."}
          </li>
          <li>
            {isAr
              ? "صمام عدم الرجوع (Check Valve)."
              : "Check valve."}
          </li>
          <li>
            {isAr
              ? "أغطية الحماية."
              : "Protective caps."}
          </li>
          <li>
            {isAr
              ? "لوحة تعريف النظام."
              : "Identification sign."}
          </li>
          <li>
            {isAr
              ? "أنابيب الربط بالشبكة."
              : "Connection piping."}
          </li>
        </ul>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع الوصلات" : "Types of FDC"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "وصلة لأنظمة الرش" : "Sprinkler System FDC"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "مخصصة لتغذية أنظمة الرش الآلي بالمياه."
                : "Designed to supply water to sprinkler systems."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "وصلة لشبكات المواسير العمودية" : "Standpipe FDC"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "مخصصة لتغذية أنظمة Standpipe أثناء عمليات الإطفاء."
                : "Designed to supply standpipe systems during firefighting operations."}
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
              ? "تركيبها في موقع واضح وسهل الوصول."
              : "Install in a visible and accessible location."}
          </li>
          <li>
            {isAr
              ? "توفير مساحة كافية لوصول سيارات الإطفاء."
              : "Provide adequate access for fire apparatus."}
          </li>
          <li>
            {isAr
              ? "وضع لوحات تعريف واضحة تبين النظام المغذى."
              : "Provide clear signage identifying the connected system."}
          </li>
          <li>
            {isAr
              ? "حمايتها من الصدمات والعوامل البيئية."
              : "Protect against damage and environmental conditions."}
          </li>
        </ul>
      </section>

      {/* Operation */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "آلية العمل" : "Operation"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "عند وصول فرق الإطفاء إلى موقع الحريق يتم توصيل خراطيم سيارة الإطفاء بوصلة FDC ومن ثم ضخ المياه إلى داخل شبكة الإطفاء لزيادة التدفق والضغط اللازمين لمكافحة الحريق."
            : "Upon arrival, firefighters connect hoses from the fire apparatus to the FDC and pump water into the fire protection system to increase flow and pressure for firefighting operations."}
        </p>
      </section>

      {/* Inspection */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الفحص والصيانة" : "Inspection and Maintenance"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "التأكد من سلامة الأغطية والوصلات."
              : "Inspect caps and connections."}
          </li>
          <li>
            {isAr
              ? "التحقق من وضوح اللوحات التعريفية."
              : "Verify identification signs are visible."}
          </li>
          <li>
            {isAr
              ? "فحص صمام عدم الرجوع."
              : "Inspect the check valve."}
          </li>
          <li>
            {isAr
              ? "التأكد من عدم وجود عوائق أمام الوصلة."
              : "Ensure the connection remains unobstructed."}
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
            ? "يتم تصميم وتركيب وصلة الدفاع المدني وفق متطلبات NFPA 13 وNFPA 14 بالإضافة إلى متطلبات الكود السعودي للحريق والجهات المختصة."
            : "Fire Department Connections are designed and installed in accordance with NFPA 13, NFPA 14, and applicable local fire code requirements."}
        </p>
      </section>

    </div>
  );
}