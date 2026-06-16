'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function EmergencyEvacuationPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "الإخلاء في حالات الطوارئ" : "Emergency Evacuation"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "الإخلاء هو عملية نقل الأشخاص من منطقة الخطر إلى مكان آمن بطريقة منظمة وسريعة. ويُعد الإخلاء الفعال أحد أهم عناصر السلامة للحفاظ على الأرواح أثناء الحريق أو أي حالة طارئة أخرى."
            : "Emergency evacuation is the process of moving people from a dangerous area to a safe location in an organized and timely manner. Effective evacuation is a critical part of life safety during fires and other emergencies."}
        </p>
      </div>

      {/* Objectives */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أهداف الإخلاء" : "Objectives of Evacuation"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "حماية الأرواح وتقليل الإصابات."
              : "Protect lives and reduce injuries."}
          </li>
          <li>
            {isAr
              ? "إخراج الأشخاص من مناطق الخطر بسرعة وأمان."
              : "Move occupants away from hazardous areas safely."}
          </li>
          <li>
            {isAr
              ? "تسهيل عمل فرق الطوارئ والدفاع المدني."
              : "Support emergency responders and fire services."}
          </li>
          <li>
            {isAr
              ? "منع الفوضى والازدحام أثناء الطوارئ."
              : "Reduce panic and crowd congestion."}
          </li>
        </ul>
      </section>

      {/* When to Evacuate */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "متى يجب الإخلاء؟" : "When Should You Evacuate?"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "عند سماع إنذار الحريق."
              : "When the fire alarm activates."}
          </li>

          <li>
            {isAr
              ? "عند ملاحظة دخان أو حريق."
              : "When smoke or fire is observed."}
          </li>

          <li>
            {isAr
              ? "عند صدور تعليمات من مسؤولي السلامة أو الطوارئ."
              : "When instructed by safety officers or emergency personnel."}
          </li>

          <li>
            {isAr
              ? "في أي حالة طوارئ تهدد سلامة الأشخاص."
              : "During any emergency that threatens occupant safety."}
          </li>
        </ul>
      </section>

      {/* Evacuation Procedure */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "خطوات الإخلاء" : "Evacuation Procedure"}
        </h2>

        <div className="space-y-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              1. {isAr ? "التزام الهدوء" : "Stay Calm"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "تجنب الذعر واتبع التعليمات المعلنة."
                : "Avoid panic and follow instructions."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              2. {isAr ? "التوجه إلى أقرب مخرج" : "Proceed to the Nearest Exit"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "استخدم أقرب مخرج طوارئ آمن."
                : "Use the nearest safe emergency exit."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              3. {isAr ? "عدم استخدام المصاعد" : "Do Not Use Elevators"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "يجب استخدام السلالم أثناء الحريق أو الطوارئ."
                : "Use stairways instead of elevators during emergencies."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              4. {isAr ? "التوجه إلى نقطة التجمع" : "Move to the Assembly Point"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "بعد الخروج من المبنى توجه إلى نقطة التجمع المحددة."
                : "Proceed to the designated assembly point after leaving the building."}
            </p>
          </div>

        </div>
      </section>

      {/* Assembly Point */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "نقطة التجمع" : "Assembly Point"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "نقطة التجمع هي مكان آمن خارج المبنى يتم فيه تجميع الأشخاص بعد الإخلاء للتأكد من سلامة الجميع وإجراء حصر للأفراد."
            : "An assembly point is a safe location outside the building where occupants gather after evacuation for accountability and safety verification."}
        </p>
      </section>

      {/* Evacuation Route */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مسارات الإخلاء" : "Evacuation Routes"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "يجب أن تكون واضحة ومعلّمة بلوحات إرشادية."
              : "Routes should be clearly marked with exit signs."}
          </li>

          <li>
            {isAr
              ? "يجب إبقاؤها خالية من العوائق."
              : "Keep evacuation routes free of obstructions."}
          </li>

          <li>
            {isAr
              ? "يجب معرفة أقرب مخرج قبل حدوث أي طارئ."
              : "Know your nearest exit before an emergency occurs."}
          </li>
        </ul>
      </section>

      {/* People with Disabilities */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "مساعدة الأشخاص ذوي الاحتياجات الخاصة" : "Assisting People with Disabilities"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "يجب توفير خطط وإجراءات خاصة لمساعدة الأشخاص ذوي الإعاقة أو محدودي الحركة أثناء عمليات الإخلاء لضمان سلامتهم."
            : "Special procedures should be established to assist people with disabilities or limited mobility during evacuations."}
        </p>
      </section>

      {/* Common Mistakes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3 text-amber-700">
          {isAr ? "أخطاء شائعة أثناء الإخلاء" : "Common Evacuation Mistakes"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "استخدام المصاعد."
              : "Using elevators."}
          </li>

          <li>
            {isAr
              ? "العودة لجلب المتعلقات الشخصية."
              : "Returning to collect personal belongings."}
          </li>

          <li>
            {isAr
              ? "التدافع أو الجري."
              : "Running or pushing others."}
          </li>

          <li>
            {isAr
              ? "تجاهل تعليمات فرق الطوارئ."
              : "Ignoring emergency instructions."}
          </li>
        </ul>
      </section>

      {/* Drills */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "تدريبات الإخلاء" : "Evacuation Drills"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "تساعد تدريبات الإخلاء الدورية على رفع مستوى الوعي والتأكد من جاهزية شاغلي المبنى للاستجابة السريعة والصحيحة عند وقوع أي حالة طارئة."
            : "Regular evacuation drills improve preparedness and help occupants respond quickly and correctly during real emergencies."}
        </p>
      </section>

      {/* Summary */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الخلاصة" : "Summary"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "يعتمد نجاح عملية الإخلاء على التخطيط المسبق، والتدريب المستمر، ومعرفة مخارج الطوارئ ونقاط التجمع. الالتزام بإجراءات الإخلاء يساهم بشكل كبير في حماية الأرواح أثناء الطوارئ."
            : "Successful evacuation depends on planning, training, and awareness of exits and assembly points. Following evacuation procedures plays a vital role in protecting lives during emergencies."}
        </p>
      </section>

    </div>
  );
}