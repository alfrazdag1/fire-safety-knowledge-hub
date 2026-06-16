'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function ValvesPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "الصمامات" : "Fire Protection Valves"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعد الصمامات من المكونات الأساسية في أنظمة مكافحة الحريق، حيث تُستخدم للتحكم في تدفق المياه، وعزل أجزاء الشبكة، ومراقبة حالة النظام. ويساهم الاختيار الصحيح للصمامات في ضمان موثوقية وكفاءة أنظمة الحماية من الحريق."
            : "Valves are essential components of fire protection systems. They are used to control water flow, isolate system sections, and monitor system status. Proper valve selection helps ensure system reliability and performance."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "وظائف الصمامات" : "Functions of Valves"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "التحكم في تدفق المياه داخل الشبكة."
              : "Control water flow within the system."}
          </li>
          <li>
            {isAr
              ? "عزل أجزاء معينة أثناء الصيانة."
              : "Isolate sections during maintenance."}
          </li>
          <li>
            {isAr
              ? "منع رجوع المياه إلى المصدر."
              : "Prevent backflow to the water source."}
          </li>
          <li>
            {isAr
              ? "مراقبة وتشغيل أنظمة الحماية من الحريق."
              : "Support monitoring and operation of fire protection systems."}
          </li>
        </ul>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع الصمامات" : "Types of Valves"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "صمام البوابة" : "Gate Valve"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يُستخدم لعزل أجزاء الشبكة ويعمل بوضعية الفتح الكامل أو الإغلاق الكامل."
                : "Used for system isolation and operates fully open or fully closed."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "صمام الفراشة" : "Butterfly Valve"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "من أكثر الصمامات استخدامًا في أنظمة الحريق بسبب سهولة التشغيل وصغر الحجم."
                : "Widely used in fire systems due to compact size and ease of operation."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "صمام عدم الرجوع" : "Check Valve"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يسمح بتدفق المياه في اتجاه واحد فقط ويمنع رجوعها."
                : "Allows water flow in one direction and prevents reverse flow."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "صمام الإنذار" : "Alarm Check Valve"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يستخدم في أنظمة الرش الرطبة لإرسال إشارة عند تدفق المياه."
                : "Used in wet sprinkler systems to generate an alarm when water flows."}
            </p>
          </div>

        </div>
      </section>

      {/* Supervisory Monitoring */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مراقبة الصمامات" : "Valve Supervision"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "تُزوَّد صمامات العزل المهمة بمفاتيح إشراف (Tamper Switches) مرتبطة بنظام إنذار الحريق لإرسال إشارة إشراف عند إغلاق الصمام أو تغيير وضعه."
            : "Critical isolation valves are commonly equipped with tamper switches connected to the fire alarm system to generate supervisory signals if the valve position changes."}
        </p>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أماكن الاستخدام" : "Applications"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "أنظمة الرش الآلي."
              : "Sprinkler systems."}
          </li>
          <li>
            {isAr
              ? "شبكات المواسير العمودية."
              : "Standpipe systems."}
          </li>
          <li>
            {isAr
              ? "غرف مضخات الحريق."
              : "Fire pump rooms."}
          </li>
          <li>
            {isAr
              ? "خزانات المياه وشبكات التوزيع."
              : "Water tanks and distribution networks."}
          </li>
          <li>
            {isAr
              ? "أنظمة الإطفاء الخاصة."
              : "Special suppression systems."}
          </li>
        </ul>
      </section>

      {/* Maintenance */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الفحص والصيانة" : "Inspection and Maintenance"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "التأكد من أن الصمامات في الوضع الصحيح."
              : "Verify valves are in the correct position."}
          </li>
          <li>
            {isAr
              ? "فحص مفاتيح الإشراف بشكل دوري."
              : "Inspect supervisory switches regularly."}
          </li>
          <li>
            {isAr
              ? "اختبار التشغيل والحركة الدورية للصمامات."
              : "Perform periodic operational testing."}
          </li>
          <li>
            {isAr
              ? "التحقق من عدم وجود تسربات أو تآكل."
              : "Check for leaks and corrosion."}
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
            ? "تخضع الصمامات المستخدمة في أنظمة مكافحة الحريق لمتطلبات ومعايير NFPA 13 وNFPA 20 وNFPA 25 بالإضافة إلى متطلبات الكود السعودي للحريق."
            : "Fire protection valves are governed by NFPA 13, NFPA 20, NFPA 25, and applicable local fire code requirements."}
        </p>
      </section>

    </div>
  );
}