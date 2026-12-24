// ==============================================
// MASAR AL-ARBAEEN
// Version 0.3
// Main Application
// Founder: Zaid Ali Mones Alyahya
// ==============================================


// ==============================================
// 1. LANGUAGES
// ==============================================

const LANGS = [

  {
    code: "ar",
    native: "العربية",
    active: true
  },

  {
    code: "en",
    native: "English",
    active: true
  },

  {
    code: "fa",
    native: "فارسی",
    active: false
  },

  {
    code: "az",
    native: "Azərbaycanca",
    active: false
  },

  {
    code: "ur",
    native: "اردو",
    active: false
  },

  {
    code: "tr",
    native: "Türkçe",
    active: false
  },

  {
    code: "tk",
    native: "Türkmençe",
    active: false
  },

  {
    code: "ckb",
    native: "کوردی",
    active: false
  }

];

const RTL = [
  "ar",
  "fa",
  "ur",
  "ckb"
];


// ==============================================
// 2. GEOGRAPHIC LAYERS
// ==============================================

const TYPES = {

  mawkib: {
    color: "#1f7a4d",
    key: "catMawkib"
  },

  lodging: {
    color: "#2563eb",
    key: "catLodging"
  },

  medical: {
    color: "#dc2626",
    key: "catMedical"
  },

  hotel: {
    color: "#9333ea",
    key: "catHotel"
  },

  transport: {
    color: "#ea580c",
    key: "catTransport"
  },

  water: {
    color: "#0891b2",
    key: "catWater"
  },

  food: {
    color: "#b45309",
    key: "catFood"
  },

  rest: {
    color: "#65a30d",
    key: "catRest"
  },

  toilet: {
    color: "#64748b",
    key: "catToilet"
  }

};


// ==============================================
// 3. BASE MAPS
// ==============================================

const BASES = [

  ["street", "layerStreet"],

  ["satellite", "layerSatellite"],

  ["hybrid", "layerHybrid"]

];


// ==============================================
// 4. NEAREST SERVICES
// ==============================================

const NEAR = [

  ["mawkib", "nearestMawkib"],

  ["lodging", "nearestLodging"],

  ["medical", "nearestMedical"],

  ["hotel", "nearestHotel"],

  ["transport", "nearestStation"]

];


// ==============================================
// 5. GENERAL SETTINGS
// ==============================================

const ESRI =
  "https://server.arcgisonline.com/ArcGIS/rest/services/";

const KARBALA_CENTER = [
  32.6181,
  44.0305
];

const DEFAULT_ZOOM = 16;

let lang = "ar";

let map = null;

let markers = [];

let meMarker = null;

let accuracyCircle = null;

let base = null;

let currentBase = "street";

let panelInit = false;

let activeTypes = new Set(
  Object.keys(TYPES)
);

let validLocations = [];

let quickMessageTimer = null;


// ==============================================
// 6. MAIN SCREENS
// ==============================================

const screens = [

  "screenLang",

  "screenWelcome",

  "screenOwner",

  "screenMap"

];

function showScreen(id) {

  screens.forEach((screenId) => {

    const element =
      document.getElementById(screenId);

    if (element) {

      element.classList.toggle(
        "hidden",
        screenId !== id
      );

    }

  });

}


// ==============================================
// 7. TRANSLATION SYSTEM
// ==============================================

function t(key) {

  const locales = window.LOCALES || {};

  const current = locales[lang] || {};

  const english = locales.en || {};

  return current[key] ||
    english[key] ||
    key;

}

function setText(id, key) {

  const element =
    document.getElementById(id);

  if (element) {

    element.textContent = t(key);

  }

}

function isMobile() {

  return window.matchMedia(
    "(max-width: 800px)"
  ).matches;

}

