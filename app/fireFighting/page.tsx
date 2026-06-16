'use client';

import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function FireFightingPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  const systems = [
    {
      titleAr: "أنظمة الرش الآلي",
      titleEn: "Sprinkler Systems",
      descriptionAr: "أنظمة الإطفاء التلقائية المستخدمة للسيطرة على الحرائق في مراحلها الأولى.",
      descriptionEn: "Automatic fire suppression systems designed to control fires in their early stages.",
      href: "/fireFighting/sprinklers",
    },
    {
      titleAr: "شبكات المواسير العمودية",
      titleEn: "Standpipe Systems",
      descriptionAr: "أنظمة تزويد المياه لرجال الإطفاء داخل المباني.",
      descriptionEn: "Water distribution systems for firefighting operations inside buildings.",
      href: "/fireFighting/standpipe",
    },
    {
      titleAr: "خراطيم الحريق",
      titleEn: "Hose Reels",
      descriptionAr: "وسيلة مكافحة أولية للحرائق الصغيرة والمتوسطة.",
      descriptionEn: "First-aid firefighting equipment for small and medium fires.",
      href: "/fireFighting/hose-reels",
    },
    {
      titleAr: "مضخات الحريق",
      titleEn: "Fire Pumps",
      descriptionAr: "المصدر الرئيسي لضغط وتدفق المياه في أنظمة الإطفاء.",
      descriptionEn: "The primary source of pressure and water flow for firefighting systems.",
      href: "/fireFighting/fire-pumps",
    },
    {
      titleAr: "خزانات المياه",
      titleEn: "Water Tanks",
      descriptionAr: "مصدر تخزين المياه المخصص لأنظمة مكافحة الحريق.",
      descriptionEn: "Dedicated water storage for firefighting systems.",
      href: "/fireFighting/water-tanks",
    },
    {
      titleAr: "الصمامات",
      titleEn: "Valves",
      descriptionAr: "مكونات التحكم والعزل والمراقبة داخل شبكات الإطفاء.",
      descriptionEn: "Control, isolation, and monitoring devices used in firefighting networks.",
      href: "/fireFighting/valves",
    },
    {
      titleAr: "وصلة الدفاع المدني",
      titleEn: "Fire Department Connection",
      descriptionAr: "نقطة تغذية خارجية تسمح لفرق الإطفاء بدعم الشبكة بالمياه.",
      descriptionEn: "An external connection that allows firefighters to supplement the water supply.",
      href: "/fireFighting/fire-department-connection",
    },
    {
      titleAr: "طفايات الحريق",
      titleEn: "Fire Extinguishers",
      descriptionAr: "معدات مكافحة الحرائق المحمولة المستخدمة للاستجابة الأولية.",
      descriptionEn: "Portable firefighting equipment used for initial fire response.",
      href: "/fireFighting/extinguishers",
    },
  ];

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className="max-w-6xl mx-auto space-y-10"
    >
      {/* Hero Section */}
      <section className="text-center py-10">
        <h1 className="text-5xl font-bold text-red-700 mb-4">
          {isAr ? "أنظمة مكافحة الحريق" : "Fire Fighting Systems"}
        </h1>

        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          {isAr
            ? "تعرف على مكونات وأنظمة مكافحة الحريق المستخدمة لحماية الأرواح والممتلكات، بدايةً من أنظمة الرش الآلي وحتى المضخات والخزانات وطفايات الحريق."
            : "Learn about the components and fire protection systems used to safeguard lives and property, from sprinkler systems to pumps, tanks, and portable fire extinguishers."}
        </p>
      </section>

      {/* Overview */}
      <section className="bg-white border rounded-xl p-6">
        <h2 className="text-2xl font-semibold mb-4">
          {isAr ? "نظرة عامة" : "Overview"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "تتكون أنظمة مكافحة الحريق من مجموعة من المعدات والأنظمة المصممة للكشف عن الحريق والسيطرة عليه أو إخماده. ويعتمد نجاح النظام على التصميم الصحيح والتركيب الجيد والصيانة الدورية وفق المعايير المعتمدة."
            : "Firefighting systems consist of equipment and networks designed to control, suppress, or extinguish fires. Their effectiveness depends on proper design, installation, testing, and maintenance according to applicable standards."}
        </p>
      </section>

      {/* Systems Grid */}
      <section>
        <h2 className="text-3xl font-bold mb-6">
          {isAr ? "مكونات النظام" : "System Components"}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {systems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-white border rounded-xl p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-red-700 mb-3">
                {isAr ? item.titleAr : item.titleEn}
              </h3>

              <p className="text-gray-600">
                {isAr
                  ? item.descriptionAr
                  : item.descriptionEn}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Objectives */}
      <section className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h2 className="text-2xl font-semibold text-red-700 mb-4">
          {isAr ? "أهداف أنظمة مكافحة الحريق" : "Objectives of Fire Fighting Systems"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "حماية الأرواح وتقليل المخاطر على شاغلي المبنى."
              : "Protect lives and reduce risks to occupants."}
          </li>

          <li>
            {isAr
              ? "الحد من انتشار الحريق."
              : "Limit the spread of fire."}
          </li>

          <li>
            {isAr
              ? "تقليل الأضرار المادية والخسائر التشغيلية."
              : "Minimize property damage and operational losses."}
          </li>

          <li>
            {isAr
              ? "دعم عمليات فرق الدفاع المدني."
              : "Support fire department operations."}
          </li>

          <li>
            {isAr
              ? "تحقيق متطلبات الأكواد والمعايير المعتمدة."
              : "Meet applicable fire codes and standards."}
          </li>
        </ul>
      </section>

      {/* Standards */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">
          {isAr ? "المعايير المرجعية" : "Reference Standards"}
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">NFPA 13</h3>
            <p className="text-gray-600">
              {isAr
                ? "أنظمة الرش الآلي."
                : "Sprinkler Systems."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">NFPA 14</h3>
            <p className="text-gray-600">
              {isAr
                ? "أنظمة المواسير العمودية."
                : "Standpipe Systems."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">NFPA 20</h3>
            <p className="text-gray-600">
              {isAr
                ? "مضخات الحريق."
                : "Fire Pumps."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">NFPA 22</h3>
            <p className="text-gray-600">
              {isAr
                ? "خزانات المياه."
                : "Water Tanks."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">NFPA 24</h3>
            <p className="text-gray-600">
              {isAr
                ? "شبكات المياه الخارجية."
                : "Private Fire Service Mains."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">NFPA 10</h3>
            <p className="text-gray-600">
              {isAr
                ? "طفايات الحريق المحمولة."
                : "Portable Fire Extinguishers."}
            </p>
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="bg-gray-50 border rounded-xl p-6">
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الخلاصة" : "Summary"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "تشكل أنظمة مكافحة الحريق خط الدفاع الأساسي ضد الحرائق، ويجب أن يتم تصميمها وتنفيذها وصيانتها وفق المعايير الهندسية المعتمدة لضمان أعلى مستويات الحماية والسلامة."
            : "Firefighting systems form a critical line of defense against fire incidents. Proper design, installation, testing, and maintenance are essential to ensure reliable protection and life safety."}
        </p>
      </section>

    </div>
  );
}