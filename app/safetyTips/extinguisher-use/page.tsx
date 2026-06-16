'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function ExtinguisherUsePage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "استخدام طفايات الحريق" : "Using Fire Extinguishers"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعتبر طفايات الحريق من أهم وسائل مكافحة الحرائق في مراحلها الأولى. ويساعد الاستخدام الصحيح للطفاية على السيطرة على الحريق قبل انتشاره وتقليل الخسائر البشرية والمادية."
            : "Fire extinguishers are among the most important first-response firefighting tools. Proper use can help control a fire in its early stages and reduce injuries and property damage."}
        </p>
      </div>

      {/* Before Use */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "قبل استخدام الطفاية" : "Before Using an Extinguisher"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تأكد من أن الحريق ما زال في مراحله الأولى."
              : "Ensure the fire is still small and manageable."}
          </li>

          <li>
            {isAr
              ? "تأكد من وجود طريق آمن للخروج خلفك."
              : "Keep a clear escape route behind you."}
          </li>

          <li>
            {isAr
              ? "تأكد من أن نوع الطفاية مناسب للحريق."
              : "Verify that the extinguisher type matches the fire class."}
          </li>

          <li>
            {isAr
              ? "اتصل بخدمات الطوارئ إذا لزم الأمر."
              : "Notify emergency services if necessary."}
          </li>
        </ul>
      </section>

      {/* PASS Method */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "طريقة PASS لاستخدام الطفاية" : "PASS Method"}
        </h2>

        <p className="text-gray-700 mb-4">
          {isAr
            ? "تُستخدم قاعدة PASS عالميًا لتسهيل تذكر خطوات تشغيل طفاية الحريق."
            : "The PASS method is a simple and internationally recognized way to remember how to operate a fire extinguisher."}
        </p>

        <div className="space-y-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              P – Pull
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "اسحب مسمار الأمان."
                : "Pull the safety pin."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              A – Aim
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "وجّه الفوهة نحو قاعدة الحريق."
                : "Aim the nozzle at the base of the fire."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              S – Squeeze
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "اضغط على المقبض لإطلاق مادة الإطفاء."
                : "Squeeze the handle to discharge the extinguishing agent."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              S – Sweep
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "حرّك الفوهة من اليمين إلى اليسار حتى يتم إخماد الحريق."
                : "Sweep the nozzle from side to side until the fire is extinguished."}
            </p>
          </div>

        </div>
      </section>

      {/* Fire Classes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "اختيار الطفاية المناسبة" : "Selecting the Correct Extinguisher"}
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-3 text-left">
                  {isAr ? "فئة الحريق" : "Fire Class"}
                </th>
                <th className="border p-3 text-left">
                  {isAr ? "نوع الحريق" : "Type of Fire"}
                </th>
                <th className="border p-3 text-left">
                  {isAr ? "الطفاية المناسبة" : "Recommended Extinguisher"}
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="border p-3">A</td>
                <td className="border p-3">
                  {isAr ? "خشب، ورق، أقمشة" : "Wood, paper, textiles"}
                </td>
                <td className="border p-3">
                  {isAr ? "ماء أو رغوة أو بودرة ABC" : "Water, Foam, or ABC Powder"}
                </td>
              </tr>

              <tr>
                <td className="border p-3">B</td>
                <td className="border p-3">
                  {isAr ? "سوائل قابلة للاشتعال" : "Flammable liquids"}
                </td>
                <td className="border p-3">
                  {isAr ? "رغوة أو CO₂ أو بودرة" : "Foam, CO₂, or Dry Powder"}
                </td>
              </tr>

              <tr>
                <td className="border p-3">C</td>
                <td className="border p-3">
                  {isAr ? "معدات كهربائية" : "Electrical equipment"}
                </td>
                <td className="border p-3">
                  {isAr ? "CO₂ أو بودرة جافة" : "CO₂ or Dry Powder"}
                </td>
              </tr>

              <tr>
                <td className="border p-3">K</td>
                <td className="border p-3">
                  {isAr ? "زيوت ودهون الطهي" : "Cooking oils and fats"}
                </td>
                <td className="border p-3">
                  {isAr ? "طفاية كيميائية رطبة" : "Wet Chemical"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Safety Precautions */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "احتياطات السلامة" : "Safety Precautions"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "لا تحاول مكافحة حريق كبير أو سريع الانتشار."
              : "Do not attempt to fight a large or rapidly spreading fire."}
          </li>

          <li>
            {isAr
              ? "حافظ دائمًا على وجود مخرج خلفك."
              : "Always keep an escape route behind you."}
          </li>

          <li>
            {isAr
              ? "إذا لم ينطفئ الحريق بسرعة، قم بالإخلاء فورًا."
              : "Evacuate immediately if the fire cannot be controlled quickly."}
          </li>

          <li>
            {isAr
              ? "لا تستخدم طفاية غير مناسبة لنوع الحريق."
              : "Never use the wrong extinguisher type for a fire."}
          </li>
        </ul>
      </section>

      {/* Inspection */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "فحص الطفايات" : "Extinguisher Inspection"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "التأكد من وجود الطفاية في مكانها المخصص."
              : "Verify the extinguisher is in its designated location."}
          </li>

          <li>
            {isAr
              ? "فحص مؤشر الضغط."
              : "Check the pressure gauge."}
          </li>

          <li>
            {isAr
              ? "التأكد من سلامة الخرطوم ومسمار الأمان."
              : "Inspect the hose and safety pin."}
          </li>

          <li>
            {isAr
              ? "التأكد من عدم وجود تلف أو تآكل."
              : "Look for damage or corrosion."}
          </li>
        </ul>
      </section>

      {/* Common Mistakes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3 text-amber-700">
          {isAr ? "أخطاء شائعة" : "Common Mistakes"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "توجيه مادة الإطفاء إلى اللهب بدلاً من قاعدة الحريق."
              : "Aiming at the flames instead of the base of the fire."}
          </li>

          <li>
            {isAr
              ? "الوقوف قريبًا جدًا من الحريق."
              : "Standing too close to the fire."}
          </li>

          <li>
            {isAr
              ? "التردد في الإخلاء عند فشل الإطفاء."
              : "Delaying evacuation when the fire is not controlled."}
          </li>

          <li>
            {isAr
              ? "عدم معرفة نوع الطفاية قبل الاستخدام."
              : "Not knowing the extinguisher type before use."}
          </li>
        </ul>
      </section>

      {/* Summary */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الخلاصة" : "Summary"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "يمكن لطفاية الحريق أن تمنع تحول حادث صغير إلى كارثة كبيرة إذا استُخدمت بطريقة صحيحة. ويُعد التدريب المسبق ومعرفة أنواع الطفايات وخطوات PASS من أهم عناصر السلامة."
            : "A fire extinguisher can prevent a small incident from becoming a major emergency when used correctly. Training, understanding extinguisher types, and following the PASS method are essential safety practices."}
        </p>
      </section>

    </div>
  );
}