function applyLang() {

  document.documentElement.lang = lang;

  document.documentElement.dir =
    RTL.includes(lang) ? "rtl" : "ltr";

  document.title = t("appTitle");

  // Welcome screen

  setText(
    "welcomeTitle",
    "welcomeTitle"
  );

  setText(
    "welcomeMsg",
    "welcomeMsg"
  );

  setText(
    "visitorBtn",
    "visitorBtn"
  );

  setText(
    "guestBtn",
    "guestBtn"
  );

  setText(
    "backBtn",
    "backBtn"
  );

  setText(
    "mawkibBtn",
    "mawkibOwnerBtn"
  );

  setText(
    "lodgingBtn",
    "lodgingOwnerBtn"
  );

  setText(
    "providers",
    "providersTitle"
  );

  // Reverse transport

  setText(
    "depart",
    "reverseTitle"
  );

  setText(
    "mapReturn",
    "reverseTransport"
  );

  setText(
    "scene",
    "sceneTitle"
  );

  // Owner screen

  setText(
    "ownerMsg",
    "ownerMsg"
  );

  setText(
    "ownerToMap",
    "ownerToMap"
  );

  setText(
    "ownerBack",
    "ownerBack"
  );

  // Main map

  setText(
    "title",
    "appTitle"
  );

  setText(
    "langBtn",
    "changeLang"
  );

  setText(
    "notice",
    "notice"
  );

  setText(
    "locBtn",
    "myLocation"
  );

  setText(
    "panelTitle",
    "panelTitle"
  );

  setText(
    "secLayers",
    "secLayers"
  );

  setText(
    "secBase",
    "secBase"
  );

  setText(
    "secNearest",
    "secNearest"
  );

  setText(
    "secPlaces",
    "secPlaces"
  );

  document.getElementById(
    "menuBtn"
  ).title = t("menuBtn");

  document.getElementById(
    "panelClose"
  ).title = t("closePanel");

  document.getElementById(
    "searchInput"
  ).placeholder = t("searchPlaceholder");

  // Emergency services

  setText(
    "emergencyText",
    "emergencyText"
  );

  setText(
    "medicalQuickText",
    "nearestMedical"
  );

  // Photo reporting

  const reportKeys = [

    "reportBtnText",

    "reportTitle",

    "reportNotice",

    "reportTypeLabel",

    "reportCrowd",

    "reportHazard",

    "reportMedical",

    "reportConduct",

    "reportOther",

    "reportPhotoLabel",

    "reportDescLabel",

    "reportPrivacy",

    "reportGeo",

    "reportCheck"

  ];

  reportKeys.forEach((key) => {

    setText(key, key);

  });

  document.getElementById(
    "reportClose"
  ).setAttribute(
    "aria-label",
    t("closePanel")
  );

  document.getElementById(
    "reportPreview"
  ).alt = t("reportPreviewAlt");

}


// ==============================================
// 8. LANGUAGE SELECTION
// ==============================================

function buildLangList() {

  const list =
    document.getElementById("langList");

  list.textContent = "";

  LANGS.forEach((language) => {

    const btn =
      document.createElement("button");

    btn.type = "button";

    btn.textContent = language.native;

    if (language.active) {

      btn.addEventListener(
        "click",
        () => {

          lang = language.code;

          applyLang();

          showScreen("screenWelcome");

        }
      );

    } else {

      btn.className = "off";

      btn.disabled = true;

      const small =
        document.createElement("small");

      small.textContent =
        "Soon | قريباً";

      btn.appendChild(small);

    }

    list.appendChild(btn);

  });

}


// ==============================================
// 9. VALIDATE GEOGRAPHIC DATA
// ==============================================

function validateLocations() {

  if (
    typeof sampleLocations === "undefined" ||
    !Array.isArray(sampleLocations)
  ) {

    console.warn(
      "Location data file is missing or invalid."
    );

    return [];

  }

  return sampleLocations.filter((loc) => {

    if (!loc || typeof loc !== "object") {

      return false;

    }

    const validType =
      Object.prototype.hasOwnProperty.call(
        TYPES,
        loc.type
      );

    const validCoordinates =

      Number.isFinite(loc.lat) &&

      Number.isFinite(loc.lng) &&

      loc.lat >= -90 &&

      loc.lat <= 90 &&

      loc.lng >= -180 &&

      loc.lng <= 180;

    const validName =

      loc.name &&

      typeof loc.name === "object" &&

      (
        typeof loc.name.ar === "string" ||
        typeof loc.name.en === "string"
      );

    if (
      !validType ||
      !validCoordinates ||
      !validName
    ) {

      console.warn(
        "Invalid location skipped:",
        loc.id
      );

      return false;

    }

    return true;

  });

}


// ==============================================
// 10. GEOGRAPHIC LAYERS PANEL
// ==============================================

