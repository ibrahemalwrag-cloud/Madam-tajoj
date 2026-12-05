// ===== Easy-to-change settings =====
var WHATSAPP_NUMBER = "249917933303";
var DATA_URL = "https://raw.githubusercontent.com/ibrahemalwrag-cloud/Madam-tajoj/main/prices.json";   // hosted JSON (USD prices) read on launch
var STORE_NAME = "مدام تاجوج";
var PHONE_DISPLAY = "+249 91 793 3303";
// Info pages (edit the text here). Shown under "More" in the app.
var INFO = {
 aboutus: {title:{ar:"من نحن",en:"About us"},
  text:{ar:"مدام تاجوج — أصل العطر السوداني.\nبنختار ونجهز البخور والعطور السودانية الأصلية: المحلب، المسك، الصندل، الضفرة، والبخور المعتّق، بمكونات نعرف مصدرها.\nطلبك بيوصلك من غير وسطاء، والأسعار بالدولار عشان تبقى واضحة وثابتة.",
        en:"Madam Tajoj — the origin of Sudanese perfume.\nWe select and prepare authentic Sudanese incense and perfumes: mahlab, musk, sandalwood, dafra and aged bakhoor, made with ingredients whose source we know.\nYour order reaches you without middlemen, and prices are in US dollars so they stay clear and fixed."}},
 delivery: {title:{ar:"التوصيل",en:"Delivery"},
  text:{ar:"بنوصل من فروعنا في السودان والسعودية ومصر، وبنشحن لكتير من الدول الأخرى.\nمدة التوصيل وسعره بيتحددوا حسب المكان، وبنقولهملك على واتساب قبل ما نأكد الطلب.\nبنغلّف الطلب كويس عشان البخور يوصل سليم.",
        en:"We deliver from our branches in Sudan, Saudi Arabia and Egypt, and we ship to many other countries.\nDelivery time and cost depend on where you are, and we tell you both on WhatsApp before confirming your order.\nOrders are packed carefully so the bakhoor arrives intact."}},
 payment: {title:{ar:"الدفع",en:"Payment"},
  text:{ar:"الطلب والتأكيد على واتساب.\nالسعر بالدولار، وبنقولك المبلغ النهائي وطريقة الدفع المناسبة ليك قبل الشحن.",
        en:"Ordering and confirmation are on WhatsApp.\nPrices are in US dollars, and we tell you the final amount and the payment method that suits you before shipping."}},
 returns: {title:{ar:"الاستبدال",en:"Exchange"},
  text:{ar:"لو وصلك منتج مختلف عن اللي طلبته أو فيه عيب، كلمنا على واتساب وبنستبدله.\nبنراجع كل طلب قبل الشحن.",
        en:"If you receive a product that is different from what you ordered, or that has a defect, message us on WhatsApp and we will exchange it.\nWe check every order before shipping."}},
 contact: {title:{ar:"تواصل معنا",en:"Contact us"}, text:{ar:"",en:""}}
};
// Branches block on the About page
var BRANCHES = {title:{ar:"فروعنا",en:"Our branches"},
 list:[{f:"🇸🇩",ar:"السودان",en:"Sudan"},{f:"🇸🇦",ar:"المملكة العربية السعودية",en:"Saudi Arabia"},{f:"🇪🇬",ar:"مصر",en:"Egypt"}],
 note:{ar:"وبنشحن لكتير من الدول الأخرى",en:"We ship to many other countries"}};
