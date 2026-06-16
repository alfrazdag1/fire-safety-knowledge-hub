'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function AddressablePage() {
  const  context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold mb-2">
          {isAr
            ? "أنظمة الإنذار العنوانية"
            : "Addressable Fire Alarm Panels"}
        </h1>

        <p className="text-gray-600">
          {isAr
            ? "شرح شامل لأنظمة إنذار الحريق العنوانية وآلية عملها."
            : "A comprehensive guide to addressable fire alarm systems."}
        </p>
      </div>

      {/* Overview */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "نظرة عامة" : "Overview"}
        </h2>

        <p className="text-gray-700 leading-7">
          {isAr
            ? "النظام العنواني هو نظام ذكي يمنح كل جهاز عنواناً فريداً، مما يسمح للوحة التحكم بتحديد الجهاز الذي أرسل الإنذار أو العطل بدقة."
            : "An addressable fire alarm system assigns a unique address to every device, allowing the control panel to identify the exact device that initiated an alarm or trouble condition."}
        </p>
      </section>

      {/* How It Works */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "طريقة العمل" : "How It Works"}
        </h2>

        <div className="bg-gray-50 border rounded-lg p-6 text-center font-medium">
          Smoke Detector #023
          <br />
          ↓
          <br />
          SLC Loop
          <br />
          ↓
          <br />
          Addressable Panel
          <br />
          ↓
          <br />
          Sounders / Strobes / Control Outputs
        </div>

        <p className="mt-4 text-gray-700">
          {isAr
            ? "تقوم اللوحة بمراقبة جميع الأجهزة بشكل مستمر وتتواصل معها رقمياً عبر حلقة الاتصال."
            : "The panel continuously communicates with all devices through the signaling line circuit (SLC)." }
        </p>
      </section>

      {/* Address Concept */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مفهوم العنوان" : "Address Concept"}
        </h2>

        <div className="border rounded-lg p-4 bg-gray-50">
          <p>Address 001 → Smoke Detector</p>
          <p>Address 002 → Heat Detector</p>
          <p>Address 003 → Manual Call Point</p>
          <p>Address 004 → Monitor Module</p>
        </div>

        <p className="mt-3 text-gray-700">
          {isAr
            ? "كل جهاز يمتلك عنواناً فريداً لا يتكرر داخل الحلقة."
            : "Each device has a unique address within the loop."}
        </p>
      </section>

      {/* Main Components */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المكونات الرئيسية" : "Main Components"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">Control Panel</h3>
            <p className="text-sm text-gray-600 mt-2">
              {isAr
                ? "إدارة النظام بالكامل."
                : "Manages the entire system."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">SLC Loop</h3>
            <p className="text-sm text-gray-600 mt-2">
              {isAr
                ? "حلقة الاتصال الرقمية."
                : "Digital communication loop."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">Detectors</h3>
            <p className="text-sm text-gray-600 mt-2">
              {isAr
                ? "أجهزة الكشف العنوانية."
                : "Addressable detection devices."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">Modules</h3>
            <p className="text-sm text-gray-600 mt-2">
              {isAr
                ? "وحدات الإدخال والإخراج."
                : "Input and output modules."}
            </p>
          </div>

        </div>
      </section>

      {/* Loop Structure */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "حلقة الاتصال (Loop)" : "Loop Structure"}
        </h2>

        <p className="text-gray-700">
          {isAr
            ? "يمكن أن تحتوي الحلقة الواحدة على عدد كبير من الأجهزة حسب الشركة المصنعة."
            : "A single loop can support a large number of devices depending on the manufacturer."}
        </p>

        <div className="border rounded-lg p-4 bg-gray-50 mt-3">
          Panel → Detector → MCP → Module → Detector → Panel
        </div>
      </section>

      {/* Advantages */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المميزات" : "Advantages"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            {isAr
              ? "تحديد الجهاز بدقة"
              : "Exact device identification"}
          </li>

          <li>
            {isAr
              ? "سهولة الصيانة"
              : "Easier maintenance"}
          </li>

          <li>
            {isAr
              ? "تقليل كمية الكابلات"
              : "Reduced cabling requirements"}
          </li>

          <li>
            {isAr
              ? "تشخيص الأعطال بسهولة"
              : "Advanced diagnostics"}
          </li>

          <li>
            {isAr
              ? "قابلية التوسع"
              : "Excellent scalability"}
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
              ? "تكلفة أعلى"
              : "Higher cost"}
          </li>

          <li>
            {isAr
              ? "يتطلب برمجة وإعداداً"
              : "Requires programming and configuration"}
          </li>

          <li>
            {isAr
              ? "الحاجة إلى فنيين مؤهلين"
              : "Requires trained technicians"}
          </li>
        </ul>
      </section>

      {/* Applications */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الاستخدامات الشائعة" : "Typical Applications"}
        </h2>

        <ul className="list-disc pl-6 space-y-2">
          <li>{isAr ? "المستشفيات" : "Hospitals"}</li>
          <li>{isAr ? "الأبراج" : "High-Rise Buildings"}</li>
          <li>{isAr ? "المطارات" : "Airports"}</li>
          <li>{isAr ? "الفنادق" : "Hotels"}</li>
          <li>{isAr ? "المصانع" : "Industrial Facilities"}</li>
          <li>{isAr ? "الجامعات" : "Universities"}</li>
        </ul>
      </section>

      {/* Comparison */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مقارنة مع النظام التقليدي" : "Comparison with Conventional Systems"}
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">
                  {isAr ? "الميزة" : "Feature"}
                </th>
                <th className="border p-2">
                  {isAr ? "عنواني" : "Addressable"}
                </th>
                <th className="border p-2">
                  {isAr ? "تقليدي" : "Conventional"}
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="border p-2">
                  {isAr ? "تحديد الجهاز" : "Device Identification"}
                </td>
                <td className="border p-2">✔ Exact</td>
                <td className="border p-2">✖ Zone Only</td>
              </tr>

              <tr>
                <td className="border p-2">
                  {isAr ? "التكلفة" : "Cost"}
                </td>
                <td className="border p-2">
                  {isAr ? "أعلى" : "Higher"}
                </td>
                <td className="border p-2">
                  {isAr ? "أقل" : "Lower"}
                </td>
              </tr>

              <tr>
                <td className="border p-2">
                  {isAr ? "الصيانة" : "Maintenance"}
                </td>
                <td className="border p-2">
                  {isAr ? "أسهل" : "Easier"}
                </td>
                <td className="border p-2">
                  {isAr ? "أصعب" : "More Difficult"}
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
            ? "تعد الأنظمة العنوانية الخيار المفضل للمشاريع الحديثة لأنها توفر تحديداً دقيقاً للأجهزة وسهولة في الصيانة والتشغيل والتوسع."
            : "Addressable systems are the preferred choice for modern projects because they provide exact device identification, easier maintenance, and excellent scalability."}
        </p>
      </section>

    </div>
  );
}