function buildLayerList() {

  const box =
    document.getElementById("layerList");

  box.textContent = "";

  Object.keys(TYPES).forEach((key) => {

    const label =
      document.createElement("label");

    label.className = "row";

    const cb =
      document.createElement("input");

    cb.type = "checkbox";

    cb.checked = activeTypes.has(key);

    cb.addEventListener(
      "change",
      () => {

        if (cb.checked) {

          activeTypes.add(key);

        } else {

          activeTypes.delete(key);

        }

        applyFilters();

      }
    );

    const sw =
      document.createElement("span");

    sw.className = "sw";

    sw.style.background =
      TYPES[key].color;

    const name =
      document.createElement("span");

    name.textContent =
      t(TYPES[key].key);

    const cnt =
      document.createElement("span");

    cnt.className = "cnt";

    cnt.textContent =
      validLocations.filter(
        (loc) => loc.type === key
      ).length;

    label.append(
      cb,
      sw,
      name,
      cnt
    );

    box.appendChild(label);

  });

}


// ==============================================
// 11. BASE MAP MANAGEMENT
// ==============================================

function setBase(name) {

  if (!map || !base || !base[name]) {

    return;

  }

  Object.values(base).forEach((layer) => {

    if (map.hasLayer(layer)) {

      map.removeLayer(layer);

    }

  });

  base[name].addTo(map);

  currentBase = name;

}

function buildBaseList() {

  const box =
    document.getElementById("baseList");

  box.textContent = "";

  BASES.forEach(([key, labelKey]) => {

    const label =
      document.createElement("label");

    label.className = "row";

    const rb =
      document.createElement("input");

    rb.type = "radio";

    rb.name = "basemap";

    rb.checked = key === currentBase;

    rb.addEventListener(
      "change",
      () => setBase(key)
    );

    const name =
      document.createElement("span");

    name.textContent = t(labelKey);

    label.append(rb, name);

    box.appendChild(label);

  });

}


// ==============================================
// 12. NEAREST SERVICES PANEL
// ==============================================

function buildNearestList() {

  const box =
    document.getElementById("nearestList");

  box.textContent = "";

  NEAR.forEach(([type, labelKey]) => {

    const button =
      document.createElement("button");

    button.type = "button";

    button.className = "nbtn";

    button.textContent = t(labelKey);

    button.addEventListener(
      "click",
      () => findNearest(type)
    );

    box.appendChild(button);

  });

}


// ==============================================
// 13. PLACE LIST
// ==============================================

function buildPlaceList(list) {

  const box =
    document.getElementById("placeList");

  box.textContent = "";

  Object.keys(TYPES).forEach((key) => {

    const items = list.filter(
      (loc) => loc.type === key
    );

    if (items.length === 0) {

      return;

    }

    const details =
      document.createElement("details");

    details.open = true;

    const summary =
      document.createElement("summary");

    summary.textContent =

      t(TYPES[key].key) +

      " (" +

      items.length +

      ")";

    details.appendChild(summary);

    items.forEach((loc) => {

      const button =
        document.createElement("button");

      button.type = "button";

      button.className = "place";

      button.textContent =

        loc.name[lang] ||

        loc.name.en ||

        loc.name.ar ||

        "";

      button.addEventListener(
        "click",
        () => goTo(loc)
      );

      details.appendChild(button);

    });

    box.appendChild(details);

  });

}


// ==============================================
// 14. SIDE PANEL
// ==============================================

function togglePanel() {

  const panel =
    document.getElementById("panel");

  panel.classList.toggle("closed");

  if (map) {

    map.invalidateSize();

  }

}

function closePanelOnMobile() {

  if (isMobile()) {

    document.getElementById(
      "panel"
    ).classList.add("closed");

    if (map) {

      map.invalidateSize();

    }

  }

}


// ==============================================
// 15. LOCATION NAVIGATION
// ==============================================

function goTo(loc) {

  if (!map || !loc) {

    return;

  }

  closePanelOnMobile();

  map.setView(
    [loc.lat, loc.lng],
    18
  );

  showCard(loc);

}


// ==============================================
// 16. LOCATION INFORMATION CARD
// ==============================================

function hideCard() {

  document.getElementById(
    "card"
  ).classList.add("hidden");

}

