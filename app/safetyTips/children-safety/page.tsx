'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function ChildrenSafetyPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "سلامة الأطفال" : "Children Safety"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعد سلامة الأطفال مسؤولية مشتركة بين الأسرة والمدرسة والمجتمع. ويحتاج الأطفال إلى بيئة آمنة تحميهم من المخاطر المحتملة داخل المنزل وخارجه، مع تعليمهم قواعد السلامة المناسبة لأعمارهم."
            : "Children's safety is a shared responsibility among families, schools, and communities. Children need a safe environment that protects them from hazards while helping them learn age-appropriate safety practices."}
        </p>
      </div>

      {/* Importance */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "أهمية سلامة الأطفال" : "Why Children's Safety Matters"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "حماية الأطفال من الإصابات والحوادث."
              : "Protect children from injuries and accidents."}
          </li>

          <li>
            {isAr
              ? "تعزيز الوعي بالمخاطر منذ سن مبكرة."
              : "Build safety awareness from an early age."}
          </li>

          <li>
            {isAr
              ? "تطوير السلوكيات الآمنة في الحياة اليومية."
              : "Develop safe habits for everyday life."}
          </li>

          <li>
            {isAr
              ? "تقليل احتمالية وقوع الحوادث المنزلية."
              : "Reduce the likelihood of home accidents."}
          </li>
        </ul>
      </section>

      {/* Home Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "السلامة داخل المنزل" : "Home Safety"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "إبعاد أعواد الثقاب والولاعات عن متناول الأطفال."
              : "Keep matches and lighters out of children's reach."}
          </li>

          <li>
            {isAr
              ? "تركيب أغطية حماية للمقابس الكهربائية."
              : "Install safety covers on electrical outlets."}
          </li>

          <li>
            {isAr
              ? "حفظ الأدوية والمواد الكيميائية في أماكن مغلقة."
              : "Store medicines and chemicals in locked locations."}
          </li>

          <li>
            {isAr
              ? "إبعاد الأدوات الحادة عن متناول الأطفال."
              : "Keep sharp objects away from children."}
          </li>

          <li>
            {isAr
              ? "استخدام حواجز الحماية عند السلالم إذا لزم الأمر."
              : "Use safety gates on stairways when needed."}
          </li>
        </ul>
      </section>

      {/* Fire Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "السلامة من الحريق" : "Fire Safety"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تعليم الأطفال معنى صوت إنذار الحريق."
              : "Teach children what a fire alarm sounds like."}
          </li>

          <li>
            {isAr
              ? "تدريب الأطفال على مخارج الطوارئ."
              : "Show children emergency exit routes."}
          </li>

          <li>
            {isAr
              ? "تعليم الأطفال عدم الاختباء أثناء الحريق."
              : "Teach children not to hide during a fire."}
          </li>

          <li>
            {isAr
              ? "تحديد نقطة تجمع للأسرة خارج المنزل."
              : "Establish a family meeting point outside the home."}
          </li>

          <li>
            {isAr
              ? "عدم السماح للأطفال باللعب بوسائل إشعال النار."
              : "Do not allow children to play with fire-starting materials."}
          </li>
        </ul>
      </section>

      {/* Electrical Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "السلامة الكهربائية" : "Electrical Safety"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تعليم الأطفال عدم إدخال أي أجسام في المقابس الكهربائية."
              : "Teach children never to insert objects into outlets."}
          </li>

          <li>
            {isAr
              ? "منع الأطفال من لمس الأسلاك التالفة."
              : "Keep children away from damaged electrical cords."}
          </li>

          <li>
            {isAr
              ? "عدم استخدام الأجهزة الكهربائية بالقرب من الماء."
              : "Do not use electrical devices near water."}
          </li>

          <li>
            {isAr
              ? "إبعاد الشواحن والأسلاك غير المستخدمة عن متناول الأطفال."
              : "Keep chargers and loose cables out of reach."}
          </li>
        </ul>
      </section>

      {/* Outdoor Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "السلامة خارج المنزل" : "Outdoor Safety"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "مراقبة الأطفال أثناء اللعب."
              : "Supervise children while they play."}
          </li>

          <li>
            {isAr
              ? "تعليم الأطفال قواعد عبور الطريق."
              : "Teach children safe road-crossing practices."}
          </li>

          <li>
            {isAr
              ? "استخدام معدات الحماية أثناء ركوب الدراجات."
              : "Use protective equipment when riding bicycles."}
          </li>

          <li>
            {isAr
              ? "تجنب اللعب بالقرب من الطرق أو المواقع الخطرة."
              : "Avoid playing near roads or hazardous areas."}
          </li>
        </ul>
      </section>

      {/* Emergency Awareness */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "التوعية بالطوارئ" : "Emergency Awareness"}
        </h2>

        <p className="text-gray-700 leading-relaxed mb-4">
          {isAr
            ? "من المهم تعليم الأطفال كيفية التصرف عند وقوع حالات الطوارئ بطريقة بسيطة ومناسبة لأعمارهم."
            : "Children should learn simple and age-appropriate emergency response actions."}
        </p>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "معرفة الاسم والعنوان وأرقام التواصل الخاصة بالوالدين."
              : "Know their full name, address, and parent contact information."}
          </li>

          <li>
            {isAr
              ? "معرفة كيفية طلب المساعدة عند الحاجة."
              : "Know how to ask for help when needed."}
          </li>

          <li>
            {isAr
              ? "التعرف على أرقام الطوارئ الأساسية."
              : "Learn important emergency phone numbers."}
          </li>

          <li>
            {isAr
              ? "اتباع تعليمات الوالدين أو المعلمين أثناء الطوارئ."
              : "Follow instructions from parents, teachers, or emergency responders."}
          </li>
        </ul>
      </section>

      {/* Common Mistakes */}
      <section>
        <h2 className="text-2xl font-semibold mb-3 text-amber-700">
          {isAr ? "أخطاء شائعة" : "Common Safety Mistakes"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "ترك الأطفال دون إشراف في الأماكن الخطرة."
              : "Leaving children unsupervised in hazardous areas."}
          </li>

          <li>
            {isAr
              ? "تخزين المواد الخطرة في أماكن يسهل الوصول إليها."
              : "Storing hazardous materials within easy reach."}
          </li>

          <li>
            {isAr
              ? "إهمال تعليم الأطفال قواعد السلامة."
              : "Failing to teach basic safety rules."}
          </li>

          <li>
            {isAr
              ? "الاعتماد على الأطفال للتعامل مع المخاطر بمفردهم."
              : "Expecting children to manage hazards on their own."}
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
            ? "تتحقق سلامة الأطفال من خلال توفير بيئة آمنة، والإشراف المستمر، والتعليم المبكر لقواعد السلامة. إن بناء الوعي بالمخاطر يساعد الأطفال على التصرف بشكل صحيح في مختلف المواقف."
            : "Children's safety depends on a safe environment, proper supervision, and early safety education. Building awareness helps children respond appropriately in different situations and reduces the risk of accidents."}
        </p>
      </section>

    </div>
  );
}