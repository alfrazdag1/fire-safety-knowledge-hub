'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function WaterExtinguisherPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "طفاية الماء" : "Water Fire Extinguisher"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "طفاية الماء هي أبسط أنواع طفايات الحريق وأكثرها شيوعًا في مكافحة حرائق المواد الصلبة القابلة للاشتعال. تعتمد على تبريد المادة المشتعلة وخفض درجة حرارتها إلى ما دون درجة الاشتعال."
            : "Water extinguishers are among the simplest and most common fire extinguishers. They work by cooling the burning material and reducing its temperature below the ignition point."}
        </p>
      </div>

      {/* Principle */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مبدأ العمل" : "Operating Principle"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "يقوم الماء بامتصاص الحرارة من المادة المشتعلة مما يؤدي إلى تبريدها وإيقاف عملية الاحتراق. لذلك تُعتبر طفايات الماء فعالة جدًا ضد حرائق المواد الصلبة العادية."
            : "Water absorbs heat from burning materials, cooling them and stopping the combustion process. This makes water extinguishers highly effective for ordinary combustible fires."}
        </p>
      </section>

      {/* Fire Classes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "فئات الحرائق المناسبة" : "Suitable Fire Classes"}
        </h2>

        <div className="border rounded-lg p-5 bg-green-50">
          <h3 className="font-semibold text-lg mb-2 text-green-700">
            Class A
          </h3>

          <p className="text-gray-700">
            {isAr
              ? "حرائق المواد الصلبة مثل الخشب، الورق، الكرتون، الأقمشة، والبلاستيك العادي."
              : "Fires involving wood, paper, cardboard, textiles, and ordinary combustible materials."}
          </p>
        </div>
      </section>

      {/* Not Suitable */}
      <section>
        <h2 className="text-2xl font-semibold mb-3 text-red-700">
          {isAr ? "غير مناسبة لـ" : "Not Suitable For"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            <strong>Class B</strong>{" "}
            {isAr
              ? "- حرائق السوائل القابلة للاشتعال."
              : "- Flammable liquid fires."}
          </li>

          <li>
            <strong>Class C</strong>{" "}
            {isAr
              ? "- المعدات الكهربائية تحت الجهد."
              : "- Energized electrical equipment."}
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
              ? "تحذير: لا تستخدم الماء على المعدات الكهربائية أو السوائل القابلة للاشتعال لأن ذلك قد يزيد من خطورة الحريق."
              : "Warning: Never use water on electrical equipment or flammable liquid fires, as it may worsen the situation."}
          </p>
        </div>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr ? "أسطوانة الطفاية." : "Extinguisher cylinder."}
          </li>
          <li>
            {isAr ? "مقبض التشغيل." : "Operating handle."}
          </li>
          <li>
            {isAr ? "مسمار الأمان." : "Safety pin."}
          </li>
          <li>
            {isAr ? "الخرطوم أو الفوهة." : "Hose or nozzle."}
          </li>
          <li>
            {isAr ? "مادة الإطفاء (الماء)." : "Extinguishing agent (water)."}
          </li>
        </ul>
      </section>

      {/* Advantages */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المميزات" : "Advantages"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr ? "فعالة جدًا لحرائق الفئة A." : "Highly effective for Class A fires."}
          </li>
          <li>
            {isAr ? "سهلة الاستخدام." : "Easy to use."}
          </li>
          <li>
            {isAr ? "منخفضة التكلفة." : "Low cost."}
          </li>
          <li>
            {isAr ? "صديقة للبيئة." : "Environmentally friendly."}
          </li>
        </ul>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن الاستخدام" : "Typical Applications"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "المكاتب." : "Offices."}</li>
          <li>{isAr ? "المدارس." : "Schools."}</li>
          <li>{isAr ? "المخازن العامة." : "General storage areas."}</li>
          <li>{isAr ? "المباني الإدارية." : "Administrative buildings."}</li>
          <li>{isAr ? "المناطق ذات المواد الصلبة القابلة للاشتعال." : "Areas containing ordinary combustibles."}</li>
        </ul>
      </section>

      {/* Inspection */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الفحص والصيانة" : "Inspection and Maintenance"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr ? "فحص بصري شهري." : "Monthly visual inspection."}
          </li>
          <li>
            {isAr ? "التأكد من سلامة الخرطوم والفوهة." : "Check hose and nozzle condition."}
          </li>
          <li>
            {isAr ? "التحقق من عدم وجود تسرب أو تلف." : "Inspect for leaks or damage."}
          </li>
          <li>
            {isAr ? "إجراء الصيانة الدورية وفق متطلبات NFPA 10." : "Perform periodic maintenance according to NFPA 10."}
          </li>
        </ul>
      </section>

    </div>
  );
}