function showCard(loc, extra = "") {

  if (!loc || !TYPES[loc.type]) {

    return;

  }

  const card =
    document.getElementById("card");

  card.textContent = "";

  const type = TYPES[loc.type];

  const badge =
    document.createElement("span");

  badge.className = "badge";

  badge.style.background = type.color;

  badge.textContent = t(type.key);

  card.appendChild(badge);

  // Test data warning

  if (loc.test) {

    const tag =
      document.createElement("span");

    tag.className = "testTag";

    tag.textContent = t("testBadge");

    card.appendChild(tag);

  }

  // Location name

  const title =
    document.createElement("h2");

  title.textContent =

    loc.name[lang] ||

    loc.name.en ||

    loc.name.ar ||

    "";

  card.appendChild(title);

  // Description

  const description =
    document.createElement("p");

  description.textContent =

    loc.info?.[lang] ||

    loc.info?.en ||

    loc.info?.ar ||

    "";

  card.appendChild(description);

  // Available services

  if (
    Array.isArray(loc.services) &&
    loc.services.length > 0
  ) {

    const services =
      document.createElement("p");

    services.textContent =

      loc.services.map(
        (service) => t(service)
      ).join(" • ");

    card.appendChild(services);

  }

  // Capacity

  if (
    Number.isFinite(loc.capacity) &&
    loc.capacity >= 0
  ) {

    const capacity =
      document.createElement("p");

    capacity.textContent =

      t("availableCapacity") +

      ": " +

      loc.capacity;

    card.appendChild(capacity);

  }

  // Additional information

  if (extra) {

    const extraText =
      document.createElement("p");

    extraText.className = "extra";

    extraText.textContent = extra;

    card.appendChild(extraText);

  }

  // Directions only for verified real places

  if (
    loc.test !== true &&
    loc.verified === true
  ) {

    const directions =
      document.createElement("a");

    directions.className = "dir";

    directions.href =

      "https://www.google.com/maps/dir/?api=1&destination=" +

      loc.lat +

      "," +

      loc.lng;

    directions.target = "_blank";

    directions.rel =
      "noopener noreferrer";

    directions.textContent =
      t("directions");

    card.appendChild(directions);

  }

  card.classList.remove("hidden");

}


// ==============================================
// 17. QUICK MESSAGES
// ==============================================

function showQuickMessage(message) {

  const box =
    document.getElementById("quickMsg");

  clearTimeout(quickMessageTimer);

  box.textContent = message;

  box.classList.remove("hidden");

  quickMessageTimer = setTimeout(() => {

    box.classList.add("hidden");

  }, 7000);

}

function hideQuickMessage() {

  clearTimeout(quickMessageTimer);

  document.getElementById(
    "quickMsg"
  ).classList.add("hidden");

}


// ==============================================
// 18. INITIALIZE LEAFLET MAP
// ==============================================

function initMap() {

  if (map) {

    return true;

  }

  if (typeof L === "undefined") {

    showQuickMessage(

      lang === "ar"

        ? "تعذر تحميل مكتبة الخرائط. تحقق من اتصال الإنترنت."

        : "Map library unavailable. Check your internet connection."

    );

    return false;

  }

  map = L.map("map", {

    zoomControl: true,

    attributionControl: true,

    minZoom: 3,

    maxZoom: 19

  }).setView(

    KARBALA_CENTER,

    DEFAULT_ZOOM

  );

  // Esri street map

  const street = L.tileLayer(

    ESRI +

    "World_Street_Map/MapServer/tile/{z}/{y}/{x}",

    {

      attribution: "Tiles © Esri",

      maxZoom: 19

    }

  );

  // Satellite imagery

  const imagery = L.tileLayer(

    ESRI +

    "World_Imagery/MapServer/tile/{z}/{y}/{x}",

    {

      attribution:
        "Imagery © Esri, Maxar, Earthstar Geographics",

      maxZoom: 19

    }

  );

  // Hybrid imagery

  const hybridImagery = L.tileLayer(

    ESRI +

    "World_Imagery/MapServer/tile/{z}/{y}/{x}",

    {

      attribution:
        "Imagery © Esri, Maxar, Earthstar Geographics",

      maxZoom: 19

    }

  );

  // Labels

  const labels = L.tileLayer(

    ESRI +

    "Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",

    {

      maxZoom: 19

    }

  );

  base = {

    street: street,

    satellite: imagery,

    hybrid: L.layerGroup([

      hybridImagery,

      labels

    ])

  };

  street.addTo(map);

  // Handle unavailable map tiles

  [
    street,
    imagery,
    hybridImagery,
    labels
  ].forEach((layer) => {

    layer.on("tileerror", () => {

      document.getElementById(
        "notice"
      ).textContent =

        t("notice") +

        " • " +

        (

          lang === "ar"

            ? "تعذر تحميل بعض أجزاء الخريطة"

            : "Some map tiles are unavailable"

        );

    });

  });

  // Validate data before creating markers

  validLocations = validateLocations();

  markers = validLocations.map((loc) => {

    const type = TYPES[loc.type];

    const icon = L.divIcon({

      className: "pin",

      html:

        '<span class="dot" style="background:' +

        type.color +

        '"></span>',

      iconSize: [28, 28],

      iconAnchor: [14, 14]

    });

    const marker = L.marker(

      [loc.lat, loc.lng],

      { icon }

    ).addTo(map);

    marker.on("click", () => {

      hideQuickMessage();

      showCard(loc);

      map.panTo([

        loc.lat,

        loc.lng

      ]);

    });

    return {

      marker,

      loc

    };

  });

  map.on("click", () => {

    hideCard();

    hideQuickMessage();

  });

  return true;

}


