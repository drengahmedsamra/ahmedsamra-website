/**
 * Modular Data Layer for ahmedsamra.com
 * Edit this file to add new YouTube videos, graduation photos, testimonials,
 * or update bilingual copy without touching HTML or CSS.
 */

export const SITE_CONFIG = {
  brandName: {
    ar: 'المهندس أحمد سمرة',
    en: 'Eng. Ahmed Samra'
  },
  domain: 'https://ahmedsamra.com',
  email: 'admin@ahmedsamra.com',
  formEmailTarget: 'drahmedsamra@gmail.com',
  // Optional: paste your free Web3Forms access key from https://web3forms.com to enable silent inbox delivery alongside instant WhatsApp opening.
  web3formsAccessKey: '',
  phoneDisplay: '01007031009',
  phoneIntl: '+201007031009',
  whatsappNumber: '201007031009',
  academyUrl: 'https://gsm-academy.com',
  academyPhone: '01011822931',
  socials: {
    youtube: 'https://youtube.com/c/ahmedsamra1',
    facebook: 'https://www.facebook.com/drahmedsamra',
    instagram: 'https://www.instagram.com/ahmedsamra_official',
    tiktok: 'https://www.tiktok.com/@eng_ahmedsamra',
    linkedin: 'https://www.linkedin.com/in/engahmedsamra',
    whatsapp: 'https://wa.me/201007031009'
  },
  academySocials: {
    website: 'https://gsm-academy.com',
    youtube: 'https://www.youtube.com/@gsmacademy3495',
    facebook: 'https://www.facebook.com/gsmacademy/',
    instagram: 'https://instagram.com/gsmacdemy'
  }
};

