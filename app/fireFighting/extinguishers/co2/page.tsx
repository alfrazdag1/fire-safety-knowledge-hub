'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function CO2ExtinguisherPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr
            ? "طفاية ثاني أكسيد الكربون (CO₂)"
            : "CO₂ Fire Extinguisher"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تستخدم طفايات ثاني أكسيد الكربون لإطفاء الحرائق من خلال تقليل تركيز الأكسجين حول اللهب. وتُعد من أفضل الخيارات لحماية المعدات الكهربائية والإلكترونية لأنها لا تترك أي بقايا بعد الاستخدام."
            : "CO₂ fire extinguishers suppress fires by reducing the oxygen concentration around the flames. They are an excellent choice for electrical and electronic equipment because they leave no residue after discharge."}
        </p>
      </div>

      {/* Operating Principle */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مبدأ العمل" : "Operating Principle"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "يتم تخزين غاز ثاني أكسيد الكربون داخل الأسطوانة تحت ضغط عالٍ. عند تشغيل الطفاية يتم إطلاق الغاز الذي يزيح الأكسجين المحيط بالحريق ويساعد على خفض درجة الحرارة، مما يؤدي إلى إخماد اللهب."
            : "Carbon dioxide is stored under high pressure inside the cylinder. When discharged, the gas displaces oxygen around the fire and provides a cooling effect, helping extinguish the flames."}
        </p>
      </section>

      {/* Suitable Classes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "فئات الحرائق المناسبة" : "Suitable Fire Classes"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-5 bg-green-50">
            <h3 className="font-semibold text-lg mb-2 text-green-700">
              Class B
            </h3>

            <p className="text-gray-700">
              {isAr
                ? "حرائق السوائل القابلة للاشتعال."
                : "Flammable liquid fires."}
            </p>
          </div>

          <div className="border rounded-lg p-5 bg-green-50">
            <h3 className="font-semibold text-lg mb-2 text-green-700">
              Class C
            </h3>

            <p className="text-gray-700">
              {isAr
                ? "حرائق المعدات الكهربائية تحت الجهد."
                : "Energized electrical equipment."}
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
            <strong>Class A</strong>{" "}
            {isAr
              ? "- المواد الصلبة العادية التي قد تعاود الاشتعال."
              : "- Ordinary combustibles that may re-ignite."}
          </li>

          <li>
            <strong>Class K</strong>{" "}
            {isAr
              ? "- زيوت ودهون الطهي."
              : "- Cooking oils and fats."}
          </li>

          <li>
            <strong>Class D</strong>{" "}
            {isAr
              ? "- المعادن القابلة للاشتعال."
              : "- Combustible metal fires."}
          </li>
        </ul>
      </section>

      {/* Safety Warning */}
      <section>
        <div className="bg-red-50 border border-red-200 rounded-lg p-5">
          <h2 className="text-xl font-semibold text-red-700 mb-2">
            {isAr ? "تحذير هام" : "Important Warning"}
          </h2>

          <p className="text-gray-700">
            {isAr
              ? "يؤدي إطلاق ثاني أكسيد الكربون في الأماكن المغلقة إلى خفض نسبة الأكسجين، لذلك يجب توخي الحذر عند استخدامه داخل الغرف الصغيرة أو سيئة التهوية."
              : "CO₂ discharge reduces oxygen levels in enclosed spaces. Use caution when operating inside small or poorly ventilated rooms."}
          </p>
        </div>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "أسطوانة الضغط العالي." : "High-pressure cylinder."}</li>
          <li>{isAr ? "صمام التشغيل." : "Operating valve."}</li>
          <li>{isAr ? "مسمار الأمان." : "Safety pin."}</li>
          <li>{isAr ? "أنبوب أو خرطوم التفريغ." : "Discharge hose."}</li>
          <li>{isAr ? "قمع أو بوق الإطلاق (Horn)." : "Discharge horn."}</li>
          <li>{isAr ? "غاز ثاني أكسيد الكربون." : "Carbon dioxide agent."}</li>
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
              ? "لا تترك أي بقايا بعد الاستخدام."
              : "Leaves no residue after discharge."}
          </li>
          <li>
            {isAr
              ? "مناسبة للمعدات الكهربائية والإلكترونية."
              : "Ideal for electrical and electronic equipment."}
          </li>
          <li>
            {isAr
              ? "فعالة ضد حرائق السوائل القابلة للاشتعال."
              : "Effective on flammable liquid fires."}
          </li>
          <li>
            {isAr
              ? "لا تسبب تلوثًا للمعدات الحساسة."
              : "Does not contaminate sensitive equipment."}
          </li>
        </ul>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن الاستخدام" : "Typical Applications"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "غرف الكهرباء." : "Electrical rooms."}</li>
          <li>{isAr ? "غرف السيرفرات." : "Server rooms."}</li>
          <li>{isAr ? "مراكز البيانات." : "Data centers."}</li>
          <li>{isAr ? "غرف التحكم." : "Control rooms."}</li>
          <li>{isAr ? "المختبرات." : "Laboratories."}</li>
          <li>{isAr ? "معدات الاتصالات." : "Telecommunication facilities."}</li>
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
              ? "إجراء فحص بصري شهري."
              : "Perform monthly visual inspections."}
          </li>
          <li>
            {isAr
              ? "التأكد من سلامة الخرطوم والبوق."
              : "Inspect the hose and discharge horn."}
          </li>
          <li>
            {isAr
              ? "التحقق من وزن الأسطوانة."
              : "Verify cylinder weight."}
          </li>
          <li>
            {isAr
              ? "فحص عدم وجود تآكل أو تلف."
              : "Inspect for corrosion or damage."}
          </li>
          <li>
            {isAr
              ? "إجراء الصيانة الدورية وفق NFPA 10."
              : "Perform periodic maintenance according to NFPA 10."}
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
            ? "يتم اختيار وتركيب وصيانة طفايات ثاني أكسيد الكربون وفق متطلبات NFPA 10 والكود السعودي للحريق."
            : "CO₂ extinguishers are selected, installed, and maintained according to NFPA 10 and applicable local fire code requirements."}
        </p>
      </section>

    </div>
  );
}