// ======================================================
// MASAR AL-ARBAEEN
// Geographic Data
// Version 0.3
// Founder: Zaid Ali Mones Alyahya
// Coordinate System: WGS84 - EPSG:4326
// TEST DATA ONLY
// ======================================================

const sampleLocations = [

  // ====================================================
  // 01 - MAWAKIB | المواكب الحسينية
  // ====================================================

  {
    id: 1,
    type: "mawkib",
    test: true,

    name: {
      ar: "موكب تجريبي ١",
      en: "Test Mawkib 1"
    },

    info: {
      ar: "موكب تجريبي لتقديم الطعام ومياه الشرب.",
      en: "Test mawkib providing food and water."
    },

    lat: 32.6172,
    lng: 44.0296,

    capacity: 500,
    available: null,
    verified: false,
    status: "demo",
    services: ["food", "water"],
    updatedAt: null
  },

  {
    id: 2,
    type: "mawkib",
    test: true,

    name: {
      ar: "موكب تجريبي ٢",
      en: "Test Mawkib 2"
    },

    info: {
      ar: "موكب تجريبي لخدمة الزائرين والاستراحة.",
      en: "Test mawkib and rest area."
    },

    lat: 32.6182,
    lng: 44.0306,

    capacity: 350,
    available: null,
    verified: false,
    status: "demo",
    services: ["water", "rest"],
    updatedAt: null
  },

  {
    id: 3,
    type: "mawkib",
    test: true,

    name: {
      ar: "موكب تجريبي ٣",
      en: "Test Mawkib 3"
    },

    info: {
      ar: "موكب تجريبي لتقديم الخدمات للزائرين.",
      en: "Test visitor service mawkib."
    },

    lat: 32.6190,
    lng: 44.0314,

    capacity: 700,
    available: null,
    verified: false,
    status: "demo",
    services: ["food", "water", "rest"],
    updatedAt: null
  },

  // ====================================================
  // 02 - HOTELS | الفنادق
  // ====================================================

  {
    id: 4,
    type: "hotel",
    test: true,

    name: {
      ar: "فندق تجريبي ١",
      en: "Test Hotel 1"
    },

    info: {
      ar: "فندق تجريبي لأغراض اختبار الخريطة فقط.",
      en: "Test hotel for map testing only."
    },

    lat: 32.6205,
    lng: 44.0268,

    capacity: 120,
    rooms: 40,
    available: null,
    price: null,
    currency: "IQD",
    verified: false,
    status: "demo",
    updatedAt: null
  },

  {
    id: 5,
    type: "hotel",
    test: true,

    name: {
      ar: "فندق تجريبي ٢",
      en: "Test Hotel 2"
    },

    info: {
      ar: "بيانات فندقية افتراضية للاختبار.",
      en: "Fictional hotel data for testing."
    },

    lat: 32.6148,
    lng: 44.0342,

    capacity: 180,
    rooms: 60,
    available: null,
    price: null,
    currency: "IQD",
    verified: false,
    status: "demo",
    updatedAt: null
  },

  // ====================================================
  // 03 - LODGING | المبيت المجاني
  // ====================================================

  {
    id: 6,
    type: "lodging",
    test: true,

    name: {
      ar: "مبيت مجاني تجريبي",
      en: "Test Free Lodging"
    },

    info: {
      ar: "مكان مبيت مجاني افتراضي للاختبار.",
      en: "Fictional free accommodation."
    },

    lat: 32.6135,
    lng: 44.0282,

    capacity: 250,
    available: null,
    free: true,
    verified: false,
    status: "demo",
    updatedAt: null
  },

  // ====================================================
  // 04 - MEDICAL POSTS | المفارز الطبية
  // ====================================================

  {
    id: 7,
    type: "medical",
    test: true,

    name: {
      ar: "مفرزة طبية تجريبية ١",
      en: "Test Medical Post 1"
    },

    info: {
      ar: "موقع افتراضي غير صالح للاستخدام الطبي الفعلي.",
      en: "Fictional site. Not for real medical use."
    },

    lat: 32.6210,
    lng: 44.0330,

    capacity: null,
    available: null,
    verified: false,
    emergencyReady: false,
    status: "demo",
    updatedAt: null
  },

  {
    id: 8,
    type: "medical",
    test: true,

    name: {
      ar: "مفرزة طبية تجريبية ٢",
      en: "Test Medical Post 2"
    },

    info: {
      ar: "نقطة اختبار للتحليل المكاني فقط.",
      en: "Spatial analysis test point only."
    },

    lat: 32.6152,
    lng: 44.0245,

    capacity: null,
    available: null,
    verified: false,
    emergencyReady: false,
    status: "demo",
    updatedAt: null
  },

  // ====================================================
  // 05 - REVERSE TRANSPORT | التفويج العكسي
  // ====================================================

  {
    id: 9,
    type: "transport",
    test: true,

    name: {
      ar: "محطة تفويج تجريبية A",
      en: "Test Transport Station A"
    },

    info: {
      ar: "محطة افتراضية لمحاكاة التفويج باتجاه الديوانية.",
      en: "Simulated departure station for Diwaniyah."
    },

    lat: 32.6060,
    lng: 44.0380,

    stationId: "A",
    destination: "diwaniyah",

    vehicleTypes: [
      "sedan",
      "minibus11",
      "bus"
    ],

    capacity: 1000,
    available: null,
    crowdLevel: null,
    verified: false,
    status: "demo",
    updatedAt: null
  },

  {
    id: 10,
    type: "transport",
    test: true,

    name: {
      ar: "محطة تفويج تجريبية B",
      en: "Test Transport Station B"
    },

    info: {
      ar: "محطة افتراضية لمحاكاة التفويج باتجاه بغداد.",
      en: "Simulated departure station for Baghdad."
    },

    lat: 32.6300,
    lng: 44.0420,

    stationId: "B",
    destination: "baghdad",

    vehicleTypes: [
      "sedan",
      "minibus11",
      "bus"
    ],

    capacity: 1500,
    available: null,
    crowdLevel: null,
    verified: false,
    status: "demo",
    updatedAt: null
  },

  {
    id: 11,
    type: "transport",
    test: true,

    name: {
      ar: "محطة تفويج تجريبية C",
      en: "Test Transport Station C"
    },

    info: {
      ar: "محطة افتراضية لمحاكاة التفويج باتجاه النجف.",
      en: "Simulated departure station for Najaf."
    },

    lat: 32.5990,
    lng: 44.0250,

    stationId: "C",
    destination: "najaf",

    vehicleTypes: [
      "sedan",
      "minibus11",
      "bus"
    ],

    capacity: 1200,
    available: null,
    crowdLevel: null,
    verified: false,
    status: "demo",
    updatedAt: null
  },

  // ====================================================
  // 06 - DRINKING WATER | مياه الشرب
  // ====================================================

  {
    id: 12,
    type: "water",
    test: true,

    name: {
      ar: "نقطة مياه تجريبية",
      en: "Test Water Point"
    },

    info: {
      ar: "نقطة افتراضية لتوزيع مياه الشرب.",
      en: "Fictional drinking water distribution point."
    },

    lat: 32.6160,
    lng: 44.0320,

    available: null,
    verified: false,
    status: "demo",
    updatedAt: null
  },

  // ====================================================
  // 07 - FOOD | توزيع الطعام
  // ====================================================

  {
    id: 13,
    type: "food",
    test: true,

    name: {
      ar: "نقطة طعام تجريبية",
      en: "Test Food Point"
    },

    info: {
      ar: "نقطة افتراضية لتوزيع وجبات الطعام.",
      en: "Fictional food distribution point."
    },

    lat: 32.6230,
    lng: 44.0280,

    available: null,
    verified: false,
    status: "demo",
    updatedAt: null
  },

  // ====================================================
  // 08 - REST AREAS | أماكن الاستراحة
  // ====================================================

  {
    id: 14,
    type: "rest",
    test: true,

    name: {
      ar: "استراحة تجريبية",
      en: "Test Rest Area"
    },

    info: {
      ar: "مكان افتراضي لاستراحة الزائرين.",
      en: "Fictional visitor rest area."
    },

    lat: 32.6110,
    lng: 44.0350,

    capacity: 200,
    available: null,
    verified: false,
    status: "demo",
    updatedAt: null
  },

  // ====================================================
  // 09 - RESTROOMS | المرافق الصحية
  // ====================================================

  {
    id: 15,
    type: "toilet",
    test: true,

    name: {
      ar: "مرافق صحية تجريبية",
      en: "Test Restrooms"
    },

    info: {
      ar: "مرافق صحية افتراضية لأغراض الاختبار.",
      en: "Fictional restrooms for testing."
    },

    lat: 32.6195,
    lng: 44.0360,

    available: null,
    verified: false,
    status: "demo",
    updatedAt: null
  }

];