export const VIDEOS = {
  electronics: [
    {
      num: '01',
      id: 'IoxtQ_kmK-o',
      titleAr: 'أساسيات الإلكترونيات من الصفر في 6 دقائق',
      titleEn: 'Electronics Basics from Scratch in 6 Minutes',
      descAr: 'شرح قانون أوم والفولت والتيار ببساطة.',
      descEn: "Simple explanation of Ohm's Law, Voltage, and Current."
    },
    {
      num: '02',
      id: 'n5HfTjrEQRY',
      titleAr: 'المقاومة الكهربية في 6 دقائق',
      titleEn: 'Electrical Resistance in 6 Minutes',
      descAr: 'شرح المقاومة الكهربية وأهم المفاهيم المرتبطة بها.',
      descEn: 'Understanding electrical resistance and its core concepts.'
    },
    {
      num: '03',
      id: 'Dlv2_CzXjoY',
      titleAr: 'توصيل المقاومات توالي وتوازي',
      titleEn: 'Series & Parallel Resistors Connection',
      descAr: 'شرح مجزئ الجهد Voltage Divider.',
      descEn: 'Practical explanation of Voltage Divider circuits.'
    },
    {
      num: '04',
      id: 'HjTB-bpA4Fs',
      titleAr: 'افهم الدايود في 3 دقائق',
      titleEn: 'Understand the Diode in 3 Minutes',
      descAr: 'شرح مبسط لفكرة عمل الدايود.',
      descEn: 'Clear introduction to how a diode works in real circuits.'
    },
    {
      num: '05',
      id: 'UK744C6VOcM',
      titleAr: 'افهم الزينر دايود صح',
      titleEn: 'Understand the Zener Diode Properly',
      descAr: 'شرح مبسط لعمل Zener Diode.',
      descEn: 'How Zener Diodes regulate voltage and protect circuits.'
    },
    {
      num: '06',
      id: 'gIiHUM99Zto',
      titleAr: 'اصنع مشروع Smart Home بالمايكروكنترولر',
      titleEn: 'Build a Smart Home Project with Microcontroller',
      descAr: 'مشروع عملي لتطبيق الإلكترونيات والأنظمة المدمجة.',
      descEn: 'Hands-on embedded systems & smart home automation project.'
    },
    {
      num: '07',
      id: 'jT-w5uGq9aw',
      titleAr: 'افهم الترانزستور صح في 3 دقائق',
      titleEn: 'Understand the Transistor in 3 Minutes',
      descAr: 'شرح أساسيات Transistor.',
      descEn: 'Core fundamentals of transistors as switches and amplifiers.'
    },
    {
      num: '08',
      id: 'IJP_Pz9wOp4',
      titleAr: 'شرح الـ Op-Amp ببساطة',
      titleEn: 'Op-Amp Explained Simply',
      descAr: 'المقارن العملياتي وتطبيقاته العملية.',
      descEn: 'Operational amplifiers and their practical real-world applications.'
    },
    {
      num: '09',
      id: 'ZdPOsGy6PVs',
      titleAr: 'شرح آيسي 555 Timer ببساطة',
      titleEn: '555 Timer IC Explained Simply',
      descAr: 'التصميم الداخلي وفكرة العمل.',
      descEn: 'Internal architecture and working principle of the 555 Timer.'
    }
  ],
  mobile: [
    {
      num: '01',
      id: 'qc2NcbTtMUs',
      titleAr: 'تعلم صيانة الموبايل عملي من الصفر للاحتراف',
      titleEn: 'Learn Practical Mobile Maintenance from Scratch to Pro',
      descAr: 'التعريف بالكورس والبرنامج التدريبي بأكاديمية GSM.',
      descEn: 'Overview of the practical mobile repair diploma at GSM Academy.'
    },
    {
      num: '02',
      id: 'CDzGg6q3cQY',
      titleAr: 'أهم أجهزة وعدة صيانة الموبايل Hardware',
      titleEn: 'Essential Mobile Hardware Maintenance Tools & Equipment',
      descAr: 'الأجهزة والأدوات المستخدمة في صيانة الموبايل واستخداماتها.',
      descEn: 'Key diagnostic tools, soldering stations, and power supplies used in repair.'
    },
    {
      num: '03',
      id: 'WzkFhp4_4m8',
      titleAr: 'أسرار بوردة الموبايل',
      titleEn: 'Mobile Motherboard Secrets',
      descAr: 'كيفية تمييز الـICs والمكونات الإلكترونية الصغيرة بمجرد النظر.',
      descEn: 'How to visually identify ICs and SMD components on mobile motherboards.'
    },
    {
      num: '04',
      id: 'CircvrxAW_w',
      titleAr: 'الطريقة الصحيحة لقياس ملف الإضاءة Coil',
      titleEn: 'The Right Way to Measure a Backlight Coil',
      descAr: 'شرح عملي باستخدام LCR Meter.',
      descEn: 'Hands-on diagnostic measurement using an LCR Meter.'
    }
  ],
  testimonials: [
    {
      num: '01',
      id: '3Qf5RxJ28zI',
      titleAr: 'آراء المشتركين في كورسات الإلكترونيات وصيانة الموبايل',
      titleEn: 'Student Reviews: Electronics & Mobile Maintenance Courses',
      descAr: 'تجارب حقيقية لطلاب وخريجي أكاديمية GSM مع المهندس أحمد سمرة.',
      descEn: 'Real feedback from GSM Academy trainees with Eng. Ahmed Samra.',
      isShort: false
    },
    {
      num: '02',
      id: 'zFmUwF3Bj3M',
      titleAr: 'تجارب وآراء الخريجين',
      titleEn: 'Graduates Experiences & Testimonials',
      descAr: 'انطباعات المتدربين حول التدريب العملي والتأهيل لسوق العمل.',
      descEn: 'Graduates sharing how practical lab training prepared them for the market.',
      isShort: false
    },
    {
      num: '03',
      id: 'L7IHU62fipY',
      titleAr: 'آراء خريجي كورس صيانة الموبايل والإلكترونيات',
      titleEn: 'Mobile Maintenance & Electronics Graduates Feedback',
      descAr: 'شهادات المتدربين بعد الانتهاء من الدبلومة العملية.',
      descEn: 'Trainee reflections after completing the hands-on diploma.',
      isShort: false
    },
    {
      num: '04',
      id: 'badv18nlrE0',
      titleAr: 'Graduate Testimonial – YouTube Short',
      titleEn: 'Graduate Testimonial – YouTube Short',
      descAr: 'مقطع قصير يوثق رأي أحد خريجي برامجنا التدريبية.',
      descEn: 'Quick video testimonial from one of our program graduates.',
      isShort: true
    },
    {
      num: '05',
      id: 'ZeMFDjVUk7o',
      titleAr: 'Graduate Testimonial – YouTube Short',
      titleEn: 'Graduate Testimonial – YouTube Short',
      descAr: 'قصة نجاح سريعة لأحد المتدربين في التدريب العملي.',
      descEn: 'Short success spotlight from a practical training graduate.',
      isShort: true
    }
  ]
};

