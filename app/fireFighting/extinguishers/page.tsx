'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function ExtinguishersPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "طفايات الحريق" : "Fire Extinguishers"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعد طفايات الحريق من أهم وسائل مكافحة الحرائق في مراحلها الأولى. وهي أجهزة محمولة تحتوي على مواد إطفاء مختلفة تُستخدم للسيطرة على الحرائق الصغيرة قبل انتشارها وتحولها إلى حريق كبير."
            : "Fire extinguishers are among the most important first-response firefighting tools. They contain extinguishing agents used to control small fires before they spread and become major incidents."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أهداف استخدام الطفايات" : "Purpose of Fire Extinguishers"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "السيطرة على الحريق في بدايته."
              : "Control fires at an early stage."}
          </li>
          <li>
            {isAr
              ? "تقليل الخسائر البشرية والمادية."
              : "Reduce property damage and safety risks."}
          </li>
          <li>
            {isAr
              ? "توفير وسيلة استجابة فورية قبل وصول فرق الإطفاء."
              : "Provide immediate response before firefighters arrive."}
          </li>
          <li>
            {isAr
              ? "دعم إجراءات السلامة داخل المنشآت."
              : "Support overall fire safety measures."}
          </li>
        </ul>
      </section>

      {/* Fire Classes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "تصنيفات الحرائق" : "Classes of Fire"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">Class A</h3>
            <p className="text-gray-700">
              {isAr
                ? "حرائق المواد الصلبة مثل الخشب والورق والأقمشة."
                : "Fires involving ordinary combustible materials such as wood, paper, and textiles."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">Class B</h3>
            <p className="text-gray-700">
              {isAr
                ? "حرائق السوائل والغازات القابلة للاشتعال."
                : "Fires involving flammable liquids and gases."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">Class C</h3>
            <p className="text-gray-700">
              {isAr
                ? "حرائق المعدات الكهربائية تحت الجهد."
                : "Fires involving energized electrical equipment."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">Class K</h3>
            <p className="text-gray-700">
              {isAr
                ? "حرائق زيوت ودهون الطهي في المطابخ."
                : "Fires involving cooking oils and fats."}
            </p>
          </div>

        </div>
      </section>

      {/* Extinguisher Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع طفايات الحريق" : "Types of Fire Extinguishers"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "طفاية الماء" : "Water Extinguisher"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "مناسبة لحرائق الفئة A."
                : "Suitable for Class A fires."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "طفاية الرغوة" : "Foam Extinguisher"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "مناسبة لحرائق الفئتين A وB."
                : "Suitable for Class A and B fires."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "طفاية ثاني أكسيد الكربون" : "CO₂ Extinguisher"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تستخدم للحرائق الكهربائية وحرائق السوائل القابلة للاشتعال."
                : "Used for electrical fires and flammable liquid fires."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "طفاية البودرة الجافة" : "Dry Powder Extinguisher"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "من أكثر الأنواع انتشارًا وتناسب عدة فئات من الحرائق."
                : "One of the most widely used extinguishers and suitable for multiple fire classes."}
            </p>
          </div>

        </div>
      </section>

      {/* PASS Method */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "طريقة استخدام الطفاية" : "How to Use an Extinguisher"}
        </h2>

        <div className="bg-gray-50 border rounded-lg p-5">
          <h3 className="font-semibold mb-3">
            PASS Method
          </h3>

          <ul className="space-y-2 text-gray-700">
            <li>
              <strong>P - Pull:</strong>{" "}
              {isAr
                ? "اسحب مسمار الأمان."
                : "Pull the safety pin."}
            </li>

            <li>
              <strong>A - Aim:</strong>{" "}
              {isAr
                ? "وجه الفوهة نحو قاعدة اللهب."
                : "Aim at the base of the fire."}
            </li>

            <li>
              <strong>S - Squeeze:</strong>{" "}
              {isAr
                ? "اضغط على المقبض."
                : "Squeeze the handle."}
            </li>

            <li>
              <strong>S - Sweep:</strong>{" "}
              {isAr
                ? "حرّك الرش من اليمين إلى اليسار حتى إخماد الحريق."
                : "Sweep from side to side until the fire is extinguished."}
            </li>
          </ul>
        </div>
      </section>

      {/* Installation */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "متطلبات التركيب" : "Installation Requirements"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تركيب الطفايات في أماكن ظاهرة وسهلة الوصول."
              : "Install extinguishers in visible and accessible locations."}
          </li>
          <li>
            {isAr
              ? "وضع لوحات إرشادية واضحة."
              : "Provide clear identification signage."}
          </li>
          <li>
            {isAr
              ? "اختيار نوع الطفاية حسب طبيعة المخاطر."
              : "Select the extinguisher type based on the hazard."}
          </li>
          <li>
            {isAr
              ? "توزيع الطفايات وفق متطلبات الكود."
              : "Distribute extinguishers according to code requirements."}
          </li>
        </ul>
      </section>

      {/* Inspection */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الفحص والصيانة" : "Inspection and Maintenance"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "فحص شهري للتأكد من الجاهزية."
              : "Perform monthly visual inspections."}
          </li>
          <li>
            {isAr
              ? "التحقق من ضغط الطفاية وسلامة الخرطوم."
              : "Check pressure gauge and hose condition."}
          </li>
          <li>
            {isAr
              ? "التأكد من وجود بطاقة الصيانة."
              : "Verify maintenance tags are present."}
          </li>
          <li>
            {isAr
              ? "إجراء الصيانة الدورية وإعادة التعبئة عند الحاجة."
              : "Perform periodic maintenance and recharge when required."}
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
            ? "يتم اختيار وتركيب وفحص طفايات الحريق وفق متطلبات NFPA 10 والكود السعودي للحريق، مع مراعاة نوع الإشغال ومستوى الخطورة داخل المنشأة."
            : "Fire extinguishers are selected, installed, inspected, and maintained in accordance with NFPA 10 and applicable local fire code requirements."}
        </p>
      </section>

    </div>
  );
}