// ==============================================
// 19. SEARCH NORMALIZATION
// ==============================================

function normalizeSearch(value) {

  return String(value || "")

    .toLowerCase()

    .trim()

    .replace(/[أإآ]/g, "ا")

    .replace(/ى/g, "ي")

    .replace(/[٠-٩]/g, (digit) =>

      String(

        digit.charCodeAt(0) - 1632

      )

    )

    .replace(/[۰-۹]/g, (digit) =>

      String(

        digit.charCodeAt(0) - 1776

      )

    );

}


// ==============================================
// 20. SEARCH AND FILTERS
// ==============================================

function applyFilters() {

  if (!map) {

    return;

  }

  const msg =
    document.getElementById("searchMsg");

  const q = normalizeSearch(

    document.getElementById(
      "searchInput"
    ).value

  );

  msg.textContent = "";

  hideCard();

  const matches = markers.filter(

    ({ loc }) => {

      const typeOk =
        activeTypes.has(loc.type);

      const textOk =

        q === "" ||

        Object.values(loc.name).some(

          (name) =>

            normalizeSearch(name).includes(q)

        );

      return typeOk && textOk;

    }

  );

  markers.forEach(({ marker }) => {

    if (map.hasLayer(marker)) {

      map.removeLayer(marker);

    }

  });

  buildPlaceList(

    matches.map(({ loc }) => loc)

  );

  if (matches.length === 0) {

    if (q !== "") {

      msg.textContent = t("notFound");

    }

    return;

  }

  matches.forEach(({ marker }) => {

    marker.addTo(map);

  });

  if (q !== "") {

    const group = L.featureGroup(

      matches.map(

        ({ marker }) => marker

      )

    );

    map.fitBounds(

      group.getBounds().pad(0.3),

      {

        maxZoom: 18

      }

    );

    if (matches.length === 1) {

      showCard(matches[0].loc);

    }

  }

}


// ==============================================
// 21. GPS LOCATION
// ==============================================

function showMe(

  coordinates,

  zoom = true,

  accuracy = null

) {

  if (!map) {

    return;

  }

  if (meMarker) {

    map.removeLayer(meMarker);

  }

  if (accuracyCircle) {

    map.removeLayer(accuracyCircle);

    accuracyCircle = null;

  }

  // GPS accuracy circle

  if (
    Number.isFinite(accuracy) &&
    accuracy > 0
  ) {

    accuracyCircle = L.circle(

      coordinates,

      {

        radius: accuracy,

        color: "#2563eb",

        weight: 1,

        fillColor: "#3b82f6",

        fillOpacity: 0.12,

        interactive: false

      }

    ).addTo(map);

  }

  // Current position

  meMarker = L.circleMarker(

    coordinates,

    {

      radius: 9,

      color: "#ffffff",

      weight: 3,

      fillColor: "#2563eb",

      fillOpacity: 1

    }

  ).addTo(map);

  if (zoom) {

    map.setView(coordinates, 17);

  }

}


// ==============================================
// 22. GEOGRAPHIC DISTANCE
// Haversine Formula
// ==============================================

function distanceM(

  lat1,

  lng1,

  lat2,

  lng2

) {

  const R = 6371000;

  const rad = Math.PI / 180;

  const dLat =
    (lat2 - lat1) * rad;

  const dLng =
    (lng2 - lng1) * rad;

  const a =

    Math.sin(dLat / 2) ** 2 +

    Math.cos(lat1 * rad) *

    Math.cos(lat2 * rad) *

    Math.sin(dLng / 2) ** 2;

  return 2 * R * Math.asin(

    Math.sqrt(

      Math.min(1, Math.max(0, a))

    )

  );

}

