'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function ModulesPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "وحدات النظام (Modules)" : "Fire Alarm Modules"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُستخدم وحدات النظام في أنظمة إنذار الحريق القابلة للعنونة لربط ومراقبة الأجهزة الخارجية والتحكم بها. تعمل هذه الوحدات كحلقة وصل بين لوحة التحكم والمعدات الميدانية المختلفة."
            : "Modules are used in addressable fire alarm systems to monitor and control external devices. They act as an interface between the fire alarm control panel and field equipment."}
        </p>
      </div>

      {/* Purpose */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "وظيفة الوحدات" : "Purpose of Modules"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "مراقبة الإشارات القادمة من الأجهزة الخارجية."
              : "Monitor signals from external devices."}
          </li>
          <li>
            {isAr
              ? "إرسال أوامر التحكم إلى المعدات المختلفة."
              : "Send control commands to field equipment."}
          </li>
          <li>
            {isAr
              ? "توفير واجهات بين النظام والأجهزة التقليدية."
              : "Provide interfaces between the system and conventional devices."}
          </li>
          <li>
            {isAr
              ? "توسيع إمكانيات نظام الإنذار."
              : "Expand the capabilities of the fire alarm system."}
          </li>
        </ul>
      </section>

      {/* Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أنواع الوحدات" : "Types of Modules"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "وحدة إدخال" : "Input Module"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تستخدم لمراقبة إشارات الأجهزة الخارجية مثل مفاتيح التدفق ومفاتيح الإشراف."
                : "Used to monitor external devices such as flow switches and supervisory switches."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "وحدة إخراج" : "Output Module"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تستخدم للتحكم في الأجهزة الخارجية مثل أنظمة التهوية والأبواب المقاومة للحريق."
                : "Used to control external equipment such as HVAC systems and fire doors."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "وحدة إدخال/إخراج" : "Input/Output Module"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تجمع بين وظائف المراقبة والتحكم في وحدة واحدة."
                : "Combines monitoring and control functions in a single module."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "وحدة المنطقة التقليدية" : "Zone Monitor Module"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تسمح بربط كواشف أو أجهزة تقليدية داخل نظام معنْوَن."
                : "Allows conventional devices to be connected to an addressable system."}
            </p>
          </div>

        </div>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "التطبيقات الشائعة" : "Common Applications"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "مراقبة مفاتيح تدفق المياه (Flow Switches)."
              : "Monitoring water flow switches."}
          </li>
          <li>
            {isAr
              ? "مراقبة مفاتيح الإشراف (Supervisory Switches)."
              : "Monitoring supervisory switches."}
          </li>
          <li>
            {isAr
              ? "التحكم في مراوح سحب الدخان."
              : "Controlling smoke extraction fans."}
          </li>
          <li>
            {isAr
              ? "التحكم في الأبواب المقاومة للحريق."
              : "Controlling fire-rated doors."}
          </li>
          <li>
            {isAr
              ? "إيقاف أنظمة التكييف والتهوية عند الحريق."
              : "Shutting down HVAC systems during fire events."}
          </li>
        </ul>
      </section>

      {/* Benefits */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المميزات" : "Benefits"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "مرونة عالية في تصميم النظام."
              : "High flexibility in system design."}
          </li>
          <li>
            {isAr
              ? "سهولة دمج الأنظمة المختلفة."
              : "Easy integration with other building systems."}
          </li>
          <li>
            {isAr
              ? "تحديد دقيق لموقع الجهاز من خلال العنوان البرمجي."
              : "Accurate device identification through addressing."}
          </li>
          <li>
            {isAr
              ? "تحسين قدرات المراقبة والتحكم."
              : "Enhanced monitoring and control capabilities."}
          </li>
        </ul>
      </section>

    </div>
  );
}