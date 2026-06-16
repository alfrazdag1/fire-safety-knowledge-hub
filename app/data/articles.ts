

export type Article = {
  slug:string
  titleEn: string;
  titleAr: string;
  contentEn: string;
  contentAr: string;
}
 
export const articles: Record<string, Article> = {
    
 "fire-alarm": {
  slug: "fire-alarm",
  titleEn: "What is a Fire Alarm System? Complete Guide 2026",
  titleAr: "ما هو نظام إنذار الحريق؟ الدليل الكامل 2026",

  contentEn: `
## What is a Fire Alarm System?

A fire alarm system is a safety system designed to detect fire early and alert people inside a building.

It helps protect lives and reduce damage.

## Main Components

- Smoke detectors  
- Heat detectors  
- Control panel  
- Alarm devices (sirens & bells)  

## Types of Fire Alarm Systems

1. Conventional Fire Alarm System  
2. Addressable Fire Alarm System  

## Why is it Important?

- Early warning  
- Save lives  
- Reduce property damage  

## Conclusion

Fire alarm systems are essential for all buildings including homes, offices, and factories.
`,

  contentAr: `
## ما هو نظام إنذار الحريق؟

نظام إنذار الحريق هو نظام أمان مصمم لاكتشاف الحريق في مراحله المبكرة وتنبيه الأشخاص داخل المبنى.

يساعد على حماية الأرواح وتقليل الخسائر.

## المكونات الرئيسية

- كواشف الدخان  
- كواشف الحرارة  
- لوحة التحكم  
- أجهزة الإنذار (صفارات)  

## أنواع أنظمة إنذار الحريق

1. النظام التقليدي  
2. النظام المعنون  

## لماذا هو مهم؟

- إنذار مبكر  
- إنقاذ الأرواح  
- تقليل الأضرار  

## الخلاصة

يعتبر نظام إنذار الحريق من أهم أنظمة السلامة في المنازل والمباني.
`
},

 "smoke-detectors": {
  slug: "smoke-detectors",
  titleEn: "Types of Smoke Detectors Explained (Complete Guide)",
  titleAr: "أنواع كواشف الدخان بالتفصيل (دليل شامل)",

  contentEn: `
## Types of Smoke Detectors

Smoke detectors are essential devices used to detect smoke and alert people in case of fire.

## Main Types

### 1. Ionization Smoke Detector
- Detects fast-flaming fires  
- More sensitive to small smoke particles  

### 2. Photoelectric Smoke Detector
- Detects slow-burning fires  
- Better for homes and offices  

## Which One is Better?

Photoelectric detectors are generally recommended because they reduce false alarms and detect smoldering fires.

## Where to Install Smoke Detectors?

- Bedrooms  
- Hallways  
- Near kitchens (not too close)  

## Conclusion

Choosing the right smoke detector can save lives and improve fire safety.
`,

  contentAr: `
## أنواع كواشف الدخان

كواشف الدخان هي أجهزة مهمة تستخدم لاكتشاف الدخان وتنبيه الأشخاص عند حدوث حريق.

## الأنواع الرئيسية

### 1. كاشف الدخان بالتأين
- يكشف الحرائق السريعة  
- حساس للجزيئات الصغيرة  

### 2. الكاشف الضوئي (Photoelectric)
- يكشف الحرائق البطيئة  
- مناسب للمنازل والمكاتب  

## أيهما أفضل؟

الكواشف الضوئية تعتبر الأفضل لأنها تقلل الإنذارات الكاذبة وتكشف الحرائق البطيئة.

## أماكن تركيب كواشف الدخان

- غرف النوم  
- الممرات  
- بالقرب من المطبخ (ليس مباشرة)  

## الخلاصة

اختيار كاشف الدخان المناسب يساعد على إنقاذ الأرواح وتحسين السلامة.
`,
},
"fire-extinguisher": {
  slug: "fire-extinguisher",
  titleEn: "How to Choose the Right Fire Extinguisher (Complete Guide)",
  titleAr: "كيف تختار طفاية الحريق المناسبة (دليل شامل)",

  contentEn: `
## How to Choose the Right Fire Extinguisher

Fire extinguishers are essential safety tools used to control small fires before they become dangerous.

## Types of Fire Extinguishers

### 1. Water Extinguisher
- Used for wood and paper fires  
- Not suitable for electrical fires  

### 2. Foam Extinguisher
- Suitable for liquids like fuel  
- Common in garages  

### 3. CO2 Extinguisher
- Best for electrical fires  
- Leaves no residue  

### 4. Dry Powder Extinguisher
- Multi-purpose  
- Used in homes and vehicles  

## How to Choose?

- Identify fire risks  
- Choose correct type  
- Check size and capacity  

## Conclusion

Using the correct fire extinguisher can prevent serious damage and save lives.
`,

  contentAr: `
## كيف تختار طفاية الحريق المناسبة

طفايات الحريق هي أدوات مهمة تستخدم للسيطرة على الحرائق الصغيرة قبل أن تتطور.

## أنواع طفايات الحريق

### 1. طفاية الماء
- تستخدم للخشب والورق  
- لا تصلح للكهرباء  

### 2. طفاية الرغوة
- مناسبة للسوائل مثل الوقود  
- تستخدم في الكراجات  

### 3. طفاية ثاني أكسيد الكربون
- مناسبة للحرائق الكهربائية  
- لا تترك بقايا  

### 4. طفاية البودرة
- متعددة الاستخدام  
- مناسبة للمنازل والسيارات  

## كيف تختار؟

- تحديد نوع الخطر  
- اختيار النوع المناسب  
- مراعاة الحجم  

## الخلاصة

اختيار الطفاية المناسبة يساعد على منع الخسائر وإنقاذ الأرواح.
`,
},
"fire-alarm-components": {
  slug: "fire-alarm-components",
  titleEn: "Fire Alarm System Components Explained (Full Guide)",
  titleAr: "شرح مكونات نظام إنذار الحريق (دليل كامل)",

  contentEn: `
## Fire Alarm System Components

A fire alarm system consists of several important components that work together to detect fire and alert people.

## Main Components

### 1. Control Panel
- The brain of the system  
- Receives signals and activates alarms  

### 2. Smoke Detectors
- Detect smoke particles  
- Provide early warning  

### 3. Heat Detectors
- Detect high temperature  
- Used in kitchens and industrial areas  

### 4. Manual Call Points
- Used by people to trigger the alarm manually  

### 5. Alarm Devices
- Sirens and bells  
- Alert everyone inside the building  

## Conclusion

Each component plays an important role in ensuring safety and early detection of fire.
`,

  contentAr: `
## مكونات نظام إنذار الحريق

يتكون نظام إنذار الحريق من عدة مكونات تعمل معاً لاكتشاف الحريق وتنبيه الأشخاص.

## المكونات الرئيسية

### 1. لوحة التحكم
- هي العقل الرئيسي للنظام  
- تستقبل الإشارات وتشغل الإنذار  

### 2. كواشف الدخان
- تكشف الدخان  
- تعطي إنذار مبكر  

### 3. كواشف الحرارة
- تكشف ارتفاع الحرارة  
- تستخدم في المطابخ  

### 4. نقاط النداء اليدوية
- يستخدمها الأشخاص لتشغيل الإنذار  

### 5. أجهزة الإنذار
- صفارات وأجراس  
- تنبه الجميع  

## الخلاصة

كل مكون له دور مهم في حماية الأرواح والممتلكات.
`,
},
"fire-safety-home": {
    slug: "fire-safety-home",
    titleEn: "Fire Safety Tips at Home (Complete Guide)",
    titleAr: "نصائح السلامة من الحريق في المنزل (دليل كامل)",

  contentEn: `
## Fire Safety Tips at Home

Fire accidents can happen anytime. Following safety tips can protect your family and home.

## Important Tips

### 1. Install Smoke Detectors
- Place them in bedrooms and hallways  
- Test them regularly  

### 2. Keep Fire Extinguishers
- Place in kitchen and garage  
- Learn how to use them  

### 3. Avoid Electrical Overload
- Do not plug too many devices  
- Check wires regularly  

### 4. Keep Flammable Items Away
- Keep away from heat sources  
- Store safely  

### 5. Have an Escape Plan
- Plan exits  
- Practice with family  

## Conclusion

Simple safety steps can prevent serious fire accidents and save lives.
`,

  contentAr: `
## نصائح السلامة من الحريق في المنزل

يمكن أن تحدث الحرائق في أي وقت، واتباع بعض النصائح يساعد على حماية العائلة.

## نصائح مهمة

### 1. تركيب كواشف الدخان
- في غرف النوم والممرات  
- فحصها بشكل دوري  

### 2. وجود طفايات الحريق
- في المطبخ والكراج  
- تعلم استخدامها  

### 3. تجنب الأحمال الكهربائية
- لا توصل أجهزة كثيرة  
- فحص الأسلاك  

### 4. إبعاد المواد القابلة للاشتعال
- بعيداً عن الحرارة  
- تخزين آمن  

### 5. وضع خطة إخلاء
- تحديد المخارج  
- التدريب مع العائلة  

## الخلاصة

اتباع هذه النصائح يقلل من مخاطر الحريق ويحمي الأرواح.
`,
},
"fire-hazards": {
  slug: "fire-hazards",
  titleEn: "Common Fire Hazards and How to Avoid Them",
  titleAr: "أخطار الحريق الشائعة وكيفية تجنبها",

  contentEn: `
## Common Fire Hazards

Fire hazards are things that can easily start a fire if not handled properly.

## Main Fire Hazards

### 1. Electrical Problems
- Overloaded sockets  
- Damaged wires  
- Faulty appliances  

### 2. Cooking Accidents
- Leaving food unattended  
- Oil overheating  

### 3. Flammable Materials
- Paper, wood, gasoline  
- Improper storage  

### 4. Heating Devices
- Heaters placed near curtains  
- Unsafe usage  

## How to Avoid Fire Hazards

- Regular inspection of wires  
- Turn off appliances when not in use  
- Keep flammable items away from heat  
- Be careful in the kitchen  

## Conclusion

Understanding fire hazards helps prevent dangerous accidents and saves lives.
`,

  contentAr: `
## أخطار الحريق الشائعة

أخطار الحريق هي الأشياء التي يمكن أن تسبب الحريق بسهولة إذا لم يتم التعامل معها بشكل صحيح.

## أهم الأخطار

### 1. مشاكل الكهرباء
- تحميل زائد للمقابس  
- أسلاك تالفة  
- أجهزة معطلة  

### 2. حوادث الطبخ
- ترك الطعام بدون مراقبة  
- ارتفاع حرارة الزيت  

### 3. المواد القابلة للاشتعال
- الورق والخشب والبنزين  
- تخزين غير آمن  

### 4. أجهزة التدفئة
- قربها من الستائر  
- استخدام غير آمن  

## كيفية تجنب الأخطار

- فحص الأسلاك بشكل دوري  
- إطفاء الأجهزة عند عدم الاستخدام  
- إبعاد المواد القابلة للاشتعال  
- الحذر في المطبخ  

## الخلاصة

معرفة أخطار الحريق تساعد في منع الحوادث وحماية الأرواح.
`,
},
"fire-sprinkler-systems": {
  slug: "fire-sprinkler-systems",
  titleEn: "How Fire Sprinkler Systems Work (Complete Guide)",
  titleAr: "كيف تعمل أنظمة الرش الآلي للحريق (دليل شامل)",

  contentEn: `
## Fire Sprinkler Systems

Fire sprinkler systems are automatic systems designed to control or extinguish fires.

## How It Works

When heat from a fire rises:
- The sprinkler head activates  
- Water is released automatically  
- Fire is controlled or extinguished  

## Main Components

### 1. Sprinkler Heads
- Detect heat and release water  

### 2. Pipes
- Carry water through the building  

### 3. Control Valve
- Controls water flow  

### 4. Water Supply
- Provides pressure and water source  

## Benefits

- Automatic fire control  
- Reduces damage  
- Saves lives  

## Conclusion

Sprinkler systems are one of the most effective fire protection systems in buildings.
`,

  contentAr: `
## أنظمة الرش الآلي للحريق

أنظمة الرش الآلي هي أنظمة تعمل تلقائياً للسيطرة على الحريق أو إطفائه.

## كيف تعمل؟

عند ارتفاع الحرارة:
- يتم تفعيل رأس الرش  
- يخرج الماء تلقائياً  
- يتم السيطرة على الحريق  

## المكونات الرئيسية

### 1. رؤوس الرش
- تستشعر الحرارة وتطلق الماء  

### 2. الأنابيب
- تنقل الماء داخل المبنى  

### 3. صمام التحكم
- يتحكم في تدفق الماء  

### 4. مصدر المياه
- يوفر الضغط والماء  

## الفوائد

- إطفاء تلقائي  
- تقليل الخسائر  
- إنقاذ الأرواح  

## الخلاصة

أنظمة الرش تعتبر من أقوى أنظمة مكافحة الحريق في المباني.
`,
},
"fire-safety-offices": {
  slug: "fire-safety-offices",
  titleEn: "Fire Safety in Offices and Commercial Buildings",
  titleAr: "السلامة من الحريق في المكاتب والمباني التجارية",

  contentEn: `
## Fire Safety in Offices

Fire safety is very important in offices and commercial buildings to protect employees and property.

## Main Risks in Offices

- Electrical equipment overload  
- Paper and documents  
- Kitchen areas  
- Server rooms  

## Safety Measures

### 1. Install Fire Alarms
- Early detection of fire  

### 2. Emergency Exits
- Clearly marked exits  
- Easy access routes  

### 3. Fire Extinguishers
- Place in visible locations  
- Train employees to use them  

### 4. Regular Maintenance
- Check electrical systems  
- Inspect safety equipment  

## Evacuation Plan

Every office must have a clear evacuation plan:
- Exit routes  
- Assembly points  
- Emergency drills  

## Conclusion

Proper fire safety in offices protects lives and reduces risks significantly.
`,

  contentAr: `
## السلامة من الحريق في المكاتب

السلامة من الحريق مهمة جداً في المكاتب والمباني التجارية لحماية الموظفين والممتلكات.

## أهم المخاطر

- ضغط على الأجهزة الكهربائية  
- الأوراق والمستندات  
- مناطق المطبخ  
- غرف السيرفر  

## إجراءات السلامة

### 1. تركيب إنذار الحريق
- الكشف المبكر عن الحريق  

### 2. مخارج الطوارئ
- تحديد واضح للمخارج  
- سهولة الوصول  

### 3. طفايات الحريق
- وضعها في أماكن واضحة  
- تدريب الموظفين  

### 4. الصيانة الدورية
- فحص الكهرباء  
- التأكد من الأجهزة  

## خطة الإخلاء

يجب وجود خطة إخلاء واضحة:
- طرق الخروج  
- نقاط التجمع  
- تدريبات طوارئ  

## الخلاصة

السلامة في المكاتب تحمي الأرواح وتقلل المخاطر بشكل كبير.
`,
},
"fire-evacuation-plan": {
  slug: "fire-evacuation-plan",
  titleEn: "Fire Evacuation Plan Step by Step Guide",
  titleAr: "خطة الإخلاء في حالة الحريق خطوة بخطوة",

  contentEn: `
## Fire Evacuation Plan

A fire evacuation plan is a clear strategy to safely exit a building during a fire.

## Why It Is Important

- Saves lives  
- Reduces panic  
- Ensures safe exit  

## Steps of Evacuation Plan

### 1. Identify Exits
- Know all emergency exits in advance  

### 2. Alarm Activation
- Fire alarm should alert everyone immediately  

### 3. Leave Immediately
- Do not use elevators  
- Use stairs only  

### 4. Help Others
- Assist children and elderly  

### 5. Assembly Point
- Gather at a safe distance outside  

## Important Tips

- Stay calm  
- Do not return inside  
- Follow instructions  

## Conclusion

A proper evacuation plan can save many lives during emergencies.
`,

  contentAr: `
## خطة الإخلاء في حالة الحريق

خطة الإخلاء هي استراتيجية واضحة للخروج من المبنى بأمان أثناء الحريق.

## أهميتها

- إنقاذ الأرواح  
- تقليل الذعر  
- ضمان الخروج الآمن  

## خطوات خطة الإخلاء

### 1. تحديد المخارج
- معرفة جميع مخارج الطوارئ مسبقاً  

### 2. تشغيل الإنذار
- يجب أن ينبه الجميع فوراً  

### 3. الخروج فوراً
- لا تستخدم المصاعد  
- استخدم السلالم فقط  

### 4. مساعدة الآخرين
- مساعدة الأطفال وكبار السن  

### 5. نقطة التجمع
- التجمع في مكان آمن خارج المبنى  

## نصائح مهمة

- حافظ على الهدوء  
- لا تعود إلى الداخل  
- اتبع التعليمات  

## الخلاصة

خطة الإخلاء الصحيحة تنقذ الأرواح في حالات الطوارئ.
`,
},
"fire-alarm-vs-firefighting": {
  slug: "fire-alarm-vs-firefighting",
  titleEn: "Fire Alarm vs Fire Fighting Systems (Key Differences)",
  titleAr: "الفرق بين أنظمة إنذار الحريق وأنظمة مكافحة الحريق",

  contentEn: `
## Fire Alarm vs Fire Fighting Systems

Many people confuse fire alarm systems with fire fighting systems, but they serve different purposes.

---

## Fire Alarm System

A fire alarm system is designed to detect fire and warn people.

### Functions:
- Detect smoke or heat  
- Trigger alarm  
- Warn occupants  

### Goal:
Early warning to save lives.

---

## Fire Fighting System

A fire fighting system is designed to control or extinguish fire.

### Examples:
- Fire extinguishers  
- Sprinkler systems  
- Fire hoses  

### Goal:
Stop or reduce fire damage.

---

## Key Differences

| Feature | Fire Alarm | Fire Fighting |
|--------|------------|--------------|
| Purpose | Warning | Extinguishing |
| Action | Alerts people | Fights fire |
| Activation | Automatic alarm | Water or extinguisher |

---

## Conclusion

Both systems are essential and work together to ensure full fire safety in buildings.
`,

  contentAr: `
## الفرق بين نظام إنذار الحريق ومكافحة الحريق

يخلط الكثير من الناس بين نظام إنذار الحريق ونظام مكافحة الحريق، لكن لكل منهما وظيفة مختلفة.

---

## نظام إنذار الحريق

هو نظام يكتشف الحريق وينبه الأشخاص.

### الوظائف:
- اكتشاف الدخان أو الحرارة  
- تشغيل الإنذار  
- تنبيه الأشخاص  

### الهدف:
الإنذار المبكر لإنقاذ الأرواح.

---

## نظام مكافحة الحريق

هو نظام يستخدم لإطفاء أو السيطرة على الحريق.

### أمثلة:
- طفايات الحريق  
- أنظمة الرش  
- خراطيم المياه  

### الهدف:
تقليل أو إيقاف الحريق.

---

## الفروقات الرئيسية

| العنصر | الإنذار | الإطفاء |
|--------|--------|--------|
| الهدف | تنبيه | إطفاء |
| الوظيفة | تحذير الناس | مكافحة الحريق |
| التشغيل | إنذار تلقائي | ماء أو طفاية |

---

## الخلاصة

النظامان يعملان معاً لحماية المباني والأرواح بشكل كامل.
`,
}
};
