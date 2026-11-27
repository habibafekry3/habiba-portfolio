window.PROJECTS = [
  { id:"qabas", githubUrl:"", category:"mobile", icon:"⠿", accent:"#A78BFA", name:{en:"Qabas — Braille Reader",ar:"قبس — قارئ برايل"}, type:{en:"Assistive Technology",ar:"تقنيات مساعدة"}, status:{en:"In development",ar:"قيد التطوير"}, description:{en:"An assistive mobile application for teachers and families of visually impaired students, with tools to capture, import, preview, and enhance handwritten Braille documents.",ar:"تطبيق جوال مساعد للمعلمين وأسر الطلاب ذوي الإعاقة البصرية، يوفّر أدوات لالتقاط مستندات برايل المكتوبة بخط اليد واستيرادها ومعاينتها وتحسينها."}, details:{en:"My implemented work includes camera capture, gallery and file import, PDF page preview and navigation, and image contrast enhancement. The AI recognition model is being developed separately by the AI team and is planned for API integration.",ar:"يشمل عملي المنفذ التقاط الصور بالكاميرا، والاستيراد من المعرض والملفات، ومعاينة صفحات PDF والتنقل بينها، وتحسين تباين الصور. يعمل فريق الذكاء الاصطناعي على تطوير نموذج التعرف بشكل منفصل، ومن المخطط ربطه عبر API."}, tags:["Flutter","Dart","Image Processing","PDF Handling"], filters:["mobile"] },
  { id:"streetbite", githubUrl:"https://github.com/habibafekry3/Street-Bite-", category:"mobile", icon:"⌁", accent:"#A78BFA", name:{en:"StreetBite",ar:"ستريت بايت"}, type:{en:"Food Delivery",ar:"توصيل الطعام"}, status:{en:"In development",ar:"قيد التطوير"}, description:{en:"A Flutter food delivery application with Firebase integration and a structured architecture.",ar:"تطبيق لتوصيل الطعام باستخدام Flutter وتكامل Firebase وبنية منظمة."}, details:{en:"Features include authentication, product browsing, favorites, cart, orders, profile, nearby vendors map, Arabic and English localization, and light and dark themes.",ar:"يتضمن تسجيل الدخول وتصفح المنتجات والمفضلة والسلة والطلبات والملف الشخصي وخريطة المتاجر القريبة، مع دعم العربية والإنجليزية والمظهرين الفاتح والداكن."}, tags:["Flutter","Dart","Firebase","Firestore","BLoC/Cubit","Dio","SharedPreferences","EasyLocalization"], filters:["mobile","firebase"] },
  { id:"connectme", githubUrl:"https://github.com/habibafekry3/Connect-Me-Community-App", category:"mobile", icon:"◎", accent:"#C4B5FD", name:{en:"ConnectMe",ar:"كونكت مي"}, type:{en:"Social / Community",ar:"مجتمع وتواصل"}, status:{en:"In development",ar:"قيد التطوير"}, description:{en:"A Flutter community application focused on connecting users and sharing posts.",ar:"تطبيق مجتمعي باستخدام Flutter يركز على ربط المستخدمين ومشاركة المنشورات."}, details:{en:"Development areas include Firebase Authentication, Firestore posts, user profiles, location-based features, camera integration, and biometric authentication.",ar:"تشمل مجالات التطوير مصادقة Firebase ومنشورات Firestore وملفات المستخدمين والميزات المعتمدة على الموقع وتكامل الكاميرا والمصادقة البيومترية."}, tags:["Flutter","Dart","Firebase","Firestore","BLoC/Cubit","GetIt"], filters:["mobile","firebase"] },
  { id:"floraste", githubUrl:"https://github.com/habibafekry3/Floraste", category:"mobile", icon:"✿", accent:"#8B5CF6", name:{en:"Floraste",ar:"فلوراست"}, type:{en:"E-commerce",ar:"تجارة إلكترونية"}, status:{en:"Completed",ar:"مكتمل"}, description:{en:"A Flutter shopping application featuring localized interfaces and form validation.",ar:"تطبيق تسوق باستخدام Flutter بواجهات متعددة اللغات والتحقق من النماذج."}, details:{en:"Development areas included sign-up, home and shopping screens, Arabic and English localization, form validation, and asset management.",ar:"شملت مجالات التطوير التسجيل وشاشات الرئيسية والتسوق والتعريب بالعربية والإنجليزية والتحقق من النماذج وإدارة الأصول."}, tags:["Flutter","Dart","EasyLocalization"], filters:["mobile"] },
  { id:"firebase-mini", githubUrl:"", category:"firebase", icon:"◈", accent:"#A78BFA", name:{en:"Firebase Mini Project",ar:"مشروع Firebase مصغر"}, type:{en:"Firebase / Authentication",ar:"Firebase / المصادقة"}, status:{en:"Completed",ar:"مكتمل"}, description:{en:"A mini Flutter project demonstrating authentication and user profile management using Firebase.",ar:"مشروع Flutter مصغر يوضح المصادقة وإدارة ملفات المستخدمين باستخدام Firebase."}, details:{en:"Includes email and password authentication, user profile data, Cloud Firestore integration, and Firestore security rules.",ar:"يتضمن المصادقة بالبريد الإلكتروني وكلمة المرور وبيانات الملف الشخصي وتكامل Cloud Firestore وقواعد أمان Firestore."}, tags:["Flutter","Firebase Auth","Cloud Firestore"], filters:["mobile","firebase","learning"] },
  { id:"counter", githubUrl:"", category:"learning", icon:"＋", accent:"#C4B5FD", name:{en:"Counter App",ar:"تطبيق العداد"}, type:{en:"State Management",ar:"إدارة الحالة"}, status:{en:"Completed",ar:"مكتمل"}, description:{en:"A Flutter practice project focused on counter functionality and understanding BLoC/Cubit state management.",ar:"مشروع تدريبي باستخدام Flutter يركز على وظيفة العداد وفهم إدارة الحالة باستخدام BLoC/Cubit."}, details:{en:"A focused learning project for practicing state management concepts with BLoC and Cubit.",ar:"مشروع تعليمي يركز على التدريب على مفاهيم إدارة الحالة باستخدام BLoC وCubit."}, tags:["Flutter","Dart","BLoC","Cubit"], filters:["mobile","learning"] },
  { id:"smart-cart", githubUrl:"", category:"learning", icon:"⌑", accent:"#8B5CF6", name:{en:"Smart Cart",ar:"سمارت كارت"}, type:{en:"Flutter Application",ar:"تطبيق Flutter"}, status:{en:"Learning phases completed",ar:"اكتملت مراحل التعلم"}, description:{en:"A Flutter learning project developed through an incremental implementation process.",ar:"مشروع تعلم باستخدام Flutter تم تطويره عبر التنفيذ التدريجي."}, details:{en:"An incremental learning project built in phases while practicing Flutter application development.",ar:"مشروع تعليمي تدريجي تم بناؤه على مراحل للتدرب على تطوير تطبيقات Flutter."}, tags:["Flutter","Dart"], filters:["mobile","learning"] }
];