function formatDist(meters) {

  if (meters < 1000) {

    return Math.round(meters) +

      " " +

      t("unitM");

  }

  return (meters / 1000).toFixed(2) +

    " " +

    t("unitKm");

}


// ==============================================
// 23. FIND NEAREST SERVICE
// ==============================================

function findNearest(

  type,

  messageId = "nearestMsg"

) {

  const msg =
    document.getElementById(messageId);

  msg.textContent = "";

  hideQuickMessage();

  function error(message) {

    if (messageId === "quickMsg") {

      showQuickMessage(message);

    } else {

      msg.textContent = message;

    }

  }

  if (!map) {

    error(

      lang === "ar"

        ? "الخريطة غير متاحة حالياً."

        : "Map unavailable."

    );

    return;

  }

  // Medical and transport services
  // require verified real data.

  const candidates = validLocations.filter(

    (loc) => {

      if (loc.type !== type) {

        return false;

      }

      if (

        type === "medical" ||

        type === "transport"

      ) {

        return (

          loc.verified === true &&

          loc.test !== true &&

          loc.active === true

        );

      }

      return true;

    }

  );

  if (candidates.length === 0) {

    if (type === "medical") {

      error(t("medicalUnavailable"));

    } else if (type === "transport") {

      error(t("reverseNoData"));

    } else {

      error(t("notFound"));

    }

    return;

  }

  if (!navigator.geolocation) {

    error(t("locDenied"));

    return;

  }

  navigator.geolocation.getCurrentPosition(

    (position) => {

      const lat =
        position.coords.latitude;

      const lng =
        position.coords.longitude;

      let best = null;

      let bestDistance = Infinity;

      candidates.forEach((loc) => {

        const distance = distanceM(

          lat,

          lng,

          loc.lat,

          loc.lng

        );

        if (distance < bestDistance) {

          bestDistance = distance;

          best = loc;

        }

      });

      if (!best) {

        error(t("notFound"));

        return;

      }

      document.getElementById(
        "searchInput"
      ).value = "";

      activeTypes.add(type);

      buildLayerList();

      applyFilters();

      closePanelOnMobile();

      showMe(

        [lat, lng],

        false,

        position.coords.accuracy

      );

      map.fitBounds(

        [

          [lat, lng],

          [best.lat, best.lng]

        ],

        {

          padding: [60, 60],

          maxZoom: 17

        }

      );

      showCard(

        best,

        t("nearestApprox") +

        ": " +

        formatDist(bestDistance)

      );

    },

    () => {

      error(t("locDenied"));

    },

    {

      enableHighAccuracy: true,

      timeout: 15000,

      maximumAge: 0

    }

  );

}


// ==============================================
// 24. ENTER MAP
// ==============================================

function enterMap() {

  showScreen("screenMap");

  hideQuickMessage();

  document.getElementById(
    "nearestMsg"
  ).textContent = "";

  document.getElementById(
    "searchMsg"
  ).textContent = "";

  if (!initMap()) {

    return;

  }

  buildLayerList();

  buildBaseList();

  buildNearestList();

  if (!panelInit) {

    document.getElementById(
      "panel"
    ).classList.toggle(

      "closed",

      isMobile()

    );

    panelInit = true;

  }

  map.invalidateSize();

  applyFilters();

  requestAnimationFrame(() => {

    map.invalidateSize();

  });

}


// ==============================================
// 25. OWNER SCREEN
// ==============================================

function showOwner(titleKey) {

  setText(

    "ownerTitle",

    titleKey

  );

  showScreen("screenOwner");

}

function openOwnerRegistration(hotel) {

  // Connected to return.js

  if (typeof ownerDemo === "function") {

    ownerDemo(hotel);

  } else {

    showOwner(

      hotel

        ? "ownerTitleLodging"

        : "ownerTitleMawkib"

    );

  }

}


// ==============================================
// 26. CURRENT LOCATION BUTTON
// ==============================================

document.getElementById("locBtn")

  .addEventListener("click", () => {

    const msg =
      document.getElementById("searchMsg");

    if (!map) {

      return;

    }

    msg.textContent = "";

    if (!navigator.geolocation) {

      msg.textContent = t("locDenied");

      return;

    }

    msg.textContent =
      t("locationPending");

    navigator.geolocation.getCurrentPosition(

      (position) => {

        const lat =
          position.coords.latitude;

        const lng =
          position.coords.longitude;

        const accuracy =
          position.coords.accuracy;

        msg.textContent = "";

        showMe(

          [lat, lng],

          true,

          accuracy

        );

      },

      () => {

        msg.textContent =
          t("locDenied");

      },

      {

        enableHighAccuracy: true,

        timeout: 15000,

        maximumAge: 0

      }

    );

  });