// Contact rows shown on the Contact page (link = tap target, empty = plain text)
var CONTACT = [
 {k:{ar:"واتساب",en:"WhatsApp"}, v:"00249917933303", link:"https://wa.me/249917933303"},
 {k:{ar:"تيك توك",en:"TikTok"}, v:"al_wrag@", link:""}
];
// ===================================
// v = [size label, price in USD]
var CATS = [
 {
  "id": "baladi",
  "en": "Baladi Khumra",
  "name": "الخمر البلدية",
  "items": [
   {
    "n": "ضفرة",
    "v": [
     [
      "30 مل",
      2.27
     ],
     [
      "50 مل",
      3.18
     ],
     [
      "100 مل",
      6.36
     ]
    ]
   },
   {
    "n": "مسك",
    "v": [
     [
      "30 مل",
      1.36
     ],
     [
      "50 مل",
      2.27
     ],
     [
      "100 مل",
      4.55
     ]
    ]
   },
   {
    "n": "صندل",
    "v": [
     [
      "30 مل",
      1.36
     ],
     [
      "50 مل",
      2.27
     ],
     [
      "100 مل",
      4.55
     ]
    ]
   },
   {
    "n": "صاحية",
    "v": [
     [
      "30 مل",
      1.36
     ],
     [
      "50 مل",
      2.27
     ],
     [
      "100 مل",
      4.55
     ]
    ]
   },
   {
    "n": "محلب",
    "v": [
     [
      "30 مل",
      1.36
     ],
     [
      "50 مل",
      2.27
     ],
     [
      "100 مل",
      4.55
     ]
    ]
   }
  ]
 },
 {
  "id": "paris",
  "en": "Parisian Perfumes",
  "name": "الخمر الباريسية",
  "items": [
   {
    "n": "فرزاتشي",
    "v": [
     [
      "30 مل",
      1.82
     ],
     [
      "50 مل",
      2.73
     ],
     [
      "100 مل",
      5.0
     ]
    ]
   },
   {
    "n": "بلاك أوبيوم",
    "v": [
     [
      "30 مل",
      1.82
     ],
     [
      "50 مل",
      2.73
     ],
     [
      "100 مل",
      5.0
     ]
    ]
   }
  ]
 },
 {
  "id": "arab",
  "en": "Arabian Perfumes",
  "name": "الخمر العربية",
  "items": [
   {
    "n": "شمس الإمارات",
    "v": [
     [
      "30 مل",
      1.82
     ],
     [
      "50 مل",
      2.73
     ],
     [
      "100 مل",
      5.0
     ]
    ]
   }
  ]
 },
 {
  "id": "taju",
  "en": "Tajoj Perfumes",
  "name": "خمر تاجوج",
  "items": [
   {
    "n": "شحتفة",
    "v": [
     [
      "30 مل",
      1.82
     ],
     [
      "50 مل",
      2.73
     ],
     [
      "100 مل",
      5.0
     ]
    ]
   },
   {
    "n": "المجنونة",
    "v": [
     [
      "30 مل",
      1.82
     ],
     [
      "50 مل",
      2.73
     ],
     [
      "100 مل",
      5.0
     ]
    ]
   }
  ]
 },
 {
  "id": "nitsha",
  "en": "Nitsha",
  "name": "نتشة",
  "items": [
   {
    "n": "نتشة",
    "v": [
     [
      "10 مل",
      1.36
     ],
     [
      "50 مل",
      4.09
     ]
    ]
   }
  ]
 },
 {
  "id": "mukh",
  "en": "Mukhamariyat",
  "name": "مخمريات",
  "items": [
   {
    "n": "مخمرية تاجوج",
    "v": [
     [
      "5 مل",
      0.45
     ],
     [
      "10 مل",
      0.91
     ],
     [
      "50 مل",
      2.73
     ]
    ]
   },
   {
    "n": "مخمرية مسك",
    "v": [
     [
      "5 مل",
      0.45
     ],
     [
      "10 مل",
      0.91
     ],
     [
      "50 مل",
      2.73
     ]
    ]
   },
   {
    "n": "مخمرية صندل",
    "v": [
     [
      "5 مل",
      0.45
     ],
     [
      "10 مل",
      0.91
     ],
     [
      "50 مل",
      2.73
     ]
    ]
   },
   {
    "n": "مخمرية محلب",
    "v": [
     [
      "5 مل",
      0.45
     ],
     [
      "10 مل",
      0.91
     ],
     [
      "50 مل",
      2.73
     ]
    ]
   },
   {
    "n": "مخمرية فراولة",
    "v": [
     [
      "5 مل",
      0.45
     ],
     [
      "10 مل",
      0.91
     ],
     [
      "50 مل",
      2.73
     ]
    ]
   },
   {
    "n": "مخمرية ضفرة",
    "v": [
     [
      "5 مل",
      0.45
     ],
     [
      "10 مل",
      0.91
     ],
     [
      "50 مل",
      2.73
     ]
    ]
   },
   {
    "n": "مخمرية فيرزاتشي",
    "v": [
     [
      "5 مل",
      0.45
     ],
     [
      "10 مل",
      0.91
     ],
     [
      "50 مل",
      2.73
     ]
    ]
   },
   {
    "n": "مخمرية بلاك أوبيوم",
    "v": [
     [
      "5 مل",
      0.45
     ],
     [
      "10 مل",
      0.91
     ],
     [
      "50 مل",
      2.73
     ]
    ]
   }
  ]
 },
 {
  "id": "paste",
  "en": "Pastes & Dalka",
  "name": "العجنات والدلكة",
  "items": [
   {
    "n": "محلب",
    "v": [
     [
      "100 مل",
      2.73
     ],
     [
      "200 جم",
      4.55
     ],
     [
      "ربع كيلو",
      6.36
     ]
    ]
   },
   {
    "n": "عجنة محلب بيضاء",
    "v": [
     [
      "100 مل",
      3.18
     ]
    ]
   },
   {
    "n": "دلكة محلب",
    "v": [
     [
      "100 مل",
      2.73
     ],
     [
      "200 جم",
      4.55
     ],
     [
      "ربع كيلو",
      6.36
     ]
    ]
   },
   {
    "n": "الدلكة الحلوة",
    "v": [
     [
      "ربع كيلو",
      0.91
     ],
     [
      "نص كيلو",
      1.82
     ],
     [
      "كيلو",
      3.64
     ]
    ]
   },
   {
    "n": "كركار",
    "v": [
     [
      "200 جرام",
      1.36
     ]
    ]
   },
   {
    "n": "خمرة زيت",
    "v": [
     [
      "200 جرام",
      1.36
     ]
    ]
   },
   {
    "n": "لون المنقة",
    "v": [
     [
      "100 جرام",
      0.91
     ]
    ]
   },
   {
    "n": "طلح الكبرتة الخرافي",
    "v": [
     [
      "ربع كيلو",
      0.55
     ],
     [
      "نص كيلو",
      1.09
     ],
     [
      "كيلو",
      2.18
     ]
    ]
   },
   {
    "n": "عقد المحلب",
    "v": [
     [
      "الوحدة",
      1.36
     ]
    ]
   }
  ]
 },
 {
  "id": "bakhoor",
  "en": "Bakhoor",
  "name": "البخورات",
  "items": [
   {
    "n": "صدمة",
    "v": [
     [
      "100 جم",
      0.45
     ],
     [
      "ربع كيلو",
      0.91
     ],
     [
      "نص كيلو",
      1.82
     ],
     [
      "كيلو",
      3.64
     ]
    ]
   },
   {
    "n": "شاف",
    "v": [
     [
      "100 جم",
      0.45
     ],
     [
      "ربع كيلو",
      0.73
     ],
     [
      "نص كيلو",
      1.36
     ],
     [
      "كيلو",
      3.18
     ]
    ]
   },
   {
    "n": "قهوة",
    "v": [
     [
      "100 جم",
      0.45
     ],
     [
      "ربع كيلو",
      0.73
     ],
     [
      "نص كيلو",
      1.36
     ],
     [
      "كيلو",
      3.18
     ]
    ]
   },
   {
    "n": "عنفر",
    "v": [
     [
      "100 جم",
      0.64
     ],
     [
      "ربع كيلو",
      1.36
     ],
     [
      "نص كيلو",
      2.73
     ],
     [
      "كيلو",
      5.0
     ]
    ]
   },
   {
    "n": "مشكل",
    "v": [
     [
      "100 جم",
      0.45
     ],
     [
      "ربع كيلو",
      0.91
     ],
     [
      "نص كيلو",
      1.82
     ],
     [
      "كيلو",
      3.64
     ]
    ]
   },
   {
    "n": "بابلي",
    "v": [
     [
      "صغير",
      0.36
     ],
     [
      "كبير",
      0.91
     ]
    ]
   },
   {
    "n": "مستكة",
    "v": [
     [
      "صغير",
      0.27
     ],
     [
      "كبير 50 جم",
      0.45
     ]
    ]
   }
  ]
 },
 {
  "id": "special",
  "en": "Special Bakhoor",
  "name": "بخورات خاصة",
  "items": [
   {
    "n": "صندل كراون",
    "v": [
     [
      "بيبي",
      2.73
     ],
     [
      "وسط",
      5.45
     ]
    ]
   },
   {
    "n": "كور صندل",
    "v": [
     [
      "بيبي",
      1.82
     ],
     [
      "وسط",
      3.64
     ]
    ]
   },
   {
    "n": "مشكل كبرته",
    "v": [
     [
      "بيبي",
      1.82
     ],
     [
      "وسط",
      3.64
     ]
    ]
   },
   {
    "n": "صندل مبروم",
    "v": [
     [
      "بيبي",
      1.82
     ],
     [
      "وسط",
      3.64
     ]
    ]
   },
   {
    "n": "صندل سائل",
    "v": [
     [
      "بيبي",
      1.82
     ],
     [
      "وسط",
      3.64
     ]
    ]
   }
  ]
 }
];

