'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function FirePreventionPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "الوقاية من الحريق" : "Fire Prevention"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "الوقاية من الحريق هي مجموعة من الإجراءات والتدابير التي تهدف إلى منع نشوب الحرائق أو الحد من انتشارها وتقليل آثارها على الأرواح والممتلكات. وتُعد الوقاية دائمًا أفضل من مكافحة الحريق بعد وقوعه."
            : "Fire prevention involves measures and practices designed to prevent fires from starting, reduce their spread, and minimize their impact on people and property. Prevention is always more effective than dealing with a fire after it occurs."}
        </p>
      </div>

      {/* Importance */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أهمية الوقاية من الحريق" : "Importance of Fire Prevention"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "حماية الأرواح من الإصابات والوفيات."
              : "Protect lives from injuries and fatalities."}
          </li>
          <li>
            {isAr
              ? "تقليل الخسائر المادية."
              : "Reduce property damage and financial losses."}
          </li>
          <li>
            {isAr
              ? "الحفاظ على استمرارية الأعمال."
              : "Maintain business continuity."}
          </li>
          <li>
            {isAr
              ? "الحد من التأثيرات البيئية الناتجة عن الحرائق."
              : "Reduce environmental impacts caused by fires."}
          </li>
        </ul>
      </section>

      {/* Common Causes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الأسباب الشائعة للحرائق" : "Common Causes of Fires"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الأعطال الكهربائية" : "Electrical Faults"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "الأحمال الزائدة والتوصيلات غير الآمنة والأسلاك التالفة."
                : "Overloaded circuits, damaged wiring, and unsafe electrical connections."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "التدخين" : "Smoking"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "التخلص غير الآمن من أعقاب السجائر."
                : "Improper disposal of cigarette butts."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "المواد القابلة للاشتعال" : "Flammable Materials"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "سوء تخزين الوقود والمواد الكيميائية."
                : "Improper storage of fuels and chemicals."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الإهمال" : "Negligence"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "ترك مصادر الحرارة دون مراقبة."
                : "Leaving heat sources unattended."}
            </p>
          </div>

        </div>
      </section>

      {/* Prevention Tips */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "نصائح الوقاية من الحريق" : "Fire Prevention Tips"}
        </h2>

        <ul className="list-disc ps-6 space-y-3 text-gray-700">
          <li>
            {isAr
              ? "فحص التمديدات والأجهزة الكهربائية بشكل دوري."
              : "Inspect electrical installations and equipment regularly."}
          </li>

          <li>
            {isAr
              ? "عدم تحميل المقابس الكهربائية بأجهزة أكثر من طاقتها."
              : "Avoid overloading electrical outlets."}
          </li>

          <li>
            {isAr
              ? "إبعاد المواد القابلة للاشتعال عن مصادر الحرارة."
              : "Keep flammable materials away from heat sources."}
          </li>

          <li>
            {isAr
              ? "إطفاء الأجهزة الكهربائية غير المستخدمة."
              : "Turn off electrical equipment when not in use."}
          </li>

          <li>
            {isAr
              ? "التأكد من وجود طفايات حريق صالحة للاستخدام."
              : "Ensure fire extinguishers are available and maintained."}
          </li>

          <li>
            {isAr
              ? "تركيب وصيانة كواشف الدخان."
              : "Install and maintain smoke detectors."}
          </li>

          <li>
            {isAr
              ? "الحفاظ على مخارج الطوارئ خالية من العوائق."
              : "Keep emergency exits clear at all times."}
          </li>
        </ul>
      </section>

      {/* Home Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الوقاية من الحريق في المنزل" : "Home Fire Prevention"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "عدم ترك الطهي دون مراقبة."
              : "Never leave cooking unattended."}
          </li>

          <li>
            {isAr
              ? "إبعاد الأطفال عن مصادر اللهب والحرارة."
              : "Keep children away from heat and flame sources."}
          </li>

          <li>
            {isAr
              ? "فحص أسطوانات الغاز والتوصيلات بانتظام."
              : "Inspect gas cylinders and connections regularly."}
          </li>

          <li>
            {isAr
              ? "توفير كاشف دخان في الممرات وغرف النوم."
              : "Install smoke detectors near bedrooms and hallways."}
          </li>
        </ul>
      </section>

      {/* Workplace Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الوقاية من الحريق في أماكن العمل" : "Workplace Fire Prevention"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "الالتزام بإجراءات السلامة المعتمدة."
              : "Follow approved safety procedures."}
          </li>

          <li>
            {isAr
              ? "تدريب الموظفين على الاستجابة للطوارئ."
              : "Train employees on emergency response procedures."}
          </li>

          <li>
            {isAr
              ? "إجراء عمليات تفتيش دورية."
              : "Conduct routine safety inspections."}
          </li>

          <li>
            {isAr
              ? "الحفاظ على جاهزية أنظمة الإنذار والإطفاء."
              : "Maintain fire alarm and suppression systems."}
          </li>
        </ul>
      </section>

      {/* Fire Triangle */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مثلث الحريق" : "Fire Triangle"}
        </h2>

        <p className="text-gray-700 leading-relaxed mb-4">
          {isAr
            ? "يتكون الحريق من ثلاثة عناصر أساسية، وإزالة أي عنصر منها يؤدي إلى إخماد الحريق."
            : "Fire requires three essential elements. Removing any one of them will extinguish the fire."}
        </p>

        <div className="grid md:grid-cols-3 gap-4">

          <div className="border rounded-lg p-4 text-center">
            <h3 className="font-semibold text-lg">
              {isAr ? "الوقود" : "Fuel"}
            </h3>
          </div>

          <div className="border rounded-lg p-4 text-center">
            <h3 className="font-semibold text-lg">
              {isAr ? "الحرارة" : "Heat"}
            </h3>
          </div>

          <div className="border rounded-lg p-4 text-center">
            <h3 className="font-semibold text-lg">
              {isAr ? "الأكسجين" : "Oxygen"}
            </h3>
          </div>

        </div>
      </section>

      {/* Conclusion */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الخلاصة" : "Summary"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "تبدأ السلامة من الوعي بالمخاطر واتخاذ الإجراءات الوقائية المناسبة. إن تطبيق قواعد الوقاية من الحريق بشكل صحيح يقلل بشكل كبير من احتمالية وقوع الحرائق ويحافظ على سلامة الأفراد والممتلكات."
            : "Safety begins with awareness and preventive action. Proper fire prevention practices significantly reduce the likelihood of fires and help protect people and property."}
        </p>
      </section>

    </div>
  );
}