// ==============================================
// 27. SCREEN EVENTS
// ==============================================

document.getElementById("menuBtn")

  .addEventListener(

    "click",

    togglePanel

  );

document.getElementById("panelClose")

  .addEventListener(

    "click",

    togglePanel

  );

document.getElementById("visitorBtn")

  .addEventListener(

    "click",

    enterMap

  );

document.getElementById("guestBtn")

  .addEventListener(

    "click",

    enterMap

  );

document.getElementById("mawkibBtn")

  .addEventListener("click", () => {

    openOwnerRegistration(false);

  });

document.getElementById("lodgingBtn")

  .addEventListener("click", () => {

    openOwnerRegistration(true);

  });

document.getElementById("ownerToMap")

  .addEventListener(

    "click",

    enterMap

  );

document.getElementById("ownerBack")

  .addEventListener("click", () => {

    showScreen("screenWelcome");

  });

document.getElementById("backBtn")

  .addEventListener("click", () => {

    showScreen("screenLang");

  });

document.getElementById("langBtn")

  .addEventListener("click", () => {

    hideCard();

    hideQuickMessage();

    showScreen("screenLang");

  });

document.getElementById("searchInput")

  .addEventListener(

    "input",

    applyFilters

  );


// ==============================================
// 28. MEDICAL QUICK BUTTON
// ==============================================

document.getElementById("medicalQuick")

  .addEventListener("click", () => {

    closePanelOnMobile();

    findNearest(

      "medical",

      "quickMsg"

    );

  });


// ==============================================
// 29. EMERGENCY BUTTON
// Opens phone dialer only
// ==============================================

const emergencyButton =
  document.getElementById("emergencyBtn");

emergencyButton.setAttribute(

  "href",

  "tel:911"

);


// ==============================================
// 30. GEOGRAPHIC PHOTO REPORTING
// Local demonstration only
// No server upload
// ==============================================

const reportDialog =
  document.getElementById("reportDialog");

const reportForm =
  document.getElementById("reportForm");

const reportPhoto =
  document.getElementById("reportPhoto");

const reportPreview =
  document.getElementById("reportPreview");

const reportGeoStatus =
  document.getElementById("reportGeoStatus");

const reportResult =
  document.getElementById("reportResult");

const reportGeoBtn =
  document.getElementById("reportGeo");

let previewUrl = null;

let reportPosition = null;

let reportRequest = 0;


// ==============================================
// 31. CLEAR TEMPORARY PHOTO
// ==============================================

function clearPreview() {

  if (previewUrl) {

    URL.revokeObjectURL(previewUrl);

  }

  previewUrl = null;

  reportPreview.removeAttribute("src");

  reportPreview.classList.add("hidden");

}


// ==============================================
// 32. RESET PHOTO REPORT
// ==============================================

function resetReport() {

  reportRequest++;

  reportForm.reset();

  clearPreview();

  reportPosition = null;

  reportGeoBtn.disabled = false;

  reportGeoStatus.textContent = "";

  reportResult.textContent = "";

}


// ==============================================
// 33. IMAGE VALIDATION
// ==============================================

function validReportPhoto() {

  const file = reportPhoto.files[0];

  if (!file) {

    return false;

  }

  const allowedTypes = [

    "image/jpeg",

    "image/png",

    "image/webp",

    "image/heic",

    "image/heif"

  ];

  const maxSize =

    10 * 1024 * 1024;

  return (

    allowedTypes.includes(file.type) &&

    file.size > 0 &&

    file.size <= maxSize

  );

}


// ==============================================
// 34. OPEN AND CLOSE REPORT
// ==============================================

document.getElementById("reportBtn")

  .addEventListener("click", () => {

    resetReport();

    reportDialog.showModal();

  });

document.getElementById("reportClose")

  .addEventListener("click", () => {

    reportDialog.close();

  });

reportDialog.addEventListener(

  "close",

  resetReport

);


// ==============================================
// 35. PHOTO PREVIEW
// ==============================================

