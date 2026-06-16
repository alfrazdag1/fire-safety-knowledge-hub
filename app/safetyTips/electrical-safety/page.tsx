'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function ElectricalSafetyPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "السلامة الكهربائية" : "Electrical Safety"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعد الكهرباء جزءًا أساسيًا من حياتنا اليومية، إلا أن سوء استخدامها أو إهمال إجراءات السلامة قد يؤدي إلى صدمات كهربائية أو حرائق أو إصابات خطيرة. لذلك فإن الالتزام بمبادئ السلامة الكهربائية ضروري في المنازل وأماكن العمل والمنشآت الصناعية."
            : "Electricity is an essential part of modern life. However, improper use or neglect of safety practices can lead to electric shock, fires, and serious injuries. Following electrical safety principles is essential in homes, workplaces, and industrial facilities."}
        </p>
      </div>

      {/* Common Hazards */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المخاطر الكهربائية الشائعة" : "Common Electrical Hazards"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الصعق الكهربائي" : "Electric Shock"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يحدث عند ملامسة أجزاء موصلة للكهرباء بشكل مباشر أو غير مباشر."
                : "Occurs when a person comes into contact with energized electrical parts."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الحرائق الكهربائية" : "Electrical Fires"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "قد تنتج عن الأحمال الزائدة أو التوصيلات التالفة أو الأعطال الكهربائية."
                : "Can result from overloaded circuits, faulty wiring, or electrical failures."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "القوس الكهربائي" : "Arc Flash"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "انفجار حراري شديد قد يسبب حروقًا وإصابات خطيرة."
                : "A dangerous electrical explosion that can cause severe burns and injuries."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الأجهزة التالفة" : "Damaged Equipment"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "الأجهزة أو الأسلاك المتضررة تزيد من احتمالية وقوع الحوادث."
                : "Damaged equipment and cables increase the risk of accidents."}
            </p>
          </div>

        </div>
      </section>

      {/* Safety Rules */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "قواعد السلامة الكهربائية الأساسية" : "Basic Electrical Safety Rules"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "عدم لمس الأجهزة أو المفاتيح الكهربائية بالأيدي المبللة."
              : "Never touch electrical equipment with wet hands."}
          </li>

          <li>
            {isAr
              ? "عدم استخدام الأسلاك أو المقابس التالفة."
              : "Do not use damaged cords or plugs."}
          </li>

          <li>
            {isAr
              ? "فصل التيار الكهربائي قبل إجراء أي أعمال صيانة."
              : "Disconnect power before performing maintenance."}
          </li>

          <li>
            {isAr
              ? "استخدام معدات وأجهزة مطابقة للمواصفات."
              : "Use approved and certified electrical equipment."}
          </li>

          <li>
            {isAr
              ? "إبعاد السوائل عن الأجهزة الكهربائية."
              : "Keep liquids away from electrical devices."}
          </li>
        </ul>
      </section>

      {/* Overloading */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "تجنب الأحمال الزائدة" : "Avoid Overloading Circuits"}
        </h2>

        <p className="text-gray-700 leading-relaxed mb-4">
          {isAr
            ? "يُعد تحميل الدوائر الكهربائية فوق قدرتها من أكثر أسباب الحرائق الكهربائية شيوعًا."
            : "Overloading electrical circuits is one of the most common causes of electrical fires."}
        </p>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "عدم توصيل عدد كبير من الأجهزة في مقبس واحد."
              : "Avoid connecting too many devices to one outlet."}
          </li>

          <li>
            {isAr
              ? "استخدام المشترك الكهربائي وفقًا لقدرته التصميمية."
              : "Use power strips within their rated capacity."}
          </li>

          <li>
            {isAr
              ? "فحص القواطع الكهربائية بانتظام."
              : "Inspect circuit breakers regularly."}
          </li>
        </ul>
      </section>

      {/* Home Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "السلامة الكهربائية في المنزل" : "Electrical Safety at Home"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تغطية المقابس الكهربائية لحماية الأطفال."
              : "Use outlet covers to protect children."}
          </li>

          <li>
            {isAr
              ? "فحص الأجهزة المنزلية بشكل دوري."
              : "Inspect household appliances regularly."}
          </li>

          <li>
            {isAr
              ? "استبدال الأسلاك المتضررة فورًا."
              : "Replace damaged cords immediately."}
          </li>

          <li>
            {isAr
              ? "عدم تمرير الأسلاك تحت السجاد."
              : "Do not run electrical cords under carpets."}
          </li>
        </ul>
      </section>

      {/* Workplace Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "السلامة الكهربائية في أماكن العمل" : "Electrical Safety in the Workplace"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "الإبلاغ عن أي أعطال كهربائية فورًا."
              : "Report electrical faults immediately."}
          </li>

          <li>
            {isAr
              ? "استخدام معدات الوقاية الشخصية عند الحاجة."
              : "Use appropriate personal protective equipment when required."}
          </li>

          <li>
            {isAr
              ? "الالتزام بإجراءات العزل والفصل الكهربائي."
              : "Follow lockout and isolation procedures."}
          </li>

          <li>
            {isAr
              ? "السماح فقط للأشخاص المؤهلين بالعمل على الأنظمة الكهربائية."
              : "Allow only qualified personnel to work on electrical systems."}
          </li>
        </ul>
      </section>

      {/* Emergency Response */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "التعامل مع الحوادث الكهربائية" : "Responding to Electrical Emergencies"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "لا تلمس المصاب إذا كان ما زال على اتصال بمصدر الكهرباء."
              : "Do not touch a victim who is still in contact with electricity."}
          </li>

          <li>
            {isAr
              ? "افصل مصدر الكهرباء إن أمكن بأمان."
              : "Disconnect the power source if it is safe to do so."}
          </li>

          <li>
            {isAr
              ? "اتصل بخدمات الطوارئ فورًا."
              : "Call emergency services immediately."}
          </li>

          <li>
            {isAr
              ? "قدّم الإسعافات الأولية إذا كنت مؤهلًا لذلك."
              : "Provide first aid if properly trained."}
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
              ? "استخدام أجهزة أو أسلاك تالفة."
              : "Using damaged electrical equipment."}
          </li>

          <li>
            {isAr
              ? "تحميل المقابس فوق طاقتها."
              : "Overloading outlets and circuits."}
          </li>

          <li>
            {isAr
              ? "إجراء أعمال كهربائية دون خبرة أو تأهيل."
              : "Performing electrical work without proper training."}
          </li>

          <li>
            {isAr
              ? "إهمال أعمال الفحص والصيانة الدورية."
              : "Neglecting routine inspection and maintenance."}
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
            ? "يمكن تجنب معظم الحوادث الكهربائية من خلال الالتزام بإجراءات السلامة الأساسية والفحص الدوري للمعدات والأنظمة الكهربائية. فالوعي بالمخاطر واتخاذ التدابير الوقائية المناسبة يساهمان في حماية الأرواح والممتلكات."
            : "Most electrical accidents can be prevented through basic safety practices, regular inspections, and proper maintenance. Awareness and preventive measures help protect both people and property."}
        </p>
      </section>

    </div>
  );
}