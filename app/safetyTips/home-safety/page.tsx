'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function HomeSafetyPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "السلامة المنزلية" : "Home Safety"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تبدأ السلامة من المنزل، حيث يمكن للالتزام ببعض الإجراءات البسيطة أن يقلل بشكل كبير من مخاطر الحرائق والحوادث والإصابات. إن توفير بيئة منزلية آمنة يحمي أفراد الأسرة والممتلكات ويعزز الشعور بالأمان."
            : "Safety begins at home. Following simple safety practices can significantly reduce the risk of fires, accidents, and injuries. A safe home environment protects family members and property while promoting peace of mind."}
        </p>
      </div>

      {/* Fire Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "السلامة من الحريق" : "Fire Safety"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تركيب كواشف الدخان في الأماكن المناسبة."
              : "Install smoke detectors in appropriate locations."}
          </li>

          <li>
            {isAr
              ? "فحص كواشف الدخان واختبارها بشكل دوري."
              : "Test smoke detectors regularly."}
          </li>

          <li>
            {isAr
              ? "توفير طفاية حريق مناسبة وسهلة الوصول."
              : "Keep a suitable fire extinguisher readily accessible."}
          </li>

          <li>
            {isAr
              ? "عدم ترك الطهي دون مراقبة."
              : "Never leave cooking unattended."}
          </li>

          <li>
            {isAr
              ? "إبعاد المواد القابلة للاشتعال عن مصادر الحرارة."
              : "Keep flammable materials away from heat sources."}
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
              ? "عدم تحميل المقابس الكهربائية فوق طاقتها."
              : "Avoid overloading electrical outlets."}
          </li>

          <li>
            {isAr
              ? "استبدال الأسلاك التالفة فورًا."
              : "Replace damaged electrical cords immediately."}
          </li>

          <li>
            {isAr
              ? "فصل الأجهزة غير المستخدمة."
              : "Disconnect unused electrical appliances."}
          </li>

          <li>
            {isAr
              ? "إبعاد الأجهزة الكهربائية عن الماء."
              : "Keep electrical devices away from water."}
          </li>

          <li>
            {isAr
              ? "استخدام معدات كهربائية مطابقة للمواصفات."
              : "Use certified and approved electrical equipment."}
          </li>
        </ul>
      </section>

      {/* Kitchen Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "سلامة المطبخ" : "Kitchen Safety"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "مراقبة الطعام أثناء الطهي."
              : "Monitor food while cooking."}
          </li>

          <li>
            {isAr
              ? "إبعاد المناشف والورق عن الموقد."
              : "Keep towels and paper products away from stoves."}
          </li>

          <li>
            {isAr
              ? "إغلاق مصدر الغاز بعد الانتهاء من الاستخدام."
              : "Turn off the gas supply after use."}
          </li>

          <li>
            {isAr
              ? "عدم استخدام الماء لإطفاء حرائق الزيوت."
              : "Never use water on cooking oil fires."}
          </li>

          <li>
            {isAr
              ? "الحفاظ على نظافة المطبخ لتجنب تراكم الدهون."
              : "Keep the kitchen clean to prevent grease buildup."}
          </li>
        </ul>
      </section>

      {/* Children Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "سلامة الأطفال" : "Child Safety"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "إبعاد أعواد الثقاب والولاعات عن متناول الأطفال."
              : "Keep matches and lighters out of children's reach."}
          </li>

          <li>
            {isAr
              ? "تغطية المقابس الكهربائية المكشوفة."
              : "Use safety covers on electrical outlets."}
          </li>

          <li>
            {isAr
              ? "تخزين المواد الكيميائية والمنظفات في أماكن آمنة."
              : "Store chemicals and cleaning products safely."}
          </li>

          <li>
            {isAr
              ? "تعليم الأطفال كيفية التصرف عند الطوارئ."
              : "Teach children what to do during emergencies."}
          </li>
        </ul>
      </section>

      {/* Emergency Plan */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "خطة الطوارئ المنزلية" : "Home Emergency Plan"}
        </h2>

        <p className="text-gray-700 leading-relaxed mb-4">
          {isAr
            ? "يجب أن تمتلك كل أسرة خطة واضحة للتعامل مع الطوارئ تشمل طرق الخروج وأماكن التجمع وأرقام الطوارئ."
            : "Every household should have a clear emergency plan that includes escape routes, assembly locations, and emergency contact numbers."}
        </p>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "تحديد مسارين للخروج من كل غرفة إن أمكن."
              : "Identify two escape routes from each room whenever possible."}
          </li>

          <li>
            {isAr
              ? "اختيار نقطة تجمع خارج المنزل."
              : "Select a family assembly point outside the home."}
          </li>

          <li>
            {isAr
              ? "إجراء تدريبات إخلاء دورية."
              : "Practice evacuation drills regularly."}
          </li>

          <li>
            {isAr
              ? "الاحتفاظ بأرقام الطوارئ في مكان واضح."
              : "Keep emergency numbers visible and accessible."}
          </li>
        </ul>
      </section>

      {/* Falls Prevention */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الوقاية من السقوط" : "Fall Prevention"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "الحفاظ على الممرات خالية من العوائق."
              : "Keep walkways free of clutter."}
          </li>

          <li>
            {isAr
              ? "تجفيف الأرضيات المبللة فورًا."
              : "Clean and dry wet floors immediately."}
          </li>

          <li>
            {isAr
              ? "استخدام إضاءة كافية في جميع أنحاء المنزل."
              : "Ensure adequate lighting throughout the home."}
          </li>

          <li>
            {isAr
              ? "تثبيت الدرابزين في السلالم."
              : "Install handrails on stairways."}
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
            ? "السلامة المنزلية مسؤولية مشتركة بين جميع أفراد الأسرة. إن الالتزام بإجراءات السلامة البسيطة والفحص الدوري للمخاطر يساعد على توفير بيئة منزلية آمنة وصحية للجميع."
            : "Home safety is a shared responsibility. Following basic safety practices and regularly identifying hazards can help create a safer and healthier living environment for everyone."}
        </p>
      </section>

    </div>
  );
}