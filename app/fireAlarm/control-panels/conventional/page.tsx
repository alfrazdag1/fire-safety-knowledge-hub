'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function ConventionalPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          {isAr
            ? "أنظمة الإنذار التقليدية"
            : "Conventional Fire Alarm Panels"}
        </h1>

        <p className="text-gray-600">
          {isAr
            ? "مقدمة شاملة عن لوحات وأنظمة إنذار الحريق التقليدية."
            : "A comprehensive introduction to conventional fire alarm systems."}
        </p>
      </div>

      {/* Overview */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "نظرة عامة" : "Overview"}
        </h2>

        <p className="text-gray-700 leading-7">
          {isAr
            ? "يعد النظام التقليدي من أقدم أنواع أنظمة إنذار الحريق. يتم تقسيم المبنى إلى مناطق (Zones)، وعند حدوث إنذار تستطيع اللوحة تحديد المنطقة فقط دون معرفة الجهاز الذي أرسل الإنذار."
            : "A conventional fire alarm system is one of the oldest fire detection technologies. The building is divided into zones, and when an alarm occurs, the panel identifies the zone but not the exact device."}
        </p>
      </section>

      {/* How It Works */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "طريقة العمل" : "How It Works"}
        </h2>

        <div className="bg-gray-50 border rounded-lg p-6 text-center font-medium">
          Detector / MCP
          <br />
          ↓
          <br />
          Zone Circuit
          <br />
          ↓
          <br />
          Conventional Panel
          <br />
          ↓
          <br />
          Sounders & Strobes
        </div>

        <p className="mt-4 text-gray-700">
          {isAr
            ? "تتصل جميع الأجهزة داخل المنطقة الواحدة على نفس الدائرة. عند حدوث إنذار تعرف اللوحة المنطقة فقط."
            : "All devices in the same zone share the same circuit. When an alarm occurs, the panel can only identify the zone."}
        </p>
      </section>

      {/* Zones */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المناطق (Zones)" : "Zones"}
        </h2>

        <p className="text-gray-700 mb-4">
          {isAr
            ? "يتم تقسيم المبنى إلى عدة مناطق لتسهيل تحديد موقع الحريق."
            : "Buildings are divided into multiple zones to simplify locating a fire event."}
        </p>

        <div className="border rounded-lg p-4 bg-gray-50">
          <ul className="space-y-2">
            <li>Zone 1 → Ground Floor</li>
            <li>Zone 2 → First Floor</li>
            <li>Zone 3 → Warehouse</li>
            <li>Zone 4 → Offices</li>
          </ul>
        </div>
      </section>

      {/* Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">
              {isAr ? "لوحة التحكم" : "Control Panel"}
            </h3>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">
              {isAr ? "كواشف الدخان" : "Smoke Detectors"}
            </h3>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">
              {isAr ? "كواشف الحرارة" : "Heat Detectors"}
            </h3>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">
              {isAr ? "نقاط النداء اليدوي" : "Manual Call Points"}
            </h3>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">
              {isAr ? "أجهزة الإنذار" : "Notification Appliances"}
            </h3>
          </div>

        </div>
      </section>

      {/* Advantages */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المميزات" : "Advantages"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            {isAr ? "تكلفة منخفضة" : "Lower cost"}
          </li>
          <li>
            {isAr ? "سهولة التركيب" : "Easy installation"}
          </li>
          <li>
            {isAr ? "سهولة التشغيل" : "Simple operation"}
          </li>
          <li>
            {isAr ? "مناسب للمباني الصغيرة" : "Suitable for small buildings"}
          </li>
        </ul>
      </section>

      {/* Disadvantages */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "العيوب" : "Disadvantages"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            {isAr
              ? "عدم تحديد الجهاز الذي أرسل الإنذار"
              : "Cannot identify the exact device"}
          </li>

          <li>
            {isAr
              ? "زيادة كمية الكابلات"
              : "Requires more cabling"}
          </li>

          <li>
            {isAr
              ? "صعوبة التوسع في المشاريع الكبيرة"
              : "Less suitable for large projects"}
          </li>
        </ul>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الاستخدامات الشائعة" : "Typical Applications"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>{isAr ? "الفلل السكنية" : "Residential Villas"}</li>
          <li>{isAr ? "المكاتب الصغيرة" : "Small Offices"}</li>
          <li>{isAr ? "المحلات التجارية" : "Retail Shops"}</li>
          <li>{isAr ? "المستودعات الصغيرة" : "Small Warehouses"}</li>
        </ul>
      </section>

      {/* Comparison */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مقارنة سريعة" : "Quick Comparison"}
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">
                  {isAr ? "الميزة" : "Feature"}
                </th>
                <th className="border p-2">
                  {isAr ? "النظام التقليدي" : "Conventional"}
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="border p-2">
                  {isAr ? "تحديد موقع الحريق" : "Location Identification"}
                </td>
                <td className="border p-2">
                  {isAr ? "المنطقة فقط" : "Zone Only"}
                </td>
              </tr>

              <tr>
                <td className="border p-2">
                  {isAr ? "التكلفة" : "Cost"}
                </td>
                <td className="border p-2">
                  {isAr ? "منخفضة" : "Lower"}
                </td>
              </tr>

              <tr>
                <td className="border p-2">
                  {isAr ? "التوسع" : "Scalability"}
                </td>
                <td className="border p-2">
                  {isAr ? "محدود" : "Limited"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Summary */}
      <section className="bg-blue-50 border rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-3">
          {isAr ? "ملخص" : "Summary"}
        </h2>

        <p>
          {isAr
            ? "يعتبر النظام التقليدي خياراً اقتصادياً وفعالاً للمباني الصغيرة والمتوسطة، لكنه لا يوفر تحديداً دقيقاً لمصدر الإنذار كما هو الحال في الأنظمة العنوانية."
            : "Conventional systems are cost-effective and reliable for small to medium buildings, but they do not provide exact device identification like addressable systems."}
        </p>
      </section>

    </div>
  );
}