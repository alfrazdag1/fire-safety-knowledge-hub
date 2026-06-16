'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function DryPowderExtinguisherPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "طفاية البودرة الجافة" : "Dry Powder Fire Extinguisher"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعد طفايات البودرة الجافة من أكثر أنواع الطفايات استخدامًا نظرًا لقدرتها على التعامل مع عدة أنواع من الحرائق. تعمل البودرة على إيقاف التفاعل الكيميائي لسلسلة الاحتراق وعزل الوقود عن الأكسجين."
            : "Dry powder extinguishers are among the most widely used fire extinguishers due to their ability to combat multiple classes of fire. The powder interrupts the chemical chain reaction of combustion and helps isolate the fuel from oxygen."}
        </p>
      </div>

      {/* Principle */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مبدأ العمل" : "Operating Principle"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "عند إطلاق البودرة الجافة على الحريق فإنها تشكل سحابة تغطي اللهب وتمنع استمرار التفاعل الكيميائي المسؤول عن الاحتراق، مما يؤدي إلى إخماد الحريق بسرعة."
            : "When discharged onto a fire, the dry powder forms a cloud that interrupts the combustion chain reaction and suppresses the flames rapidly."}
        </p>
      </section>

      {/* Fire Classes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "فئات الحرائق المناسبة" : "Suitable Fire Classes"}
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <div className="border rounded-lg p-5 bg-green-50">
            <h3 className="font-semibold text-lg mb-2 text-green-700">
              Class A
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "حرائق المواد الصلبة القابلة للاشتعال."
                : "Ordinary combustible materials."}
            </p>
          </div>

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

        <p className="mt-4 text-gray-700">
          {isAr
            ? "تُعرف هذه الطفايات غالبًا باسم طفايات ABC متعددة الأغراض."
            : "These extinguishers are commonly known as multi-purpose ABC extinguishers."}
        </p>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع البودرة الجافة" : "Types of Dry Powder"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              ABC Powder
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "الأكثر استخدامًا وتناسب حرائق الفئات A وB وC."
                : "Most common type, suitable for Class A, B, and C fires."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              BC Powder
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "مخصصة لحرائق السوائل القابلة للاشتعال والمعدات الكهربائية."
                : "Designed for Class B and electrical fires."}
            </p>
          </div>

        </div>
      </section>

      {/* Limitations */}
      <section>
        <h2 className="text-2xl font-semibold mb-3 text-amber-700">
          {isAr ? "القيود والملاحظات" : "Limitations"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تترك بقايا بودرة بعد الاستخدام."
              : "Leaves powder residue after discharge."}
          </li>
          <li>
            {isAr
              ? "قد تتسبب في تلف بعض المعدات الإلكترونية الحساسة."
              : "May damage sensitive electronic equipment."}
          </li>
          <li>
            {isAr
              ? "تتطلب تنظيفًا بعد الاستخدام."
              : "Requires cleanup after use."}
          </li>
        </ul>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "أسطوانة الطفاية." : "Extinguisher cylinder."}</li>
          <li>{isAr ? "مادة البودرة الجافة." : "Dry powder agent."}</li>
          <li>{isAr ? "غاز الدفع." : "Propellant gas."}</li>
          <li>{isAr ? "مقبض التشغيل." : "Operating handle."}</li>
          <li>{isAr ? "الخرطوم والفوهة." : "Hose and nozzle."}</li>
          <li>{isAr ? "مسمار الأمان." : "Safety pin."}</li>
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
              ? "متعددة الاستخدامات."
              : "Suitable for multiple fire classes."}
          </li>
          <li>
            {isAr
              ? "فعالة وسريعة الإطفاء."
              : "Fast and effective fire suppression."}
          </li>
          <li>
            {isAr
              ? "مناسبة للمخاطر الكهربائية."
              : "Suitable for electrical hazards."}
          </li>
          <li>
            {isAr
              ? "الأكثر انتشارًا في المنشآت المختلفة."
              : "Widely used in many facilities."}
          </li>
        </ul>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن الاستخدام" : "Typical Applications"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "المباني التجارية." : "Commercial buildings."}</li>
          <li>{isAr ? "المصانع." : "Industrial facilities."}</li>
          <li>{isAr ? "المستودعات." : "Warehouses."}</li>
          <li>{isAr ? "غرف الكهرباء." : "Electrical rooms."}</li>
          <li>{isAr ? "محطات الوقود." : "Fuel stations."}</li>
          <li>{isAr ? "مواقف السيارات." : "Parking garages."}</li>
        </ul>
      </section>

      {/* Inspection */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الفحص والصيانة" : "Inspection and Maintenance"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>{isAr ? "إجراء فحص بصري شهري." : "Perform monthly visual inspections."}</li>
          <li>{isAr ? "التحقق من مؤشر الضغط." : "Check the pressure gauge."}</li>
          <li>{isAr ? "فحص الخرطوم والفوهة." : "Inspect hose and nozzle."}</li>
          <li>{isAr ? "التأكد من عدم تكتل البودرة." : "Ensure the powder has not compacted."}</li>
          <li>{isAr ? "الصيانة الدورية وفق NFPA 10." : "Perform periodic maintenance according to NFPA 10."}</li>
        </ul>
      </section>

    </div>
  );
}