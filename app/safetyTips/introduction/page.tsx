'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function SafetyTipsIntroductionPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "مقدمة في السلامة" : "Introduction to Safety"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعد السلامة جزءًا أساسيًا من حياتنا اليومية سواء في المنازل أو أماكن العمل أو المنشآت الصناعية. وتهدف إجراءات السلامة إلى حماية الأرواح والممتلكات والبيئة من المخاطر والحوادث المحتملة."
            : "Safety is an essential part of daily life in homes, workplaces, and industrial facilities. Safety practices aim to protect people, property, and the environment from potential hazards and accidents."}
        </p>
      </div>

      {/* Importance */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أهمية السلامة" : "Why Safety Matters"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "حماية الأرواح وتقليل الإصابات."
              : "Protect lives and reduce injuries."}
          </li>
          <li>
            {isAr
              ? "تقليل الخسائر المادية الناتجة عن الحوادث."
              : "Reduce property damage caused by accidents."}
          </li>
          <li>
            {isAr
              ? "تحسين بيئة العمل ورفع مستوى الإنتاجية."
              : "Improve workplace conditions and productivity."}
          </li>
          <li>
            {isAr
              ? "الامتثال للأنظمة واللوائح المعتمدة."
              : "Ensure compliance with regulations and standards."}
          </li>
        </ul>
      </section>

      {/* Common Hazards */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المخاطر الشائعة" : "Common Hazards"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "الحرائق" : "Fire Hazards"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "الحرائق الناتجة عن الكهرباء أو المواد القابلة للاشتعال أو الإهمال."
                : "Fires caused by electricity, flammable materials, or unsafe practices."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "المخاطر الكهربائية" : "Electrical Hazards"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "الصدمات الكهربائية والأحمال الزائدة والتوصيلات غير الآمنة."
                : "Electric shocks, overloaded circuits, and unsafe wiring."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "السقوط والتعثر" : "Slips and Falls"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "من أكثر أسباب الإصابات شيوعًا في المنازل وأماكن العمل."
                : "One of the most common causes of injuries at home and work."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "المواد الخطرة" : "Hazardous Materials"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "المواد الكيميائية أو القابلة للاشتعال التي قد تسبب إصابات أو حرائق."
                : "Chemicals and flammable substances that may cause injuries or fires."}
            </p>
          </div>

        </div>
      </section>

      {/* Safety Principles */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مبادئ السلامة الأساسية" : "Basic Safety Principles"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "التعرف على المخاطر قبل بدء العمل."
              : "Identify hazards before starting any task."}
          </li>
          <li>
            {isAr
              ? "اتباع التعليمات والإجراءات المعتمدة."
              : "Follow approved procedures and instructions."}
          </li>
          <li>
            {isAr
              ? "استخدام معدات الوقاية الشخصية عند الحاجة."
              : "Use personal protective equipment when required."}
          </li>
          <li>
            {isAr
              ? "الإبلاغ عن المخاطر والحوادث فورًا."
              : "Report hazards and incidents immediately."}
          </li>
          <li>
            {isAr
              ? "المشاركة في تدريبات الطوارئ والإخلاء."
              : "Participate in emergency and evacuation drills."}
          </li>
        </ul>
      </section>

      {/* Emergency Preparedness */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الاستعداد للطوارئ" : "Emergency Preparedness"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "يساعد الاستعداد المسبق للطوارئ على تقليل الخسائر وإنقاذ الأرواح. ويشمل ذلك معرفة مخارج الطوارئ، ومواقع معدات مكافحة الحريق، وأرقام الطوارئ، وخطط الإخلاء المعتمدة."
            : "Being prepared for emergencies helps reduce losses and save lives. This includes knowing emergency exits, fire protection equipment locations, emergency contact numbers, and evacuation procedures."}
        </p>
      </section>

      {/* Safety Culture */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "ثقافة السلامة" : "Safety Culture"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "ثقافة السلامة هي مجموعة من السلوكيات والممارسات التي تجعل السلامة مسؤولية مشتركة بين جميع الأفراد. فكل شخص له دور مهم في منع الحوادث والحفاظ على بيئة آمنة."
            : "A safety culture is a set of behaviors and practices that make safety a shared responsibility. Every individual plays an important role in preventing accidents and maintaining a safe environment."}
        </p>
      </section>

    </div>
  );
}