export const WRITTEN_REVIEWS = [
  {
    nameAr: 'م. حسام البدري',
    nameEn: 'Eng. Hossam El-Badry',
    roleAr: 'خريج كورس الإلكترونيات العملية',
    roleEn: 'Practical Electronics Graduate',
    quoteAr: 'أقوى كورس إلكترونيات في مصر بدون مبالغة، المهندس أحمد سمرة بيشرح طريقة عمل العناصر الإلكترونية والترانزستور والموسفيت بأسلوب عملي عمري ما فهمته كده في الكلية.',
    quoteEn: 'Without exaggeration, the strongest electronics course in Egypt. Eng. Ahmed Samra explains components, transistors, and MOSFETs with a practical clarity I never experienced even in university.'
  },
  {
    nameAr: 'صبحي سعيد',
    nameEn: 'Sobhy Saeed',
    roleAr: 'خريج دبلومة صيانة الموبايل',
    roleEn: 'Mobile Maintenance Graduate',
    quoteAr: 'طاقم العمل كفاءته عالية جداً والشرح جميل ومبسط. حددت أعطال وركبت شاشات وتاتشات خلال الدراسة، والمهندس أحمد سمرة لا يُقارن بغيره، مخ عبقري ومحترم وذوق.',
    quoteEn: 'Highly skilled team and simplified teaching. I diagnosed faults and replaced screens during the course itself. Eng. Ahmed Samra is unmatched — brilliant mind and great character.'
  },
  {
    nameAr: 'محمد الألفي',
    nameEn: 'Mohamed El-Alfy',
    roleAr: 'متدرب صيانة المحمول',
    roleEn: 'Mobile Maintenance Trainee',
    quoteAr: 'دا تاني كورس صيانة محمول أحضره، فرق السما من الأرض. عندكم حسيت إني بفهم بجد وحسيت إن مفيش مهندس في مصر كلها زي أحمد سمرة ربنا ينفع بعلمه.',
    quoteEn: 'This is my second mobile repair course and the difference is night and day. Here I truly understood the engineering, and Eng. Ahmed Samra is truly one of a kind in Egypt.'
  },
  {
    nameAr: 'محمد عاطف',
    nameEn: 'Mohamed Atef',
    roleAr: 'خريج دفعة فبراير - الإلكترونيات',
    roleEn: 'February Cohort - Electronics',
    quoteAr: 'كنت داخل الكورس بدون أي خلفية، حالياً بقيت أقرأ المخططات وأفهم مسارات التيار والجهد وأحدد العطل بالملتيميتر والأوسيلوسكوب بسهولة.',
    quoteEn: 'I joined with zero background; now I read schematics, trace current and voltage paths, and diagnose faults effortlessly with a multimeter and oscilloscope.'
  },
  {
    nameAr: 'د. إيمان عبد العزيز',
    nameEn: 'Dr. Eman Abdelaziz',
    roleAr: 'ولية أمر - كورس المخترع الصغير',
    roleEn: 'Parent - Little Inventor Program',
    quoteAr: 'أفضل تجربة لابني يوسف (11 سنة). كان مدمن ألعاب وموبايل، دلوقتي مفيش وراه غير تركيب وتوصيل الدوائر الإلكترونية وبرمجة الروبوت. شكراً للبشمهندس أحمد سمرة على أسلوبه الرائع مع الأطفال.',
    quoteEn: 'The best experience for my 11-year-old son Youssef. He shifted from gaming to building electronic circuits and programming robots thanks to Eng. Ahmed Samra’s inspiring approach with kids.'
  },
  {
    nameAr: 'أحمد عبد الرحمن',
    nameEn: 'Ahmed Abdelrahman',
    roleAr: 'صاحب ورشة صيانة وخرّيج الأكاديمية',
    roleEn: 'Repair Workshop Owner & Alumnus',
    quoteAr: 'بصراحة الشرح العملي والمخططات فرقوا معايا جداً في الورشة عندي، كنت شغال هاردوير بس المخططات وتتبع الأعطال فتحتلي شغل تاني خالص. شكراً للبشمهندس أحمد سمرة وفريق العمل.',
    quoteEn: 'The hands-on training and schematics transformed my workshop. Moving into schematic analysis and fault tracing opened a whole new level of business for me.'
  }
];

