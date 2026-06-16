'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function FireAlarmIntroduction() {
  const context = useLanguage();
  const lang = context?.lang ?? "en";
  const isAr = lang === "ar";

  return (
    <div className="max-w-3xl space-y-8">

      {/* Title */}
      <h1 className="text-3xl font-bold">
        {isAr
          ? "مقدمة في نظام إنذار الحريق"
          : "Fire Alarm System - Introduction"}
      </h1>

      {/* What is */}
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">
          {isAr ? "ما هو نظام إنذار الحريق؟" : "What is a Fire Alarm System?"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "نظام إنذار الحريق هو نظام إلكتروني يُستخدم لاكتشاف الحريق في مراحله المبكرة وتنبيه الأشخاص داخل المبنى."
            : "A fire alarm system is an electronic system designed to detect fire at an early stage and alert occupants through audible and visual signals."}
        </p>
      </section>

      {/* Purpose */}
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">
          {isAr ? "أهداف النظام" : "Purpose of Fire Alarm System"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "الهدف الأساسي هو حماية الأرواح وتقليل الخسائر المادية من خلال الإنذار المبكر."
            : "The main purpose is to protect lives and reduce property damage through early warning."}
        </p>

        <ul className="list-disc pl-5 text-gray-700 space-y-1">
          {isAr ? (
            <>
              <li>الكشف المبكر عن الحريق</li>
              <li>تنبيه شاغلي المبنى</li>
              <li>دعم الإخلاء</li>
              <li>تشغيل أنظمة السلامة</li>
            </>
          ) : (
            <>
              <li>Early fire detection</li>
              <li>Occupant notification</li>
              <li>Emergency evacuation support</li>
              <li>Activation of safety systems</li>
            </>
          )}
        </ul>
      </section>

      {/* How it works */}
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">
          {isAr ? "كيف يعمل النظام؟" : "How Does It Work?"}
        </h2>

        <div className="bg-gray-100 p-4 rounded font-mono text-sm">
          Fire → Detector → Control Panel → Alarm Devices → Evacuation
        </div>

        <p className="text-gray-700">
          {isAr
            ? "عند اكتشاف الحريق يقوم الكاشف بإرسال إشارة إلى لوحة التحكم لتفعيل أجهزة الإنذار."
            : "When fire is detected, the detector sends a signal to the control panel which activates alarm devices."}
        </p>
      </section>

      {/* Components */}
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <ul className="text-gray-700 space-y-1">
          <li>• Fire Alarm Control Panel (FACP)</li>
          <li>• Smoke Detectors</li>
          <li>• Heat Detectors</li>
          <li>• Manual Call Points</li>
          <li>• Sounders & Strobes</li>
          <li>• Power Supply & Batteries</li>
        </ul>
      </section>

      {/* Summary */}
      <section className="bg-blue-50 border p-4 rounded space-y-2">
        <h2 className="text-xl font-semibold">
          {isAr ? "ملخص" : "Summary"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "نظام إنذار الحريق هو خط الدفاع الأول في أي مبنى ويهدف إلى الإنذار المبكر والإخلاء الآمن."
            : "A fire alarm system is the first line of defense in any building, providing early warning and safe evacuation."}
        </p>
      </section>

    </div>
  );
}