// ===== Home carousel. t/s/badge are optional overlay texts (empty = photo only) =====
var SLIDES = [{img:"o01", t:"", s:"", badge:""},{img:"o02", t:"", s:"", badge:""},{img:"o03", t:"", s:"", badge:""},{img:"o04", t:"", s:"", badge:""},{img:"s01", t:"", s:"", badge:""},{img:"s02", t:"", s:"", badge:""},{img:"s03", t:"", s:"", badge:""},{img:"s04", t:"", s:"", badge:""},{img:"s05", t:"", s:"", badge:""},{img:"s06", t:"", s:"", badge:""},{img:"s07", t:"", s:"", badge:""},{img:"s08", t:"", s:"", badge:""},{img:"s09", t:"", s:"", badge:""},{img:"s10", t:"", s:"", badge:""},{img:"s11", t:"", s:"", badge:""},{img:"s12", t:"", s:"", badge:""},{img:"s13", t:"", s:"", badge:""},{img:"s14", t:"", s:"", badge:""},{img:"s15", t:"", s:"", badge:""}];

var PHOTOS = {
 "baladi:0":"photos/baladi_0.jpg",
 "baladi:1":"photos/baladi_1.jpg",
 "baladi:2":"photos/baladi_2.jpg",
 "baladi:3":"photos/baladi_3.jpg",
 "baladi:4":"photos/baladi_4.jpg",
 "paris:0":"photos/paris_0.jpg",
 "paris:1":"photos/paris_1.jpg",
 "arab:0":"photos/arab_0.jpg",
 "taju:0":"photos/taju_0.jpg",
 "taju:1":"photos/taju_1.jpg",
 "nitsha:0":"photos/nitsha_0.jpg",
 "mukh:0":"photos/mukh_0.jpg",
 "mukh:1":"photos/mukh_1.jpg",
 "mukh:2":"photos/mukh_2.jpg",
 "mukh:3":"photos/mukh_3.jpg",
 "mukh:4":"photos/mukh_4.jpg",
 "mukh:5":"photos/mukh_5.jpg",
 "mukh:6":"photos/mukh_6.jpg",
 "mukh:7":"photos/mukh_7.jpg",
 "paste:0":"photos/paste_0.jpg",
 "paste:1":"photos/paste_1.jpg",
 "paste:2":"photos/paste_2.jpg",
 "paste:3":"photos/paste_3.jpg",
 "paste:4":"photos/paste_4.jpg",
 "paste:5":"photos/paste_5.jpg",
 "paste:6":"photos/paste_6.jpg",
 "paste:7":"photos/paste_7.jpg",
 "paste:8":"photos/paste_8.jpg",
 "bakhoor:0":"photos/bakhoor_0.jpg",
 "bakhoor:1":"photos/bakhoor_1.jpg",
 "bakhoor:2":"photos/bakhoor_2.jpg",
 "bakhoor:3":"photos/bakhoor_3.jpg",
 "bakhoor:4":"photos/bakhoor_4.jpg",
 "bakhoor:5":"photos/bakhoor_5.jpg",
 "bakhoor:6":"photos/bakhoor_6.jpg",
 "special:0":"photos/special_0.jpg",
 "special:1":"photos/special_1.jpg",
 "special:2":"photos/special_2.jpg",
 "special:3":"photos/special_3.jpg",
 "special:4":"photos/special_4.jpg"
};

// ===== Follow section (end of Home) =====
var WA_QR_URL = "https://wa.me/249917933303";
var FB_URL = "https://www.facebook.com/share/g/1DgUMHrVtM/";   // Facebook page link, set when known (tap does nothing while empty)
var FB_QR = "qr_fb.png";    // Facebook QR image file in assets, e.g. "qr_fb.png"; empty = labelled placeholder