// Project presentation data. Add only real, optimized screenshot paths here.
window.PROJECTS.forEach(project => { if (!Array.isArray(project.screenshots)) project.screenshots = []; });
const projectScreenshot = (src, en, ar) => ({ src, alt: { en, ar }, caption: { en, ar } });
window.PROJECTS.find(project => project.id === "floraste").screenshots = [
  projectScreenshot("assets/images/projects/floraste/sign-up.jpg", "Floraste sign-up screen", "شاشة إنشاء الحساب في فلوراست"),
  projectScreenshot("assets/images/projects/floraste/home.jpg", "Floraste home screen", "الشاشة الرئيسية في فلوراست"),
  projectScreenshot("assets/images/projects/floraste/shopping.jpg", "Floraste shopping screen", "شاشة التسوق في فلوراست")
];
window.PROJECTS.find(project => project.id === "connectme").screenshots = [
  projectScreenshot("assets/images/projects/connectme/authentication.jpg", "ConnectMe authentication screen", "شاشة تسجيل الدخول في كونكت مي"),
  projectScreenshot("assets/images/projects/connectme/home-feed.jpg", "ConnectMe community home feed", "خلاصة المجتمع الرئيسية في كونكت مي"),
  projectScreenshot("assets/images/projects/connectme/user-profile.jpg", "ConnectMe user profile", "الملف الشخصي للمستخدم في كونكت مي"),
  projectScreenshot("assets/images/projects/connectme/create-post.jpg", "ConnectMe create-post dialog", "نافذة إنشاء منشور في كونكت مي"),
  projectScreenshot("assets/images/projects/connectme/community-map.jpg", "ConnectMe community map", "خريطة المجتمع في كونكت مي")
];
window.PROJECTS.find(project => project.id === "streetbite").screenshots = [
  projectScreenshot("assets/images/projects/streetbite/authentication.jpg", "StreetBite sign-in screen", "شاشة تسجيل الدخول في ستريت بايت"),
  projectScreenshot("assets/images/projects/streetbite/sign-up.jpg", "StreetBite sign-up screen", "شاشة إنشاء الحساب في ستريت بايت"),
  projectScreenshot("assets/images/projects/streetbite/home.jpg", "StreetBite home screen", "الشاشة الرئيسية في ستريت بايت"),
  projectScreenshot("assets/images/projects/streetbite/favorites.jpg", "StreetBite favorites screen", "شاشة المفضلة في ستريت بايت"),
  projectScreenshot("assets/images/projects/streetbite/cart.jpg", "StreetBite cart screen", "شاشة سلة التسوق في ستريت بايت"),
  projectScreenshot("assets/images/projects/streetbite/orders.jpg", "StreetBite orders screen", "شاشة الطلبات في ستريت بايت"),
  projectScreenshot("assets/images/projects/streetbite/profile.jpg", "StreetBite profile screen", "شاشة الملف الشخصي في ستريت بايت"),
  projectScreenshot("assets/images/projects/streetbite/vendors.jpg", "StreetBite vendors map", "خريطة المتاجر في ستريت بايت"),
  projectScreenshot("assets/images/projects/streetbite/home-arabic.jpg", "StreetBite home screen in Arabic", "الشاشة الرئيسية في ستريت بايت باللغة العربية"),
  projectScreenshot("assets/images/projects/streetbite/home-dark.jpg", "StreetBite home screen in dark theme", "الشاشة الرئيسية في ستريت بايت بالمظهر الداكن")
];
Object.assign(window.PROJECTS.find(project => project.id === "qabas"), {
  featureHeading: { en: "Implemented Functionality", ar: "الوظائف المنفذة" },
  features: {
    en: ["Camera-based document capture", "Gallery image selection", "Import supported PDF and image files", "PDF page preview and navigation", "Image enhancement and contrast processing"],
    ar: ["التقاط المستندات بالكاميرا", "اختيار الصور من المعرض", "استيراد ملفات PDF والصور المدعومة", "معاينة صفحات PDF والتنقل بينها", "تحسين الصور ومعالجة التباين"]
  },
  expectedResult: {
    en: "Make Braille documents more accessible by helping sighted teachers and families understand their content through Arabic text.",
    ar: "إتاحة مستندات برايل بشكل أكبر عبر مساعدة المعلمين والأسر المبصرين على فهم محتواها من خلال نص عربي."
  },
  plannedTags: { en: ["REST API integration (planned)"], ar: ["تكامل REST API (مخطط)"] },
notes: { en: "The AI recognition model is being developed separately by the AI team and is planned to be integrated through an API.", ar: "يعمل فريق الذكاء الاصطناعي على تطوير نموذج التعرف بشكل منفصل، ومن المخطط دمجه عبر واجهة API." }
});
Object.assign(window.PROJECTS.find(project => project.id === "streetbite"), {
  featureHeading: { en: "Features", ar: "الخصائص" },
  features: {
    en: ["Authentication", "Food and product browsing", "Favorites and cart", "Orders and user profile", "Nearby vendors map", "Arabic and English localization", "Light and dark themes"],
    ar: ["المصادقة", "تصفح الأطعمة والمنتجات", "المفضلة وسلة التسوق", "الطلبات والملف الشخصي", "خريطة المتاجر القريبة", "دعم العربية والإنجليزية", "المظهران الفاتح والداكن"]
  },
  expectedResult: {
    en: "Provide users with a convenient and organized food browsing and ordering experience.",
    ar: "توفير تجربة مريحة ومنظمة لتصفح الطعام وإتمام الطلبات."
  }
});
Object.assign(window.PROJECTS.find(project => project.id === "connectme"), {
  featureHeading: { en: "Development Focus", ar: "محاور التطوير" },
  features: {
    en: ["Firebase Authentication", "Firestore posts", "User profiles", "Location-based features", "Camera integration", "Biometric authentication"],
    ar: ["مصادقة Firebase", "منشورات Firestore", "ملفات المستخدمين", "خصائص مرتبطة بالموقع", "تكامل الكاميرا", "المصادقة البيومترية"]
  },
  expectedResult: {
    en: "Create a structured digital space where community members can connect, share posts, and interact.",
    ar: "إنشاء مساحة رقمية منظمة تتيح لأفراد المجتمع التواصل ومشاركة المنشورات والتفاعل."
  }
});
Object.assign(window.PROJECTS.find(project => project.id === "floraste"), {
  featureHeading: { en: "Project Scope", ar: "نطاق المشروع" },
  features: {
    en: ["Sign-up flow", "Home and shopping screens", "English and Arabic localization", "Form validation", "Asset management"],
    ar: ["مسار إنشاء الحساب", "شاشات الرئيسية والتسوق", "دعم الإنجليزية والعربية", "التحقق من النماذج", "إدارة الأصول"]
  },
  expectedResult: {
    en: "Provide a simple and visually organized shopping experience for browsing and exploring flowers.",
    ar: "تقديم تجربة تسوق بسيطة ومنظمة بصريًا لتصفح الزهور واستكشافها."
  }
});
