'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function FoamExtinguisherPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "طفاية الرغوة" : "Foam Fire Extinguisher"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تستخدم طفايات الرغوة لمكافحة حرائق المواد الصلبة والسوائل القابلة للاشتعال. تعمل الرغوة على تبريد الحريق وتكوين طبقة عازلة فوق سطح الوقود تمنع وصول الأكسجين وتحد من إعادة الاشتعال."
            : "Foam extinguishers are used for fires involving ordinary combustibles and flammable liquids. The foam cools the fire and forms a blanket over the fuel surface, preventing oxygen from reaching the fire and reducing the risk of re-ignition."}
        </p>
      </div>

      {/* Principle */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مبدأ العمل" : "Operating Principle"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "تعمل الرغوة بطريقتين: تبريد سطح المادة المشتعلة وخلق طبقة عازلة تمنع الأبخرة القابلة للاشتعال من الاختلاط بالأكسجين."
            : "Foam extinguishes fire by cooling the burning material and creating a protective layer that separates flammable vapors from oxygen."}
        </p>
      </section>

      {/* Fire Classes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "فئات الحرائق المناسبة" : "Suitable Fire Classes"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-5 bg-green-50">
            <h3 className="font-semibold text-lg mb-2 text-green-700">
              Class A
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "حرائق المواد الصلبة مثل الخشب والورق والأقمشة."
                : "Fires involving wood, paper, textiles, and other ordinary combustibles."}
            </p>
          </div>

          <div className="border rounded-lg p-5 bg-green-50">
            <h3 className="font-semibold text-lg mb-2 text-green-700">
              Class B
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "حرائق السوائل القابلة للاشتعال مثل البنزين والديزل والمذيبات."
                : "Fires involving flammable liquids such as gasoline, diesel, and solvents."}
            </p>
          </div>

        </div>
      </section>

      {/* Not Suitable */}
      <section>
        <h2 className="text-2xl font-semibold mb-3 text-red-700">
          {isAr ? "غير مناسبة لـ" : "Not Suitable For"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            <strong>Class C</strong>{" "}
            {isAr
              ? "- المعدات الكهربائية تحت الجهد."
              : "- Energized electrical equipment."}
          </li>

          <li>
            <strong>Class D</strong>{" "}
            {isAr
              ? "- حرائق المعادن القابلة للاشتعال."
              : "- Combustible metal fires."}
          </li>

          <li>
            <strong>Class K</strong>{" "}
            {isAr
              ? "- زيوت ودهون الطهي."
              : "- Cooking oils and fats."}
          </li>
        </ul>

        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 font-medium">
            {isAr
              ? "تحذير: لا تستخدم طفاية الرغوة على الأجهزة الكهربائية المتصلة بالتيار الكهربائي."
              : "Warning: Do not use foam extinguishers on energized electrical equipment."}
          </p>
        </div>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "أسطوانة الطفاية." : "Extinguisher cylinder."}</li>
          <li>{isAr ? "مقبض التشغيل." : "Operating handle."}</li>
          <li>{isAr ? "مسمار الأمان." : "Safety pin."}</li>
          <li>{isAr ? "الخرطوم والفوهة." : "Hose and nozzle."}</li>
          <li>{isAr ? "مادة الرغوة." : "Foam extinguishing agent."}</li>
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
              ? "فعالة ضد حرائق الفئتين A و B."
              : "Effective for both Class A and Class B fires."}
          </li>
          <li>
            {isAr
              ? "تقلل من احتمالية إعادة الاشتعال."
              : "Reduces the chance of re-ignition."}
          </li>
          <li>
            {isAr
              ? "سهولة التشغيل والاستخدام."
              : "Easy to operate."}
          </li>
          <li>
            {isAr
              ? "توفر تغطية جيدة للسوائل المشتعلة."
              : "Provides excellent coverage for flammable liquid fires."}
          </li>
        </ul>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن الاستخدام" : "Typical Applications"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "محطات الوقود." : "Fuel stations."}</li>
          <li>{isAr ? "المستودعات." : "Warehouses."}</li>
          <li>{isAr ? "ورش الصيانة." : "Maintenance workshops."}</li>
          <li>{isAr ? "مخازن السوائل القابلة للاشتعال." : "Flammable liquid storage areas."}</li>
          <li>{isAr ? "المباني التجارية والإدارية." : "Commercial and office buildings."}</li>
        </ul>
      </section>

      {/* Inspection */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الفحص والصيانة" : "Inspection and Maintenance"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "فحص بصري شهري." : "Monthly visual inspection."}</li>
          <li>{isAr ? "التحقق من سلامة الخرطوم والفوهة." : "Inspect hose and nozzle condition."}</li>
          <li>{isAr ? "فحص ضغط الطفاية." : "Check extinguisher pressure."}</li>
          <li>{isAr ? "إجراء الصيانة الدورية وفق NFPA 10." : "Perform periodic maintenance according to NFPA 10."}</li>
        </ul>
      </section>

    </div>
  );
}