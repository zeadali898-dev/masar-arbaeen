// Languages. Only "active" ones have translation files.
// Others stay disabled until a native speaker reviews the translation.
// Azeri script (Latin or Persian-Arabic) is still an open decision.
const LANGS = [
  { code: "ar", native: "العربية", active: true },
  { code: "en", native: "English", active: true },
  { code: "fa", native: "فارسی", active: false },
  { code: "az", native: "Azərbaycanca", active: false },
  { code: "ur", native: "اردو", active: false },
  { code: "tr", native: "Türkçe", active: false },
  { code: "tk", native: "Türkmençe", active: false },
  { code: "ckb", native: "کوردی", active: false }
];
const RTL = ["ar", "fa", "ur", "ckb"];

let lang = "en";
let map = null;
let markers = [];

const screens = ["screenLang", "screenWelcome", "screenMap"];

function showScreen(id) {
  screens.forEach((s) => {
    document.getElementById(s).classList.toggle("hidden", s !== id);
  });
}

function t(key) {
  const current = window.LOCALES[lang];
  return (current && current[key]) || window.LOCALES.en[key] || "";
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
  document.getElementById("welcomeTitle").textContent = t("welcomeTitle");
  document.getElementById("welcomeMsg").textContent = t("welcomeMsg");
  document.getElementById("guestBtn").textContent = t("guestBtn");
  document.getElementById("backBtn").textContent = t("backBtn");
  document.getElementById("title").textContent = t("appTitle");
  document.getElementById("langBtn").textContent = t("changeLang");
  document.getElementById("searchInput").placeholder = t("searchPlaceholder");
  document.getElementById("notice").textContent = t("notice");
}

function buildLangList() {
  const list = document.getElementById("langList");
  LANGS.forEach((l) => {
    const btn = document.createElement("button");
    btn.textContent = l.native;
    if (l.active) {
      btn.addEventListener("click", () => {
        lang = l.code;
        applyLang();
        showScreen("screenWelcome");
      });
    } else {
      btn.className = "off";
      btn.disabled = true;
      const small = document.createElement("small");
      small.textContent = "Soon | قريباً";
      btn.appendChild(small);
    }
    list.appendChild(btn);
  });
}

function initMap() {
  if (map) return;
  map = L.map("map").setView([32.6181, 44.0305], 17);
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Tiles © Esri",
    maxZoom: 19
  }).addTo(map);
  markers = sampleLocations.map((loc) => {
    const marker = L.marker([loc.lat, loc.lng]).addTo(map);
    marker.bindPopup("");
    return { marker, loc };
  });
}

function refreshPopups() {
  markers.forEach(({ marker, loc }) => {
    const name = loc.name[lang] || loc.name.en;
    const info = loc.info[lang] || loc.info.en;
    marker.setPopupContent("<b>" + name + "</b><br>" + info);
  });
}

function runSearch() {
  const searchMsg = document.getElementById("searchMsg");
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  searchMsg.textContent = "";

  if (q === "") {
    markers.forEach(({ marker }) => marker.addTo(map));
    return;
  }

  const matches = markers.filter(({ loc }) =>
    Object.values(loc.name).some((n) => n.toLowerCase().includes(q))
  );

  markers.forEach(({ marker }) => map.removeLayer(marker));

  if (matches.length === 0) {
    searchMsg.textContent = t("notFound");
    return;
  }

  matches.forEach(({ marker }) => marker.addTo(map));
  const group = L.featureGroup(matches.map(({ marker }) => marker));
  map.fitBounds(group.getBounds().pad(0.3), { maxZoom: 18 });
  if (matches.length === 1) matches[0].marker.openPopup();
}

document.getElementById("guestBtn").addEventListener("click", () => {
  showScreen("screenMap");
  initMap();
  map.invalidateSize();
  refreshPopups();
  runSearch();
});
document.getElementById("backBtn").addEventListener("click", () => showScreen("screenLang"));
document.getElementById("langBtn").addEventListener("click", () => showScreen("screenLang"));
document.getElementById("searchInput").addEventListener("input", runSearch);

buildLangList();
applyLang();
showScreen("screenLang");
