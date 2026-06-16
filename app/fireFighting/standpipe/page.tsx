'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function StandpipePage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "أنظمة المواسير العمودية" : "Standpipe Systems"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "أنظمة المواسير العمودية (Standpipe Systems) هي شبكات أنابيب ثابتة داخل المباني توفر نقاط مياه جاهزة لمكافحة الحرائق. تُستخدم بشكل أساسي من قبل فرق الإطفاء وشاغلي المبنى للوصول السريع إلى المياه في المباني متعددة الطوابق والمنشآت الكبيرة."
            : "Standpipe Systems are fixed piping networks installed within buildings to provide readily available water outlets for firefighting. They are primarily intended for use by firefighters and, in some cases, trained building occupants."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أهداف النظام" : "System Objectives"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "توفير مصدر مياه قريب من منطقة الحريق."
              : "Provide water close to the fire location."}
          </li>
          <li>
            {isAr
              ? "تسهيل عمليات مكافحة الحريق داخل المباني المرتفعة."
              : "Facilitate firefighting operations in high-rise buildings."}
          </li>
          <li>
            {isAr
              ? "تقليل الوقت اللازم لتمديد الخراطيم."
              : "Reduce the time required to deploy fire hoses."}
          </li>
          <li>
            {isAr
              ? "دعم فرق الدفاع المدني أثناء الطوارئ."
              : "Support fire department operations during emergencies."}
          </li>
        </ul>
      </section>

      {/* Classes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "تصنيف أنظمة Standpipe" : "Classes of Standpipe Systems"}
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الفئة الأولى" : "Class I"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "مخصصة لفرق الإطفاء وتحتوي على مخارج 2½ بوصة."
                : "Intended for firefighter use with 2½-inch hose connections."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الفئة الثانية" : "Class II"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "مخصصة لشاغلي المبنى وتحتوي عادة على خراطيم جاهزة للاستخدام."
                : "Intended for trained occupants using hose stations."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الفئة الثالثة" : "Class III"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تجمع بين خصائص الفئتين الأولى والثانية."
                : "Combines features of both Class I and Class II systems."}
            </p>
          </div>

        </div>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع الأنظمة" : "Types of Standpipe Systems"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "النظام الرطب" : "Automatic Wet Standpipe"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يبقى ممتلئًا بالمياه بشكل دائم وجاهزًا للاستخدام."
                : "Permanently filled with water and ready for immediate use."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "النظام الجاف" : "Dry Standpipe"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يبقى فارغًا ويتم تزويده بالمياه من قبل فرق الإطفاء."
                : "Remains empty until supplied by the fire department."}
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
              ? "الأنابيب الرأسية (Risers)."
              : "Vertical risers."}
          </li>
          <li>
            {isAr
              ? "محابس ومخارج الخراطيم."
              : "Hose valves and outlets."}
          </li>
          <li>
            {isAr
              ? "مضخات الحريق."
              : "Fire pumps."}
          </li>
          <li>
            {isAr
              ? "مصدر المياه أو الخزان."
              : "Water supply source or tank."}
          </li>
          <li>
            {isAr
              ? "وصلة الدفاع المدني (FDC)."
              : "Fire Department Connection (FDC)."}
          </li>
        </ul>
      </section>

      {/* Installation Locations */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن التركيب الشائعة" : "Common Installation Locations"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "المباني المرتفعة."
              : "High-rise buildings."}
          </li>
          <li>
            {isAr
              ? "الأبراج السكنية والتجارية."
              : "Residential and commercial towers."}
          </li>
          <li>
            {isAr
              ? "المستشفيات والفنادق."
              : "Hospitals and hotels."}
          </li>
          <li>
            {isAr
              ? "المراكز التجارية الكبيرة."
              : "Large shopping malls."}
          </li>
          <li>
            {isAr
              ? "المستودعات والمنشآت الصناعية."
              : "Warehouses and industrial facilities."}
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
            ? "يتم تصميم وتركيب أنظمة المواسير العمودية وفق متطلبات NFPA 14 ومتطلبات الكود السعودي للحريق، مع مراعاة التدفق والضغط المطلوبين للوصول إلى جميع أجزاء المبنى."
            : "Standpipe systems are designed and installed in accordance with NFPA 14 and applicable fire code requirements, ensuring adequate pressure and flow throughout the building."}
        </p>
      </section>

    </div>
  );
}