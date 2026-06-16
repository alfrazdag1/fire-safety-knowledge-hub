'use client';

import { useLanguage } from "@/app/context/LanguageContext";

export default function OfficeSafetyPage() {
  const context = useLanguage();
  const isAr = context?.lang === "ar";

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold text-red-700 mb-4">
          {isAr ? "السلامة في المكاتب" : "Office Safety"}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {isAr
            ? "تُعد السلامة في بيئة العمل المكتبية عنصرًا أساسيًا للحفاظ على صحة الموظفين وسلامتهم وضمان استمرارية الأعمال. وعلى الرغم من أن المكاتب تُعتبر بيئات منخفضة الخطورة مقارنة بالمواقع الصناعية، إلا أنها لا تخلو من المخاطر التي تتطلب الانتباه والإدارة السليمة."
            : "Office safety is essential for protecting employees, maintaining a healthy work environment, and ensuring business continuity. Although offices are generally considered low-risk workplaces, they still contain hazards that require proper management."}
        </p>
      </div>

      {/* Common Hazards */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "المخاطر الشائعة في المكاتب" : "Common Office Hazards"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "المخاطر الكهربائية" : "Electrical Hazards"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "الأحمال الزائدة على المقابس والأسلاك التالفة والأجهزة غير الآمنة."
                : "Overloaded outlets, damaged cables, and unsafe electrical equipment."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "التعثر والسقوط" : "Slips, Trips, and Falls"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "الأسلاك الممتدة في الممرات أو الأرضيات المبللة."
                : "Trailing cables, cluttered walkways, and wet floors."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "إجهاد العمل المكتبي" : "Ergonomic Hazards"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "الجلوس لفترات طويلة أو استخدام أثاث غير مناسب."
                : "Poor posture, prolonged sitting, and unsuitable workstation setup."}
            </p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold text-lg mb-2">
              {isAr ? "مخاطر الحريق" : "Fire Hazards"}
            </h3>
            <p className="text-gray-700">
              {isAr
                ? "الأجهزة الكهربائية والأوراق والمواد القابلة للاشتعال."
                : "Electrical equipment, paper storage, and combustible materials."}
            </p>
          </div>

        </div>
      </section>

      {/* Fire Safety */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "السلامة من الحريق" : "Fire Safety"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "معرفة مواقع مخارج الطوارئ."
              : "Know the location of emergency exits."}
          </li>

          <li>
            {isAr
              ? "التأكد من بقاء مسارات الهروب خالية من العوائق."
              : "Keep evacuation routes clear at all times."}
          </li>

          <li>
            {isAr
              ? "معرفة مواقع طفايات الحريق وأجهزة الإنذار."
              : "Know where fire extinguishers and alarm devices are located."}
          </li>

          <li>
            {isAr
              ? "الإبلاغ عن أي أعطال في أنظمة السلامة."
              : "Report faults in fire protection systems immediately."}
          </li>

          <li>
            {isAr
              ? "المشاركة في تدريبات الإخلاء."
              : "Participate in evacuation drills."}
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
              ? "عدم تحميل المشتركات الكهربائية فوق طاقتها."
              : "Do not overload extension cords or power strips."}
          </li>

          <li>
            {isAr
              ? "فحص الكابلات والأسلاك بشكل دوري."
              : "Inspect electrical cords and cables regularly."}
          </li>

          <li>
            {isAr
              ? "عدم استخدام المعدات الكهربائية التالفة."
              : "Do not use damaged electrical equipment."}
          </li>

          <li>
            {isAr
              ? "فصل الأجهزة غير المستخدمة عند الحاجة."
              : "Disconnect equipment when appropriate."}
          </li>
        </ul>
      </section>

      {/* Ergonomics */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "بيئة العمل المريحة" : "Ergonomics"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "ضبط ارتفاع الكرسي بما يتناسب مع المستخدم."
              : "Adjust chair height to suit the user."}
          </li>

          <li>
            {isAr
              ? "وضع شاشة الحاسوب على مستوى العين."
              : "Position computer monitors at eye level."}
          </li>

          <li>
            {isAr
              ? "أخذ فترات راحة قصيرة بشكل منتظم."
              : "Take short breaks regularly."}
          </li>

          <li>
            {isAr
              ? "الحفاظ على وضعية جلوس صحيحة."
              : "Maintain proper sitting posture."}
          </li>
        </ul>
      </section>

      {/* Emergency Preparedness */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الاستعداد للطوارئ" : "Emergency Preparedness"}
        </h2>

        <p className="text-gray-700 leading-relaxed mb-4">
          {isAr
            ? "يجب أن يكون جميع الموظفين على دراية بإجراءات الطوارئ وخطط الإخلاء المعتمدة داخل المنشأة."
            : "All employees should be familiar with emergency procedures and evacuation plans."}
        </p>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "معرفة نقطة التجمع."
              : "Know the designated assembly point."}
          </li>

          <li>
            {isAr
              ? "معرفة أرقام الطوارئ."
              : "Know emergency contact numbers."}
          </li>

          <li>
            {isAr
              ? "اتباع تعليمات فرق الطوارئ."
              : "Follow instructions from emergency personnel."}
          </li>

          <li>
            {isAr
              ? "عدم استخدام المصاعد أثناء الإخلاء."
              : "Avoid using elevators during evacuation."}
          </li>
        </ul>
      </section>

      {/* Housekeeping */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "النظافة والترتيب" : "Housekeeping"}
        </h2>

        <ul className="list-disc ps-6 space-y-2 text-gray-700">
          <li>
            {isAr
              ? "الحفاظ على الممرات خالية من العوائق."
              : "Keep aisles and walkways clear."}
          </li>

          <li>
            {isAr
              ? "تنظيم الأسلاك والكابلات."
              : "Manage cables properly."}
          </li>

          <li>
            {isAr
              ? "التخلص من النفايات بشكل منتظم."
              : "Dispose of waste regularly."}
          </li>

          <li>
            {isAr
              ? "تخزين الملفات والمواد بطريقة آمنة."
              : "Store documents and materials safely."}
          </li>
        </ul>
      </section>

      {/* Safety Culture */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "ثقافة السلامة في المكتب" : "Office Safety Culture"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "تتحقق السلامة الفعالة عندما يشارك جميع الموظفين في الإبلاغ عن المخاطر والالتزام بالإجراءات الوقائية والتعاون للحفاظ على بيئة عمل آمنة."
            : "A strong safety culture is built when employees actively identify hazards, follow procedures, and work together to maintain a safe workplace."}
        </p>
      </section>

      {/* Summary */}
      <section>
        <h2 className="text-2xl font-semibold mb-3">
          {isAr ? "الخلاصة" : "Summary"}
        </h2>

        <p className="text-gray-700 leading-relaxed">
          {isAr
            ? "تساهم الممارسات الصحيحة للسلامة المكتبية في تقليل الحوادث والإصابات وتحسين بيئة العمل وزيادة الإنتاجية. إن الالتزام بإجراءات السلامة مسؤولية مشتركة بين جميع العاملين."
            : "Good office safety practices reduce accidents, improve working conditions, and support productivity. Safety is a shared responsibility for everyone in the workplace."}
        </p>
      </section>

    </div>
  );
}