// ======================================================
// DATA VALIDATION
// ======================================================

function validateMasarLocations(locations) {

  const validTypes = [
    "mawkib",
    "hotel",
    "lodging",
    "medical",
    "transport",
    "water",
    "food",
    "rest",
    "toilet"
  ];

  const ids = new Set();

  locations.forEach((location) => {

    if (ids.has(location.id)) {
      console.error(
        "Duplicate location ID:",
        location.id
      );
    }

    ids.add(location.id);

    if (!validTypes.includes(location.type)) {
      console.error(
        "Unknown location type:",
        location.type
      );
    }

    if (
      !Number.isFinite(location.lat) ||
      !Number.isFinite(location.lng) ||
      location.lat < -90 ||
      location.lat > 90 ||
      location.lng < -180 ||
      location.lng > 180
    ) {
      console.error(
        "Invalid coordinates:",
        location.id
      );
    }

    if (!location.name?.ar || !location.name?.en) {
      console.error(
        "Missing location translation:",
        location.id
      );
    }

  });

}

// ======================================================
// INITIALIZE GEOGRAPHIC DATA
// ======================================================

validateMasarLocations(sampleLocations);

console.log(
  "Masar Al-Arbaeen geographic data loaded:",
  sampleLocations.length
);

// ======================================================
// END OF FILE
// ======================================================