reportPhoto.addEventListener(

  "change",

  () => {

    clearPreview();

    reportResult.textContent = "";

    if (!validReportPhoto()) {

      reportResult.textContent =
        t("reportPhotoInvalid");

      reportPhoto.value = "";

      return;

    }

    previewUrl = URL.createObjectURL(

      reportPhoto.files[0]

    );

    reportPreview.src = previewUrl;

    reportPreview.classList.remove(

      "hidden"

    );

  }

);

reportPreview.addEventListener(

  "error",

  () => {

    reportPreview.classList.add("hidden");

    reportResult.textContent =

      lang === "ar"

        ? "تعذر عرض الصورة. جرّب صورة بصيغة JPG أو PNG."

        : "Unable to preview this image. Try JPG or PNG.";

  }

);


// ==============================================
// 36. REPORT GPS ATTACHMENT
// ==============================================

reportGeoBtn.addEventListener(

  "click",

  () => {

    reportPosition = null;

    reportResult.textContent = "";

    if (!navigator.geolocation) {

      reportGeoStatus.textContent =
        t("locDenied");

      return;

    }

    const token = ++reportRequest;

    reportGeoBtn.disabled = true;

    reportGeoStatus.textContent =
      t("reportGeoPending");

    navigator.geolocation.getCurrentPosition(

      (position) => {

        if (

          token !== reportRequest ||

          !reportDialog.open

        ) {

          return;

        }

        reportGeoBtn.disabled = false;

        reportPosition = {

          lat: position.coords.latitude,

          lng: position.coords.longitude,

          accuracy: position.coords.accuracy,

          time: new Date(

            position.timestamp

          ).toISOString()

        };

        reportGeoStatus.textContent =

          t("reportGeoReady") +

          ": " +

          reportPosition.lat.toFixed(6) +

          ", " +

          reportPosition.lng.toFixed(6) +

          " | " +

          t("reportAccuracy") +

          ": " +

          Math.round(

            reportPosition.accuracy

          ) +

          " " +

          t("unitM") +

          " | " +

          t("reportTime") +

          ": " +

          new Date(

            position.timestamp

          ).toLocaleString(lang);

      },

      () => {

        if (

          token !== reportRequest ||

          !reportDialog.open

        ) {

          return;

        }

        reportGeoBtn.disabled = false;

        reportGeoStatus.textContent =
          t("locDenied");

      },

      {

        enableHighAccuracy: true,

        timeout: 15000,

        maximumAge: 0

      }

    );

  }

);


// ==============================================
// 37. REPORT PREVIEW
// ==============================================

reportForm.addEventListener(

  "input",

  () => {

    reportResult.textContent = "";

  }

);

reportForm.addEventListener(

  "submit",

  (event) => {

    event.preventDefault();

    if (!validReportPhoto()) {

      reportResult.textContent =
        t("reportPhotoInvalid");

      return;

    }

    if (!reportPosition) {

      reportResult.textContent =
        t("reportGeoRequired");

      return;

    }

    const category =
      document.getElementById("reportType");

    const description =
      document.getElementById(
        "reportDescription"
      ).value.trim();

    const categoryText =

      category.options[

        category.selectedIndex

      ].textContent;

    reportResult.textContent = "";

    const title =
      document.createElement("strong");

    title.textContent =
      t("reportSuccess");

    const typeText =
      document.createElement("p");

    typeText.textContent =

      t("reportTypeLabel") +

      ": " +

      categoryText;

    const descriptionText =
      document.createElement("p");

    descriptionText.textContent =
      description;

    reportResult.append(

      title,

      typeText,

      descriptionText

    );

    // No images or coordinates
    // are uploaded in this demo.

  }

);


// ==============================================
// 38. NETWORK STATUS
// ==============================================

window.addEventListener(

  "offline",

  () => {

    document.getElementById(
      "notice"
    ).textContent =

      t("notice") +

      " • " +

      t("noInternet");

  }

);

window.addEventListener(

  "online",

  () => {

    setText(

      "notice",

      "notice"

    );

  }

);


// ==============================================
// 39. RESPONSIVE MAP
// ==============================================

window.addEventListener(

  "resize",

  () => {

    if (map) {

      map.invalidateSize();

    }

  }

);


// ==============================================
// 40. START APPLICATION
// ==============================================

buildLangList();

applyLang();

showScreen("screenLang");

console.log(

  "Masar Al-Arbaeen v0.3 initialized"

);

// ==============================================
// END OF APP.JS
// ==============================================