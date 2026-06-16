export type Question = {
  questionEn : string;
  questionAr : string;
  optionsEn : string[];
  optionsAr : string[];
  answer : number;
};

export const questions: Question[] = [

{
  questionEn: "What are the three elements of the fire triangle?",
  questionAr: "ما هي عناصر مثلث الحريق الثلاثة؟",
  optionsEn: [
    "Heat, Fuel, Oxygen",
    "Water, Fuel, Air",
    "Heat, Water, Oxygen",
    "Fuel, Air, CO2"
  ],
  optionsAr: [
    "الحرارة والوقود والأكسجين",
    "الماء والوقود والهواء",
    "الحرارة والماء والأكسجين",
    "الوقود والهواء وثاني أكسيد الكربون"
  ],
  answer: 0
},
{
  questionEn: "Which class of fire involves ordinary combustibles?",
  questionAr: "أي فئة من الحرائق تشمل المواد العادية القابلة للاحتراق؟",
  optionsEn: ["Class A", "Class B", "Class C", "Class D"],
  optionsAr: ["الفئة A", "الفئة B", "الفئة C", "الفئة D"],
  answer: 0
},
{
  questionEn: "Which class of fire involves flammable liquids?",
  questionAr: "أي فئة من الحرائق تشمل السوائل القابلة للاشتعال؟",
  optionsEn: ["Class A", "Class B", "Class C", "Class D"],
  optionsAr: ["الفئة A", "الفئة B", "الفئة C", "الفئة D"],
  answer: 1
},
{
  questionEn: "Which class of fire involves energized electrical equipment?",
  questionAr: "أي فئة من الحرائق تشمل المعدات الكهربائية تحت الجهد؟",
  optionsEn: ["Class A", "Class B", "Class C", "Class K"],
  optionsAr: ["الفئة A", "الفئة B", "الفئة C", "الفئة K"],
  answer: 2
},
{
  questionEn: "What is the primary extinguishing method of water?",
  questionAr: "ما هي الطريقة الأساسية التي يطفئ بها الماء الحريق؟",
  optionsEn: ["Cooling", "Smothering", "Starvation", "Isolation"],
  optionsAr: ["التبريد", "الخنق", "إزالة الوقود", "العزل"],
  answer: 0
},
{
  questionEn: "What is the purpose of a fire pump?",
  questionAr: "ما الغرض من مضخة الحريق؟",
  optionsEn: [
    "Increase water pressure",
    "Store water",
    "Detect fire",
    "Filter water"
  ],
  optionsAr: [
    "زيادة ضغط المياه",
    "تخزين المياه",
    "كشف الحريق",
    "تنقية المياه"
  ],
  answer: 0
},
{
  questionEn: "What is the function of a jockey pump?",
  questionAr: "ما وظيفة مضخة الجاكي؟",
  optionsEn: [
    "Maintain system pressure",
    "Extinguish fire",
    "Drain water",
    "Fill tank"
  ],
  optionsAr: [
    "الحفاظ على ضغط النظام",
    "إطفاء الحريق",
    "تصريف المياه",
    "ملء الخزان"
  ],
  answer: 0
},
{
  questionEn: "When does the main fire pump start?",
  questionAr: "متى تبدأ مضخة الحريق الرئيسية بالعمل؟",
  optionsEn: [
    "When pressure drops",
    "Every hour",
    "When power fails",
    "When tank is full"
  ],
  optionsAr: [
    "عند انخفاض الضغط",
    "كل ساعة",
    "عند انقطاع الكهرباء",
    "عندما يمتلئ الخزان"
  ],
  answer: 0
},
{
  questionEn: "What is a wet sprinkler system?",
  questionAr        : "ما هو نظام الرش الرطب؟",
  optionsEn: [
    "Pipes filled with water",
    "Pipes filled with air",
    "Foam system",
    "Gas system"
  ],
  optionsAr: [
    "مواسير مملوءة بالماء",
    "مواسير مملوءة بالهواء",
    "نظام رغوي",
    "نظام غازي"
  ],
  answer: 0
},
{
  questionEn: "What is a dry sprinkler system?",
  questionAr: "ما هو نظام الرش الجاف؟",
  optionsEn: [
    "Pipes filled with water",
    "Pipes filled with air",
    "Foam system",
    "Mist system"
  ],
  optionsAr: [
    "مواسير مملوءة بالماء",
    "مواسير مملوءة بالهواء",
    "نظام رغوي",
    "نظام ضبابي"
  ],
  answer: 1
},
{
  questionEn: "What activates a sprinkler head?",
  questionAr: "ما الذي يؤدي إلى تشغيل رأس الرشاش؟",
  optionsEn: [
    "Heat",
    "Smoke",
    "Alarm signal",
    "Water pressure"
  ],
  optionsAr: [
    "الحرارة",
    "الدخان",
    "إشارة الإنذار",
    "ضغط المياه"
  ],
  answer: 0
},
{
  questionEn: "Do all sprinklers operate at the same time?",
  questionAr: "هل تعمل جميع الرشاشات في نفس الوقت؟",
  optionsEn: [
    "No",
    "Yes",
    "Only in warehouses",
    "Only in hospitals"
  ],
  optionsAr: [
    "لا",
    "نعم",
    "في المستودعات فقط",
    "في المستشفيات فقط"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a flow switch?",
  questionAr: "ما وظيفة مفتاح التدفق؟",
  optionsEn: [
    "Detect water flow",
    "Increase pressure",
    "Store water",
    "Drain water"
  ],
  optionsAr: [
    "اكتشاف تدفق المياه",
    "زيادة الضغط",
    "تخزين المياه",
    "تصريف المياه"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of an alarm check valve?",
  questionAr: "ما وظيفة صمام الإنذار؟",
  optionsEn: [
    "Prevent backflow and activate alarm",
    "Drain water",
    "Increase pressure",
    "Measure flow"
  ],
  optionsAr: [
    "منع رجوع المياه وتفعيل الإنذار",
    "تصريف المياه",
    "زيادة الضغط",
    "قياس التدفق"
  ],
  answer: 0
},
{
  questionEn : "What is a fire hydrant used for?",
  questionAr: "فيما يستخدم الهيدرنت؟",
  optionsEn: [
    "Firefighting water supply",
    "Drainage",
    "Ventilation",
    "Electrical supply"
  ],
  optionsAr: [
    "توفير المياه للإطفاء",
    "التصريف",
    "التهوية",
    "تغذية كهربائية"
  ],
  answer: 0
},
{
  questionEn: "What is the standard color of a fire hydrant in many systems?",
  questionAr: "ما اللون الشائع للهيدرنت في كثير من الأنظمة؟",
  optionsEn: [
    "Red",
    "Green",
    "Blue",
    "Yellow"
  ],
  optionsAr: [
    "أحمر",
    "أخضر",
    "أزرق",
    "أصفر"
  ],
  answer: 0
},
{
  questionEn: "What is a hose reel?",
  questionAr: "ما هو الهوزريل؟",
  optionsEn: [
    "First aid firefighting hose",
    "Pump",
    "Valve",
    "Detector"
  ],
  optionsAr: [
    "خرطوم إطفاء أولي",
    "مضخة",
    "صمام",
    "كاشف"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a check valve?",
  questionAr: "ما وظيفة صمام عدم الرجوع؟",
  optionsEn: [
    "Prevent reverse flow",
    "Increase pressure",
    "Reduce pressure",
    "Store water"
  ],
  optionsAr: [
    "منع رجوع المياه",
    "زيادة الضغط",
    "خفض الضغط",
    "تخزين المياه"
  ],
  answer: 0
},
{
  questionEn: "Which device measures water pressure?",
  questionAr: "أي جهاز يقيس ضغط المياه؟",
  optionsEn: [
    "Pressure Gauge",
    "Flow Switch",
    "Detector",
    "Hydrant"
  ],
  optionsAr: [
    "مقياس الضغط",
    "مفتاح التدفق",
    "كاشف",
    "هيدرنت"
  ],
  answer: 0
},
{
  questionEn: "What is hydrostatic testing used for?",
  questionAr: "فيما يستخدم اختبار الهيدروستاتيك؟",
  optionsEn: [
    "Check leaks and strength",
    "Detect smoke",
    "Measure temperature",
    "Check voltage"
  ],
  optionsAr: [
    "فحص التسرب وقوة التحمل",
    "كشف الدخان",
    "قياس الحرارة",
    "فحص الجهد"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a gate valve?",
  questionAr: "ما وظيفة صمام البوابة؟",
  optionsEn: [
    "Isolate sections of piping",
    "Measure pressure",
    "Detect fire",
    "Increase flow"
  ],
  optionsAr: [
    "عزل أجزاء الشبكة",
    "قياس الضغط",
    "كشف الحريق",
    "زيادة التدفق"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a butterfly valve?",
  questionAr: "ما وظيفة صمام الفراشة؟",
  optionsEn: [
    "Control or isolate flow",
    "Measure flow",
    "Detect leaks",
    "Store water"
  ],
  optionsAr: [
    "التحكم أو عزل التدفق",
    "قياس التدفق",
    "كشف التسرب",
    "تخزين المياه"
  ],
  answer: 0
},
{
  questionEn: "What does a pressure gauge measure?",
  questionAr: "ماذا يقيس مقياس الضغط؟",
  optionsEn: [
    "Water pressure",
    "Water level",
    "Temperature",
    "Flow rate"
  ],
  optionsAr: [
    "ضغط المياه",
    "منسوب المياه",
    "درجة الحرارة",
    "معدل التدفق"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a fire water tank?",
  questionAr: "ما الغرض من خزان مياه الحريق؟",
  optionsEn: [
    "Store water for firefighting",
    "Increase pressure",
    "Filter water",
    "Drain water"
  ],
  optionsAr: [
    "تخزين مياه الإطفاء",
    "زيادة الضغط",
    "تنقية المياه",
    "تصريف المياه"
  ],
  answer: 0
},
{
  questionEn: "What is static pressure?",
  questionAr: "ما المقصود بالضغط الساكن؟",
  optionsEn: [
    "Pressure when no water flows",
    "Maximum pressure",
    "Pump pressure",
    "Residual pressure"
  ],
  optionsAr: [
    "الضغط عند عدم تدفق المياه",
    "أقصى ضغط",
    "ضغط المضخة",
    "الضغط المتبقي"
  ],
  answer: 0
},
{
  questionEn: "What is residual pressure?",
  questionAr: "ما المقصود بالضغط المتبقي؟",
  optionsEn: [
    "Pressure during water flow",
    "Pressure in empty pipe",
    "Tank pressure",
    "Atmospheric pressure"
  ],
  optionsAr: [
    "الضغط أثناء تدفق المياه",
    "ضغط الأنبوب الفارغ",
    "ضغط الخزان",
    "الضغط الجوي"
  ],
  answer: 0
},
{
  questionEn: "What unit is commonly used for water flow?",
  questionAr: "ما الوحدة الشائعة لقياس معدل التدفق؟",
  optionsEn: [
    "GPM",
    "Volt",
    "Ampere",
    "Ohm"
  ],
  optionsAr: [
    "جالون في الدقيقة",
    "فولت",
    "أمبير",
    "أوم"
  ],
  answer: 0
},
{
  questionEn: "What does GPM stand for?",
  questionAr: "ماذا يعني GPM؟",
  optionsEn: [
    "Gallons Per Minute",
    "Gauge Per Meter",
    "Gas Pressure Meter",
    "General Pump Mode"
  ],
  optionsAr: [
    "جالون في الدقيقة",
    "مقياس لكل متر",
    "مقياس ضغط الغاز",
    "وضع المضخة العام"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of hydrostatic testing?",
  questionAr: "ما الهدف من اختبار الهيدروستاتيك؟",
  optionsEn: [
    "Verify pipe integrity",
    "Detect smoke",
    "Measure voltage",
    "Calibrate detectors"
  ],
  optionsAr: [
    "التحقق من سلامة المواسير",
    "كشف الدخان",
    "قياس الجهد",
    "معايرة الكواشف"
  ],
  answer: 0
},
{
  questionEn: "What is the typical hydrostatic test medium?",
  questionAr: "ما الوسط المستخدم عادة في اختبار الهيدروستاتيك؟",
  optionsEn: [
    "Water",
    "Air",
    "Nitrogen",
    "Foam"
  ],
  optionsAr: [
    "الماء",
    "الهواء",
    "النيتروجين",
    "الرغوة"
  ],
  answer: 0
},
{
  questionEn: "What does SCH 40 refer to?",
  questionAr: "إلى ماذا يشير SCH 40؟",
  optionsEn: [
    "Pipe wall thickness",
    "Pipe length",
    "Pipe color",
    "Pipe material"
  ],
  optionsAr: [
    "سماكة جدار الأنبوب",
    "طول الأنبوب",
    "لون الأنبوب",
    "مادة الأنبوب"
  ],
  answer: 0
},
{
  questionEn: "Which pipe is commonly used in fire protection systems?",
  questionAr: "أي نوع من المواسير يستخدم عادة في أنظمة الإطفاء؟",
  optionsEn: [
    "Steel Pipe",
    "PVC Drain Pipe",
    "Copper Gas Pipe",
    "Aluminum Pipe"
  ],
  optionsAr: [
    "المواسير الفولاذية",
    "مواسير PVC للصرف",
    "مواسير النحاس للغاز",
    "مواسير الألمنيوم"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a drain valve?",
  questionAr: "ما وظيفة صمام التصريف؟",
  optionsEn: [
    "Drain water from the system",
    "Increase pressure",
    "Detect flow",
    "Store water"
  ],
  optionsAr: [
    "تصريف المياه من النظام",
    "زيادة الضغط",
    "كشف التدفق",
    "تخزين المياه"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of an air release valve?",
  questionAr: "ما وظيفة صمام تنفيس الهواء؟",
  optionsEn: [
    "Remove trapped air",
    "Add air",
    "Measure pressure",
    "Stop leaks"
  ],
  optionsAr: [
    "إخراج الهواء المحبوس",
    "إضافة هواء",
    "قياس الضغط",
    "إيقاف التسرب"
  ],
  answer: 0
},
{
  questionEn: "What is friction loss?",
  questionAr: "ما المقصود بفقد الاحتكاك؟",
  optionsEn: [
    "Pressure loss in piping",
    "Water leakage",
    "Pump failure",
    "Tank overflow"
  ],
  optionsAr: [
    "فقد الضغط داخل المواسير",
    "تسرب المياه",
    "عطل المضخة",
    "فيضان الخزان"
  ],
  answer: 0
},
{
  questionEn: "What causes friction loss to increase?",
  questionAr: "ما الذي يزيد من فقد الاحتكاك؟",
  optionsEn: [
    "Higher flow rate",
    "Lower flow rate",
    "Larger pipe",
    "Lower pressure"
  ],
  optionsAr: [
    "زيادة معدل التدفق",
    "انخفاض معدل التدفق",
    "زيادة قطر الأنبوب",
    "انخفاض الضغط"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a test header?",
  questionAr: "ما وظيفة مخرج اختبار المضخات؟",
  optionsEn: [
    "Test fire pump performance",
    "Store water",
    "Drain fuel",
    "Measure tank level"
  ],
  optionsAr: [
    "اختبار أداء مضخة الحريق",
    "تخزين المياه",
    "تصريف الوقود",
    "قياس منسوب الخزان"
  ],
  answer: 0
},
{
  questionEn: "What is a fire protection riser?",
  questionAr: "ما هو الرايزر في نظام الإطفاء؟",
  optionsEn: [
    "Vertical pipe supplying upper floors",
    "Pump foundation",
    "Underground pipe",
    "Hydrant outlet"
  ],
  optionsAr: [
    "ماسورة رأسية تغذي الأدوار",
    "قاعدة المضخة",
    "ماسورة مدفونة",
    "مخرج هيدرنت"
  ],
  answer: 0
},
{
  questionEn: "Why are valves supervised in fire systems?",
  questionAr: "لماذا تتم مراقبة الصمامات في أنظمة الإطفاء؟",
  optionsEn: [
    "To ensure they remain open",
    "To increase pressure",
    "To reduce flow",
    "To cool water"
  ],
  optionsAr: [
    "للتأكد من بقائها مفتوحة",
    "لزيادة الضغط",
    "لتقليل التدفق",
    "لتبريد المياه"
  ],
  answer: 0
},
{
  questionEn: "What is the main purpose of a fire protection network?",
  questionAr: "ما الهدف الرئيسي من شبكة الإطفاء؟",
  optionsEn: [
    "Deliver water to control fires",
    "Provide drinking water",
    "Drain rainwater",
    "Supply cooling water"
  ],
  optionsAr: [
    "توصيل المياه للسيطرة على الحرائق",
    "توفير مياه الشرب",
    "تصريف مياه الأمطار",
    "توفير مياه التبريد"
  ],
  answer: 0
},
{
  questionEn: "What is the main purpose of a sprinkler system?",
  questionAr: "ما الغرض الرئيسي من نظام الرش الآلي؟",
  optionsEn: [
    "Control or suppress fire",
    "Detect smoke",
    "Provide ventilation",
    "Supply drinking water"
  ],
  optionsAr: [
    "السيطرة على الحريق أو إخماده",
    "كشف الدخان",
    "توفير التهوية",
    "توفير مياه الشرب"
  ],
  answer: 0
},
{
  questionEn: "What causes a sprinkler head to operate?",
  questionAr: "ما الذي يتسبب في تشغيل رأس الرشاش؟",
  optionsEn: [
    "Heat",
    "Smoke",
    "Fire alarm signal",
    "Water pressure"
  ],
  optionsAr: [
    "الحرارة",
    "الدخان",
    "إشارة الإنذار",
    "ضغط المياه"
  ],
  answer: 0
},
{
  questionEn: "What is the most common sprinkler system type?",
  questionAr: "ما هو أكثر أنواع أنظمة الرش شيوعاً؟",
  optionsEn: [
    "Wet Pipe System",
    "Dry Pipe System",
    "Deluge System",
    "Preaction System"
  ],
  optionsAr: [
    "النظام الرطب",
    "النظام الجاف",
    "نظام الغمر",
    "نظام ما قبل التشغيل"
  ],
  answer: 0
},
{
  questionEn: "In a wet pipe system, pipes are filled with:",
  questionAr: "في النظام الرطب تكون المواسير مملوءة بـ:",
  optionsEn: [
    "Water",
    "Air",
    "Foam",
    "Nitrogen"
  ],
  optionsAr: [
    "الماء",
    "الهواء",
    "الرغوة",
    "النيتروجين"
  ],
  answer: 0
},
{
  questionEn: "In a dry pipe system, pipes are filled with:",
  questionAr: "في النظام الجاف تكون المواسير مملوءة بـ:",
  optionsEn: [
    "Compressed Air",
    "Water",
    "Foam",
    "Steam"
  ],
  optionsAr: [
    "هواء مضغوط",
    "الماء",
    "الرغوة",
    "البخار"
  ],
  answer: 0
},
{
  questionEn: "Dry pipe systems are commonly used in:",
  questionAr: "تستخدم الأنظمة الجافة عادة في:",
  optionsEn: [
    "Freezing areas",
    "Kitchens",
    "Offices",
    "Pump rooms"
  ],
  optionsAr: [
    "المناطق المعرضة للتجمد",
    "المطابخ",
    "المكاتب",
    "غرف المضخات"
  ],
  answer: 0
},
{
  questionEn: "What is a preaction system?",
  questionAr: "ما هو نظام Preaction؟",
  optionsEn: [
    "Requires detection before water enters pipes",
    "Always full of water",
    "Foam system",
    "Manual system"
  ],
  optionsAr: [
    "يتطلب كشف الحريق قبل دخول الماء للمواسير",
    "مملوء بالماء دائماً",
    "نظام رغوي",
    "نظام يدوي"
  ],
  answer: 0
},
{
  questionEn: "Where are preaction systems commonly used?",
  questionAr: "أين يستخدم نظام Preaction عادة؟",
  optionsEn: [
    "Data centers",
    "Parking lots",
    "Pump rooms",
    "Water tanks"
  ],
  optionsAr: [
    "مراكز البيانات",
    "مواقف السيارات",
    "غرف المضخات",
    "خزانات المياه"
  ],
  answer: 0
},
{
  questionEn: "What is a deluge system?",
  questionAr: "ما هو نظام Deluge؟",
  optionsEn: [
    "All nozzles discharge simultaneously",
    "One sprinkler operates at a time",
    "Manual hose system",
    "Portable extinguisher system"
  ],
  optionsAr: [
    "تعمل جميع الفوهات في وقت واحد",
    "يعمل رشاش واحد فقط",
    "نظام خراطيم يدوي",
    "نظام طفايات متنقلة"
  ],
  answer: 0
},
{
  questionEn: "Deluge systems are commonly used in:",
  questionAr: "يستخدم نظام Deluge عادة في:",
  optionsEn: [
    "High hazard areas",
    "Residential buildings",
    "Schools",
    "Offices"
  ],
  optionsAr: [
    "المناطق عالية الخطورة",
    "المباني السكنية",
    "المدارس",
    "المكاتب"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a sprinkler deflector?",
  questionAr: "ما وظيفة ناشر المياه (Deflector)؟",
  optionsEn: [
    "Distribute water evenly",
    "Increase pressure",
    "Detect heat",
    "Stop water flow"
  ],
  optionsAr: [
    "توزيع المياه بشكل متساوٍ",
    "زيادة الضغط",
    "كشف الحرارة",
    "إيقاف تدفق المياه"
  ],
  answer: 0
},
{
  questionEn: "What does an upright sprinkler look like?",
  questionAr: "كيف يتم تركيب الرشاش Upright؟",
  optionsEn: [
    "Facing upward",
    "Facing downward",
    "Mounted on wall",
    "Mounted underground"
  ],
  optionsAr: [
    "متجه للأعلى",
    "متجه للأسفل",
    "مثبت على الجدار",
    "مدفون تحت الأرض"
  ],
  answer: 0
},
{
  questionEn: "What does a pendant sprinkler look like?",
  questionAr: "كيف يتم تركيب الرشاش Pendant؟",
  optionsEn: [
    "Facing downward",
    "Facing upward",
    "Wall mounted",
    "Floor mounted"
  ],
  optionsAr: [
    "متجه للأسفل",
    "متجه للأعلى",
    "مثبت على الجدار",
    "مثبت على الأرض"
  ],
  answer: 0
},
{
  questionEn: "What is a sidewall sprinkler?",
  questionAr: "ما هو رشاش Sidewall؟",
  optionsEn: [
    "Sprinkler mounted on a wall",
    "Sprinkler mounted underground",
    "Sprinkler in tank",
    "Portable sprinkler"
  ],
  optionsAr: [
    "رشاش يركب على الجدار",
    "رشاش يركب تحت الأرض",
    "رشاش داخل الخزان",
    "رشاش متنقل"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of an inspector's test valve?",
  questionAr: "ما وظيفة صمام الاختبار؟",
  optionsEn: [
    "Test sprinkler system operation",
    "Drain fuel",
    "Measure voltage",
    "Increase pressure"
  ],
  optionsAr: [
    "اختبار تشغيل نظام الرش",
    "تصريف الوقود",
    "قياس الجهد",
    "زيادة الضغط"
  ],
  answer: 0
},
{
  questionEn: "What does a flow switch indicate?",
  questionAr: "ماذا يشير مفتاح التدفق؟",
  optionsEn: [
    "Water movement in the system",
    "Low fuel level",
    "Pump temperature",
    "Valve size"
  ],
  optionsAr: [
    "حركة المياه داخل النظام",
    "انخفاض الوقود",
    "درجة حرارة المضخة",
    "حجم الصمام"
  ],
  answer: 0
},
{
  questionEn: "What is the function of a sprinkler alarm bell?",
  questionAr: "ما وظيفة جرس نظام الرش؟",
  optionsEn: [
    "Indicate water flow alarm",
    "Start fire pump",
    "Open valves",
    "Drain water"
  ],
  optionsAr: [
    "إصدار إنذار عند تدفق المياه",
    "تشغيل المضخة",
    "فتح الصمامات",
    "تصريف المياه"
  ],
  answer: 0
},
{
  questionEn: "What color bulb is commonly rated at 68°C?",
  questionAr: "ما لون البصيلة الحرارية المصنفة عند 68 درجة مئوية؟",
  optionsEn: [
    "Red",
    "Blue",
    "Green",
    "Black"
  ],
  optionsAr: [
    "أحمر",
    "أزرق",
    "أخضر",
    "أسود"
  ],
  answer: 0
},
{
  questionEn: "What happens when the sprinkler bulb breaks?",
  questionAr: "ماذا يحدث عند كسر البصيلة الحرارية؟",
  optionsEn: [
    "Water is discharged",
    "Pump stops",
    "Alarm resets",
    "Valve closes"
  ],
  optionsAr: [
    "تندفع المياه",
    "تتوقف المضخة",
    "يعاد ضبط الإنذار",
    "يغلق الصمام"
  ],
  answer: 0
},
{
  questionEn: "Why should sprinklers never be painted?",
  questionAr: "لماذا يجب عدم طلاء الرشاشات؟",
  optionsEn: [
    "It may affect operation",
    "It increases pressure",
    "It causes leaks",
    "It improves performance"
  ],
  optionsAr: [
    "قد يؤثر على عملها",
    "يزيد الضغط",
    "يسبب التسرب",
    "يحسن الأداء"
  ],
  answer: 0
},
{
  questionEn: "What is the primary purpose of a fire hydrant?",
  questionAr: "ما الغرض الرئيسي من الهيدرنت؟",
  optionsEn: [
    "Provide water for firefighting",
    "Store water",
    "Detect fire",
    "Drain water"
  ],
  optionsAr: [
    "توفير المياه للإطفاء",
    "تخزين المياه",
    "كشف الحريق",
    "تصريف المياه"
  ],
  answer: 0
},
{
  questionEn: "Where are fire hydrants usually installed?",
  questionAr: "أين يتم تركيب الهيدرنت عادة؟",
  optionsEn: [
    "Outside buildings",
    "Inside elevators",
    "Inside tanks",
    "Inside offices"
  ],
  optionsAr: [
    "خارج المباني",
    "داخل المصاعد",
    "داخل الخزانات",
    "داخل المكاتب"
  ],
  answer: 0
},
{
  questionEn: "What is a hose reel mainly used for?",
  questionAr: "فيما يستخدم الهوزريل بشكل رئيسي؟",
  optionsEn: [
    "First aid firefighting",
    "Pump testing",
    "Water storage",
    "Pressure measurement"
  ],
  optionsAr: [
    "المكافحة الأولية للحريق",
    "اختبار المضخات",
    "تخزين المياه",
    "قياس الضغط"
  ],
  answer: 0
},
{
  questionEn: "What is the typical hose reel hose diameter?",
  questionAr: "ما القطر الشائع لخرطوم الهوزريل؟",
  optionsEn: [
    "25 mm",
    "100 mm",
    "150 mm",
    "200 mm"
  ],
  optionsAr: [
    "25 مم",
    "100 مم",
    "150 مم",
    "200 مم"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a landing valve?",
  questionAr: "ما وظيفة محبس اللاندنج فالف؟",
  optionsEn: [
    "Provide water connection for firefighting hoses",
    "Measure pressure",
    "Detect flow",
    "Store water"
  ],
  optionsAr: [
    "توفير نقطة توصيل لخراطيم الإطفاء",
    "قياس الضغط",
    "كشف التدفق",
    "تخزين المياه"
  ],
  answer: 0
},
{
  questionEn: "Where are landing valves commonly installed?",
  questionAr: "أين يتم تركيب اللاندنج فالف عادة؟",
  optionsEn: [
    "Staircases",
    "Pump tanks",
    "Control panels",
    "Electrical rooms"
  ],
  optionsAr: [
    "السلالم",
    "خزانات المضخات",
    "لوحات التحكم",
    "غرف الكهرباء"
  ],
  answer: 0
},
{
  questionEn: "What is a breeching inlet used for?",
  questionAr: "فيما يستخدم الـ Breeching Inlet؟",
  optionsEn: [
    "Inject water into the system by fire trucks",
    "Drain water",
    "Measure flow",
    "Store foam"
  ],
  optionsAr: [
    "ضخ المياه للشبكة بواسطة الدفاع المدني",
    "تصريف المياه",
    "قياس التدفق",
    "تخزين الرغوة"
  ],
  answer: 0
},
{
  questionEn: "What does FDC stand for?",
  questionAr: "ماذا يعني اختصار FDC؟",
  optionsEn: [
    "Fire Department Connection",
    "Fire Detection Control",
    "Fire Drain Connection",
    "Flow Detection Controller"
  ],
  optionsAr: [
    "وصلة الدفاع المدني",
    "لوحة كشف الحريق",
    "وصلة تصريف الحريق",
    "وحدة كشف التدفق"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of an FDC?",
  questionAr: "ما وظيفة وصلة الدفاع المدني FDC؟",
  optionsEn: [
    "Supply additional water to the system",
    "Drain the system",
    "Detect alarms",
    "Control pumps"
  ],
  optionsAr: [
    "تزويد النظام بمياه إضافية",
    "تصريف النظام",
    "كشف الإنذارات",
    "التحكم بالمضخات"
  ],
  answer: 0
},
{
  questionEn: "What is usually connected to a landing valve?",
  questionAr: "ما الذي يتم توصيله عادة باللاندنج فالف؟",
  optionsEn: [
    "Fire hose",
    "Detector",
    "Pressure switch",
    "Flow switch"
  ],
  optionsAr: [
    "خرطوم إطفاء",
    "كاشف",
    "مفتاح ضغط",
    "مفتاح تدفق"
  ],
  answer: 0
},
{
  questionEn: "Why should hydrants remain accessible?",
  questionAr: "لماذا يجب أن يبقى الهيدرنت سهل الوصول؟",
  optionsEn: [
    "For emergency use",
    "For cleaning",
    "For inspection only",
    "For decoration"
  ],
  optionsAr: [
    "للاستخدام أثناء الطوارئ",
    "للتنظيف",
    "للفحص فقط",
    "للزينة"
  ],
  answer: 0
},
{
  questionEn: "What should not block a fire hydrant?",
  questionAr: "ما الذي يجب ألا يحجب الهيدرنت؟",
  optionsEn: [
    "Vehicles and materials",
    "Water",
    "Pipes",
    "Valves"
  ],
  optionsAr: [
    "السيارات والمواد",
    "الماء",
    "المواسير",
    "المحابس"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a hose cabinet?",
  questionAr: "ما وظيفة صندوق الحريق؟",
  optionsEn: [
    "Protect firefighting equipment",
    "Store electrical tools",
    "Store fuel",
    "Control pumps"
  ],
  optionsAr: [
    "حماية معدات الإطفاء",
    "تخزين الأدوات الكهربائية",
    "تخزين الوقود",
    "التحكم بالمضخات"
  ],
  answer: 0
},
{
  questionEn: "What equipment is commonly found inside a hose cabinet?",
  questionAr: "ما المعدات الموجودة عادة داخل صندوق الحريق؟",
  optionsEn: [
    "Hose reel and valve",
    "Fire pump",
    "Generator",
    "Smoke detector"
  ],
  optionsAr: [
    "هوزريل ومحبس",
    "مضخة حريق",
    "مولد كهربائي",
    "كاشف دخان"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a nozzle?",
  questionAr: "ما وظيفة فوهة الإطفاء؟",
  optionsEn: [
    "Direct water stream",
    "Increase tank capacity",
    "Detect fire",
    "Store pressure"
  ],
  optionsAr: [
    "توجيه المياه",
    "زيادة سعة الخزان",
    "كشف الحريق",
    "تخزين الضغط"
  ],
  answer: 0
},
{
  questionEn: "What is fog spray mainly used for?",
  questionAr: "فيما يستخدم الرش الضبابي بشكل أساسي؟",
  optionsEn: [
    "Cooling and protection",
    "Fuel transfer",
    "Pipe testing",
    "Air ventilation"
  ],
  optionsAr: [
    "التبريد والحماية",
    "نقل الوقود",
    "اختبار المواسير",
    "التهوية"
  ],
  answer: 0
},
{
  questionEn: "What is straight stream mainly used for?",
  questionAr: "فيما يستخدم التيار المستقيم للمياه؟",
  optionsEn: [
    "Long distance firefighting",
    "Pipe cleaning",
    "Tank filling",
    "Detector testing"
  ],
  optionsAr: [
    "الإطفاء لمسافات طويلة",
    "تنظيف المواسير",
    "ملء الخزانات",
    "اختبار الكواشف"
  ],
  answer: 0
},
{
  questionEn: "Why are hose reels inspected regularly?",
  questionAr: "لماذا يتم فحص الهوزريل بشكل دوري؟",
  optionsEn: [
    "Ensure readiness",
    "Reduce pressure",
    "Increase water storage",
    "Improve appearance"
  ],
  optionsAr: [
    "للتأكد من الجاهزية",
    "لتقليل الضغط",
    "لزيادة التخزين",
    "لتحسين المظهر"
  ],
  answer: 0
},
{
  questionEn: "What should be checked on a fire hose?",
  questionAr: "ما الذي يجب فحصه في خرطوم الإطفاء؟",
  optionsEn: [
    "Leaks and damage",
    "Paint color",
    "Temperature",
    "Voltage"
  ],
  optionsAr: [
    "التسربات والتلف",
    "لون الطلاء",
    "درجة الحرارة",
    "الجهد الكهربائي"
  ],
  answer: 0
},
{
  questionEn: "Why is periodic hydrant testing important?",
  questionAr: "لماذا يعد اختبار الهيدرنت دورياً أمراً مهماً؟",
  optionsEn: [
    "Verify water flow and pressure",
    "Reduce water level",
    "Detect smoke",
    "Test batteries"
  ],
  optionsAr: [
    "التحقق من التدفق والضغط",
    "خفض منسوب المياه",
    "كشف الدخان",
    "اختبار البطاريات"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a fire pump?",
  questionAr: "ما الغرض من مضخة الحريق؟",
  optionsEn: [
    "Increase water pressure",
    "Store water",
    "Detect fire",
    "Drain water"
  ],
  optionsAr: [
    "زيادة ضغط المياه",
    "تخزين المياه",
    "كشف الحريق",
    "تصريف المياه"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a jockey pump?",
  questionAr: "ما وظيفة مضخة الجاكي؟",
  optionsEn: [
    "Maintain system pressure",
    "Fight fire directly",
    "Fill water tank",
    "Drain pipes"
  ],
  optionsAr: [
    "الحفاظ على ضغط النظام",
    "إطفاء الحريق مباشرة",
    "ملء الخزان",
    "تصريف المواسير"
  ],
  answer: 0
},
{
  questionEn: "When does the jockey pump normally start?",
  questionAr: "متى تعمل مضخة الجاكي عادة؟",
  optionsEn: [
    "Small pressure drop",
    "Major fire",
    "Power failure",
    "Tank overflow"
  ],
  optionsAr: [
    "عند انخفاض بسيط في الضغط",
    "عند حريق كبير",
    "عند انقطاع الكهرباء",
    "عند امتلاء الخزان"
  ],
  answer: 0
},
{
  questionEn: "What starts the main fire pump?",
  questionAr: "ما الذي يؤدي إلى تشغيل مضخة الحريق الرئيسية؟",
  optionsEn: [
    "Significant pressure drop",
    "Smoke detector",
    "Heat detector",
    "Water tank level"
  ],
  optionsAr: [
    "انخفاض كبير في الضغط",
    "كاشف الدخان",
    "كاشف الحرارة",
    "منسوب الخزان"
  ],
  answer: 0
},
{
  questionEn: "Which type of motor can drive a fire pump?",
  questionAr: "أي نوع من المحركات يمكنه تشغيل مضخة الحريق؟",
  optionsEn: [
    "Electric motor",
    "Fan motor",
    "Servo motor",
    "Stepper motor"
  ],
  optionsAr: [
    "محرك كهربائي",
    "محرك مروحة",
    "محرك سيرفو",
    "محرك خطوي"
  ],
  answer: 0
},
{
  questionEn: "What fuel is commonly used in diesel fire pumps?",
  questionAr: "ما الوقود المستخدم عادة في مضخات الديزل؟",
  optionsEn: [
    "Diesel",
    "Gasoline",
    "Kerosene",
    "LPG"
  ],
  optionsAr: [
    "الديزل",
    "البنزين",
    "الكيروسين",
    "الغاز المسال"
  ],
  answer: 0
},
{
  questionEn: "Why is a diesel fire pump useful?",
  questionAr: "لماذا تعتبر مضخة الديزل مهمة؟",
  optionsEn: [
    "Works during power failure",
    "Uses less water",
    "Needs no maintenance",
    "Reduces pressure"
  ],
  optionsAr: [
    "تعمل عند انقطاع الكهرباء",
    "تستهلك ماء أقل",
    "لا تحتاج صيانة",
    "تقلل الضغط"
  ],
  answer: 0
},
{
  questionEn: "What is churn test?",
  questionAr: "ما هو اختبار Churn؟",
  optionsEn: [
    "Pump test without water flow",
    "Flow switch test",
    "Hydrant test",
    "Tank leakage test"
  ],
  optionsAr: [
    "اختبار المضخة بدون تدفق مياه",
    "اختبار مفتاح التدفق",
    "اختبار الهيدرنت",
    "اختبار تسرب الخزان"
  ],
  answer: 0
},
{
  questionEn: "What is the purpose of a flow test?",
  questionAr: "ما الهدف من اختبار التدفق؟",
  optionsEn: [
    "Verify pump performance",
    "Test detectors",
    "Measure fuel level",
    "Check lighting"
  ],
  optionsAr: [
    "التحقق من أداء المضخة",
    "اختبار الكواشف",
    "قياس مستوى الوقود",
    "فحص الإضاءة"
  ],
  answer: 0
},
{
  questionEn: "What does a fire pump controller do?",
  questionAr: "ما وظيفة لوحة تحكم المضخة؟",
  optionsEn: [
    "Start and monitor the pump",
    "Store water",
    "Detect smoke",
    "Control sprinklers"
  ],
  optionsAr: [
    "تشغيل ومراقبة المضخة",
    "تخزين المياه",
    "كشف الدخان",
    "التحكم بالرشاشات"
  ],
  answer: 0
},
{
  questionEn: "What does Pump Running indicate?",
  questionAr: "ماذا تعني إشارة Pump Running؟",
  optionsEn: [
    "Pump is operating",
    "Pump is faulty",
    "Pump is disconnected",
    "Tank is empty"
  ],
  optionsAr: [
    "المضخة تعمل",
    "المضخة معطلة",
    "المضخة مفصولة",
    "الخزان فارغ"
  ],
  answer: 0
},
{
  questionEn: "What does Pump Failure indicate?",
  questionAr: "ماذا تعني إشارة Pump Failure؟",
  optionsEn: [
    "Pump malfunction",
    "Normal operation",
    "High pressure",
    "Low fuel only"
  ],
  optionsAr: [
    "عطل في المضخة",
    "تشغيل طبيعي",
    "ضغط مرتفع",
    "انخفاض الوقود فقط"
  ],
  answer: 0
},
{
  questionEn: "What does Low Suction Pressure mean?",
  questionAr: "ماذا يعني Low Suction Pressure؟",
  optionsEn: [
    "Low inlet water pressure",
    "High outlet pressure",
    "Full tank",
    "High fuel level"
  ],
  optionsAr: [
    "انخفاض ضغط المياه الداخلة",
    "ارتفاع ضغط المخرج",
    "امتلاء الخزان",
    "ارتفاع مستوى الوقود"
  ],
  answer: 0
},
{
  questionEn: "Why are fire pump batteries important?",
  questionAr: "لماذا تعتبر بطاريات مضخة الديزل مهمة؟",
  optionsEn: [
    "To start the engine",
    "To increase pressure",
    "To store water",
    "To cool the pump"
  ],
  optionsAr: [
    "لتشغيل المحرك",
    "لزيادة الضغط",
    "لتخزين المياه",
    "لتبريد المضخة"
  ],
  answer: 0
},
{
  questionEn: "How often should fire pumps be tested?",
  questionAr: "كم مرة يجب اختبار مضخات الحريق؟",
  optionsEn: [
    "Weekly",
    "Every 5 years",
    "Only after a fire",
    "Once in a lifetime"
  ],
  optionsAr: [
    "أسبوعياً",
    "كل 5 سنوات",
    "فقط بعد الحريق",
    "مرة واحدة فقط"
  ],
  answer: 0
},
{
  questionEn: "What should be checked in a diesel fire pump?",
  questionAr: "ما الذي يجب فحصه في مضخة الديزل؟",
  optionsEn: [
    "Fuel, oil and batteries",
    "Paint color only",
    "Building height",
    "Room furniture"
  ],
  optionsAr: [
    "الوقود والزيت والبطاريات",
    "لون الطلاء فقط",
    "ارتفاع المبنى",
    "أثاث الغرفة"
  ],
  answer: 0
},
{
  questionEn: "What is a common cause of low fire system pressure?",
  questionAr: "ما السبب الشائع لانخفاض ضغط النظام؟",
  optionsEn: [
    "Water leakage",
    "High temperature",
    "Bright lighting",
    "Clean pipes"
  ],
  optionsAr: [
    "تسرب المياه",
    "ارتفاع الحرارة",
    "الإضاءة الساطعة",
    "نظافة المواسير"
  ],
  answer: 0
},
{
  questionEn: "Why should the pump room be clean?",
  questionAr: "لماذا يجب أن تكون غرفة المضخات نظيفة؟",
  optionsEn: [
    "Ensure safe operation",
    "Improve appearance only",
    "Reduce water flow",
    "Increase humidity"
  ],
  optionsAr: [
    "لضمان التشغيل الآمن",
    "لتحسين المظهر فقط",
    "لتقليل التدفق",
    "لزيادة الرطوبة"
  ],
  answer: 0
},
{
  questionEn: "What should be available in the fire pump room?",
  questionAr: "ما الذي يجب أن يتوفر في غرفة المضخات؟",
  optionsEn: [
    "Adequate ventilation",
    "Kitchen equipment",
    "Office desks",
    "Storage boxes"
  ],
  optionsAr: [
    "تهوية كافية",
    "معدات مطبخ",
    "مكاتب",
    "صناديق تخزين"
  ],
  answer: 0
},
{
  questionEn: "What is the goal of preventive maintenance?",
  questionAr: "ما الهدف من الصيانة الوقائية؟",
  optionsEn: [
    "Prevent failures before they occur",
    "Increase water consumption",
    "Reduce equipment life",
    "Stop inspections"
  ],
  optionsAr: [
    "منع الأعطال قبل حدوثها",
    "زيادة استهلاك المياه",
    "تقليل عمر المعدات",
    "إيقاف الفحوصات"
  ],
  answer: 0
},
];