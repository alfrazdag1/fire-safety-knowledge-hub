'use client';

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function FireAlarmPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  const sections = [
    {
      titleAr: "لوحات التحكم",
      titleEn: "Control Panels",
      descriptionAr: "التعرف على أنواع لوحات إنذار الحريق ووظائفها.",
      descriptionEn: "Learn about fire alarm control panels and their functions.",
      href: "/fireAlarm/control-panels/facp",
    },
    {
      titleAr: "أجهزة الكشف",
      titleEn: "Detectors",
      descriptionAr: "التعرف على كواشف الدخان والحرارة واللهب والغازات.",
      descriptionEn: "Learn about smoke, heat, flame, and gas detectors.",
      href: "/fireAlarm/detectors/smoke",
    },
    {
      titleAr: "الأجهزة الطرفية",
      titleEn: "Devices",
      descriptionAr: "نقاط النداء اليدوية وأجهزة التنبيه الصوتية والضوئية.",
      descriptionEn: "Manual call points, sounders, strobes, and modules.",
      href: "/fireAlarm/devices/mcp",
    },
  ];

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="max-w-6xl mx-auto space-y-10"
    >
      {/* Hero */}
      <section className="text-center py-10">
        <h1 className="text-5xl font-bold text-red-700 mb-4">
          {isAr ? "نظام إنذار الحريق" : "Fire Alarm System"}
        </h1>

        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          {isAr
            ? "يُعد نظام إنذار الحريق من أهم أنظمة الحماية والسلامة، حيث يهدف إلى الكشف المبكر عن الحريق وتنبيه شاغلي المبنى لاتخاذ الإجراءات المناسبة والإخلاء الآمن."
            : "A Fire Alarm System is one of the most important life safety systems. It provides early fire detection and alerts occupants to take appropriate action and evacuate safely."}
        </p>
      </section>

      {/* Overview */}
      <section className="bg-white border rounded-xl p-6">
        <h2 className="text-2xl font-semibold mb-4">
          {isAr ? "نظرة عامة" : "Overview"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "يتكون نظام إنذار الحريق من مجموعة من الأجهزة المترابطة التي تعمل على اكتشاف الحريق وإرسال الإشارات إلى لوحة التحكم ومن ثم تشغيل أجهزة التنبيه وإدارة الاستجابات المرتبطة بالحريق."
            : "A fire alarm system consists of interconnected devices designed to detect fire conditions, transmit signals to the control panel, activate notification appliances, and manage emergency responses."}
        </p>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-3xl font-bold mb-6">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="bg-white border rounded-xl p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-red-700 mb-3">
                {isAr ? section.titleAr : section.titleEn}
              </h3>

              <p className="text-gray-600">
                {isAr
                  ? section.descriptionAr
                  : section.descriptionEn}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h2 className="text-2xl font-semibold text-red-700 mb-4">
          {isAr ? "آلية عمل النظام" : "How the System Works"}
        </h2>

        <div className="space-y-3 text-gray-700">
          <p>
            1. {isAr
              ? "يكتشف الكاشف أو نقطة النداء اليدوية وجود حريق."
              : "A detector or manual call point identifies a fire condition."}
          </p>

          <p>
            2. {isAr
              ? "تنتقل الإشارة إلى لوحة التحكم."
              : "The signal is transmitted to the control panel."}
          </p>

          <p>
            3. {isAr
              ? "تقوم اللوحة بمعالجة الإشارة وتحديد موقع الحادث."
              : "The panel processes the signal and identifies the location."}
          </p>

          <p>
            4. {isAr
              ? "يتم تشغيل أجهزة التنبيه الصوتية والضوئية."
              : "Notification appliances are activated."}
          </p>

          <p>
            5. {isAr
              ? "يمكن إرسال إشارات إلى أنظمة أخرى مثل الإطفاء أو إدارة المبنى."
              : "Signals may be sent to other systems such as fire suppression or building management systems."}
          </p>
        </div>
      </section>

      {/* System Types */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          {isAr ? "أنواع أنظمة الإنذار" : "Types of Fire Alarm Systems"}
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="border rounded-lg p-5">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "النظام التقليدي" : "Conventional System"}
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يقسم المبنى إلى مناطق (Zones)، ويحدد النظام المنطقة التي حدث بها الإنذار دون تحديد الجهاز بدقة."
                : "The building is divided into zones. The system identifies the alarm zone but not the exact device."}
            </p>
          </div>

          <div className="border rounded-lg p-5">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "النظام المعنون" : "Addressable System"}
            </h3>

            <p className="text-gray-600">
              {isAr
                ? "يمنح كل جهاز عنوانًا فريدًا مما يسمح بتحديد الجهاز الذي أصدر الإنذار أو العطل بدقة."
                : "Each device has a unique address, allowing precise identification of alarms and faults."}
            </p>
          </div>

        </div>
      </section>

      {/* Standards */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          {isAr ? "المعايير المرجعية" : "Reference Standards"}
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">NFPA 72</h3>
            <p className="text-gray-600">
              {isAr
                ? "الكود الوطني لأنظمة إنذار الحريق والإشارات."
                : "National Fire Alarm and Signaling Code."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">IBC</h3>
            <p className="text-gray-600">
              {isAr
                ? "متطلبات أنظمة الحماية ضمن كود البناء."
                : "Building code requirements for fire protection systems."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">SBC 801</h3>
            <p className="text-gray-600">
              {isAr
                ? "كود الحريق السعودي ومتطلبات أنظمة الإنذار."
                : "Saudi Fire Code requirements for fire alarm systems."}
            </p>
          </div>

        </div>
      </section>

      {/* Benefits */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          {isAr ? "أهمية النظام" : "Why Fire Alarm Systems Matter"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "الكشف المبكر عن الحريق."
              : "Early fire detection."}
          </li>

          <li>
            {isAr
              ? "حماية الأرواح وتسهيل الإخلاء."
              : "Protection of life and safe evacuation."}
          </li>

          <li>
            {isAr
              ? "تقليل الخسائر المادية."
              : "Reduction of property damage."}
          </li>

          <li>
            {isAr
              ? "تحسين سرعة استجابة فرق الطوارئ."
              : "Faster emergency response."}
          </li>

          <li>
            {isAr
              ? "الالتزام بالأنظمة والاشتراطات المعتمدة."
              : "Compliance with codes and regulations."}
          </li>
        </ul>
      </section>

      {/* Summary */}
      <section className="bg-gray-50 border rounded-xl p-6">
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الخلاصة" : "Summary"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "يمثل نظام إنذار الحريق خط الدفاع الأول في حماية الأرواح والممتلكات، ويعتمد نجاحه على التصميم الصحيح والتركيب الاحترافي والصيانة الدورية وفق المعايير المعتمدة."
            : "A fire alarm system is the first line of defense in protecting lives and property. Its effectiveness depends on proper design, professional installation, and regular maintenance in accordance with recognized standards."}
        </p>
      </section>

    </div>
  );
}