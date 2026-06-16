'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function FACPPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          {isAr
            ? "لوحة التحكم في إنذار الحريق"
            : "Fire Alarm Control Panel (FACP)"}
        </h1>

        <p className="text-gray-600">
          {isAr
            ? "القلب والعقل المدبر لنظام إنذار الحريق."
            : "The heart and brain of the fire alarm system."}
        </p>
      </div>

      {/* Overview */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "نظرة عامة" : "Overview"}
        </h2>

        <p className="text-gray-700 leading-7">
          {isAr
            ? "تعتبر لوحة التحكم العنصر الرئيسي في نظام إنذار الحريق، حيث تستقبل الإشارات من أجهزة الكشف ونقاط النداء اليدوي وتقوم بمعالجة المعلومات واتخاذ الإجراءات المناسبة."
            : "The Fire Alarm Control Panel receives signals from detectors and manual call points, processes the information, and initiates the required actions."}
        </p>
      </section>

      {/* Main Functions */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الوظائف الرئيسية" : "Main Functions"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            {isAr ? "مراقبة جميع الأجهزة المتصلة بالنظام" : "Monitoring all connected devices"}
          </li>

          <li>
            {isAr ? "استقبال إشارات الحريق والأعطال" : "Receiving alarm and trouble signals"}
          </li>

          <li>
            {isAr ? "تشغيل أجهزة الإنذار" : "Activating notification appliances"}
          </li>

          <li>
            {isAr ? "التحكم بالأنظمة المترابطة" : "Controlling interfaced systems"}
          </li>
        </ul>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">CPU</h3>
            <p className="text-sm text-gray-600 mt-2">
              {isAr
                ? "المعالج الرئيسي للوحة."
                : "The main processor of the panel."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">
              {isAr ? "مزود الطاقة" : "Power Supply"}
            </h3>
            <p className="text-sm text-gray-600 mt-2">
              {isAr
                ? "يوفر الطاقة لجميع أجزاء النظام."
                : "Provides power to the entire system."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">
              {isAr ? "البطاريات" : "Batteries"}
            </h3>
            <p className="text-sm text-gray-600 mt-2">
              {isAr
                ? "مصدر الطاقة الاحتياطي."
                : "Backup power source."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">
              {isAr ? "شاشة العرض" : "Display"}
            </h3>
            <p className="text-sm text-gray-600 mt-2">
              {isAr
                ? "عرض الإنذارات والأعطال والحالات."
                : "Displays alarms, troubles, and events."}
            </p>
          </div>

        </div>
      </section>

      {/* Indicators */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مؤشرات اللوحة" : "Panel Indicators"}
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">LED</th>
                <th className="border p-2">
                  {isAr ? "الوظيفة" : "Function"}
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="border p-2">Power</td>
                <td className="border p-2">
                  {isAr ? "تشغيل طبيعي" : "Normal operation"}
                </td>
              </tr>

              <tr>
                <td className="border p-2">Alarm</td>
                <td className="border p-2">
                  {isAr ? "وجود إنذار حريق" : "Fire alarm condition"}
                </td>
              </tr>

              <tr>
                <td className="border p-2">Trouble</td>
                <td className="border p-2">
                  {isAr ? "وجود عطل" : "System trouble"}
                </td>
              </tr>

              <tr>
                <td className="border p-2">Supervisory</td>
                <td className="border p-2">
                  {isAr ? "حالة إشرافية" : "Supervisory condition"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Alarm Sequence */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "تسلسل الإنذار" : "Alarm Sequence"}
        </h2>

        <div className="border rounded-lg p-6 bg-gray-50">
          <p>
            Detector → FACP → Notification Devices → Evacuation
          </p>
        </div>
      </section>

      {/* Summary */}
      <section className="bg-blue-50 border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-3">
          {isAr ? "ملخص" : "Summary"}
        </h2>

        <p>
          {isAr
            ? "لوحة التحكم هي العنصر المركزي الذي يدير جميع عمليات المراقبة والإنذار والتحكم داخل نظام إنذار الحريق."
            : "The FACP is the central unit responsible for monitoring, processing, and controlling all fire alarm system operations."}
        </p>
      </section>

    </div>
  );
}