export const GRADUATION_GALLERY = Array.from({ length: 12 }, (_, idx) => {
  const n = idx + 1;
  return {
    src: `assets/images/graduations/graduation-${n}.webp`,
    width: n === 9 ? 600 : 600,
    height: n === 9 ? 400 : 450,
    altAr: `صورة تخرج دفعة ${n} في معامل GSM Academy مع المهندس أحمد سمرة`,
    altEn: `Cohort ${n} graduation ceremony at GSM Academy Electronics Lab with Eng. Ahmed Samra`,
    captionAr: `تخرج دفعة متدربي GSM Academy — الدفعة رقم ${n}`,
    captionEn: `GSM Academy Practical Training Graduates — Batch #${n}`
  };
});

export const ACADEMY_BRANCHES = [
  { nameAr: 'مدينة نصر — القاهرة', nameEn: 'Nasr City — Cairo', addrAr: '١٦ شارع مصطفى النحاس', addrEn: '16 Mostafa El-Nahas St.' },
  { nameAr: 'الدقي — الجيزة', nameEn: 'Dokki — Giza', addrAr: '٢٧ شارع رفاعة بجوار فندق سفير', addrEn: '27 Refaa St., next to Safir Hotel' },
  { nameAr: '٦ أكتوبر', nameEn: '6th of October', addrAr: 'المجاورة الأولى بجوار كازيون', addrEn: '1st District, next to Kazyon' },
  { nameAr: 'المنصورة — الدقهلية', nameEn: 'Mansoura — Dakahlia', addrAr: 'تقاطع شارع الثانوية مع المشاية', addrEn: 'El-Thanawya & El-Mashaya Intersection' },
  { nameAr: 'فروع أخرى وأونلاين', nameEn: 'Additional Branches & Online', addrAr: 'أسيوط • أسوان • تدريب تفاعلي أونلاين', addrEn: 'Assiut • Aswan • Live Interactive Online' }
];

export const UI_TRANSLATIONS = {
  ar: {
    siteTitleSuffix: 'المهندس أحمد سمرة | مهندس اتصالات وخبير تدريب الإلكترونيات',
    nav: {
      home: 'الرئيسية',
      about: 'من أنا',
      specialties: 'التخصصات',
      courses: 'البرامج التدريبية',
      electronics: 'الإلكترونيات العملية',
      mobile: 'صيانة الموبايل',
      kids: 'المخترع الصغير للأطفال',
      testimonials: 'آراء الخريجين',
      contact: 'طلب استشارة / تدريب',
      langSwitch: 'EN'
    },
    common: {
      watchVideo: 'تشغيل الفيديو',
      close: 'إغلاق',
      prev: 'السابق',
      next: 'التالي',
      allRights: 'جميع الحقوق محفوظة',
      builtFor: 'الموقع الرسمي للمهندس أحمد سمرة',
      youtubeChannel: 'القناة الرسمية على يوتيوب',
      bookNow: 'احجز أو اطلب استشارة',
      exploreCourse: 'استعرض المنهج والفيديوهات',
      backHome: 'العودة للرئيسية'
    }
  },
  en: {
    siteTitleSuffix: 'Eng. Ahmed Samra | Telecom Engineer & Practical Electronics Trainer',
    nav: {
      home: 'Home',
      about: 'About',
      specialties: 'Specialties',
      courses: 'Training Programs',
      electronics: 'Practical Electronics',
      mobile: 'Mobile Maintenance',
      kids: 'Kids & Robotics',
      testimonials: 'Testimonials',
      contact: 'Consultation / Training',
      langSwitch: 'عربي'
    },
    common: {
      watchVideo: 'Watch Video',
      close: 'Close',
      prev: 'Previous',
      next: 'Next',
      allRights: 'All rights reserved',
      builtFor: 'Official Website of Eng. Ahmed Samra',
      youtubeChannel: 'Official YouTube Channel',
      bookNow: 'Request Consultation / Training',
      exploreCourse: 'Explore Curriculum & Videos',
      backHome: 'Back to Home'
    }
  }
};
