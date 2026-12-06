// Only "active" languages have translation files.
// Others stay disabled until a native speaker reviews the translation.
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

const TYPES = {
  mawkib: { color: "#1f7a4d", key: "catMawkib" },
  lodging: { color: "#2b6cb0", key: "catLodging" },
  medical: { color: "#c53030", key: "catMedical" }
};

const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/";

let lang = "en";
let map = null;
let markers = [];
let activeType = "all";
let meMarker = null;
let base = null;
let layerControl = null;

const screens = ["screenLang", "screenWelcome", "screenOwner", "screenMap"];

function showScreen(id) {
  screens.forEach((s) => {
    document.getElementById(s).classList.toggle("hidden", s !== id);
  });
}

function t(key) {
  const current = window.LOCALES[lang];
  return (current && current[key]) || window.LOCALES.en[key] || "";
}

function setText(id, key) {
  document.getElementById(id).textContent = t(key);
}

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
  setText("welcomeTitle", "welcomeTitle");
  setText("welcomeMsg", "welcomeMsg");
  setText("visitorBtn", "visitorBtn");
  setText("mawkibBtn", "mawkibOwnerBtn");
  setText("lodgingBtn", "lodgingOwnerBtn");
  setText("guestBtn", "guestBtn");
  setText("backBtn", "backBtn");
  setText("ownerMsg", "ownerMsg");
  setText("ownerToMap", "ownerToMap");
  setText("ownerBack", "ownerBack");
  setText("title", "appTitle");
  setText("langBtn", "changeLang");
  setText("notice", "notice");
  setText("locBtn", "myLocation");
  document.getElementById("searchInput").placeholder = t("searchPlaceholder");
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

function buildChips() {
  const box = document.getElementById("chips");
  box.textContent = "";
  const items = [["all", "catAll"]].concat(
    Object.keys(TYPES).map((k) => [k, TYPES[k].key])
  );
  items.forEach(([type, key]) => {
    const b = document.createElement("button");
    b.className = "chip" + (type === activeType ? " on" : "");
    b.textContent = t(key);
    b.addEventListener("click", () => {
      activeType = type;
      buildChips();
      applyFilters();
    });
    box.appendChild(b);
  });
}

function buildLayerControl() {
  if (layerControl) map.removeControl(layerControl);
  const layers = {};
  layers[t("layerStreet")] = base.street;
  layers[t("layerSatellite")] = base.satellite;
  layers[t("layerHybrid")] = base.hybrid;
  layerControl = L.control.layers(layers, null, { position: "topright" }).addTo(map);
}

function hideCard() {
  document.getElementById("card").classList.add("hidden");
}

function showCard(loc) {
  const card = document.getElementById("card");
  card.textContent = "";
  const type = TYPES[loc.type];

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.style.background = type.color;
  badge.textContent = t(type.key);
  card.appendChild(badge);

  if (loc.test) {
    const tag = document.createElement("span");
    tag.className = "testTag";
    tag.textContent = t("testBadge");
    card.appendChild(tag);
  }

  const h = document.createElement("h2");
  h.textContent = loc.name[lang] || loc.name.en;
  card.appendChild(h);

  const p = document.createElement("p");
  p.textContent = loc.info[lang] || loc.info.en;
  card.appendChild(p);

  const a = document.createElement("a");
  a.className = "dir";
  a.href = "https://www.google.com/maps/dir/?api=1&destination=" + loc.lat + "," + loc.lng;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = t("directions");
  card.appendChild(a);

  card.classList.remove("hidden");
}

function initMap() {
  if (map) return;
  map = L.map("map").setView([32.6181, 44.0305], 17);

  // Esri tiles: for testing only. Choose a provider with clear terms before public release.
  const street = L.tileLayer(ESRI + "World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Tiles © Esri",
    maxZoom: 19
  });
  const imagery = L.tileLayer(ESRI + "World_Imagery/MapServer/tile/{z}/{y}/{x}", {
    attribution: "Imagery © Esri, Maxar, Earthstar Geographics",
    maxZoom: 19
  });
  const labels = L.tileLayer(ESRI + "Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 19
  });
  base = {
    street: street,
    satellite: imagery,
    hybrid: L.layerGroup([imagery, labels])
  };
  street.addTo(map);

  markers = sampleLocations.map((loc) => {
    const icon = L.divIcon({
      className: "pin",
      html: '<span class="dot" style="background:' + TYPES[loc.type].color + '"></span>',
      iconSize: [28, 28]
    });
    const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(map);
    marker.on("click", () => {
      showCard(loc);
      map.panTo([loc.lat, loc.lng]);
    });
    return { marker, loc };
  });

  map.on("click", hideCard);
}

function applyFilters() {
  const msg = document.getElementById("searchMsg");
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  msg.textContent = "";
  hideCard();

  const matches = markers.filter(({ loc }) => {
    const typeOk = activeType === "all" || loc.type === activeType;
    const textOk = q === "" || Object.values(loc.name).some((n) => n.toLowerCase().includes(q));
    return typeOk && textOk;
  });

  markers.forEach(({ marker }) => map.removeLayer(marker));

  if (matches.length === 0) {
    msg.textContent = t("notFound");
    return;
  }

  matches.forEach(({ marker }) => marker.addTo(map));

  if (q !== "" || activeType !== "all") {
    const group = L.featureGroup(matches.map(({ marker }) => marker));
    map.fitBounds(group.getBounds().pad(0.3), { maxZoom: 18 });
  }
  if (matches.length === 1) showCard(matches[0].loc);
}

function enterMap() {
  showScreen("screenMap");
  initMap();
  map.invalidateSize();
  buildChips();
  buildLayerControl();
  applyFilters();
}

function showOwner(titleKey) {
  setText("ownerTitle", titleKey);
  showScreen("screenOwner");
}

// Location is requested only when the user taps the button. It is not stored or sent anywhere.
document.getElementById("locBtn").addEventListener("click", () => {
  const msg = document.getElementById("searchMsg");
  msg.textContent = "";
  if (!navigator.geolocation) {
    msg.textContent = t("locDenied");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const ll = [pos.coords.latitude, pos.coords.longitude];
      if (meMarker) map.removeLayer(meMarker);
      meMarker = L.circleMarker(ll, { radius: 9, color: "#fff", weight: 3, fillColor: "#1a73e8", fillOpacity: 1 }).addTo(map);
      map.setView(ll, 17);
    },
    () => { msg.textContent = t("locDenied"); }
  );
});

document.getElementById("visitorBtn").addEventListener("click", enterMap);
document.getElementById("guestBtn").addEventListener("click", enterMap);
document.getElementById("mawkibBtn").addEventListener("click", () => showOwner("ownerTitleMawkib"));
document.getElementById("lodgingBtn").addEventListener("click", () => showOwner("ownerTitleLodging"));
document.getElementById("ownerToMap").addEventListener("click", enterMap);
document.getElementById("ownerBack").addEventListener("click", () => showScreen("screenWelcome"));
document.getElementById("backBtn").addEventListener("click", () => showScreen("screenLang"));
document.getElementById("langBtn").addEventListener("click", () => showScreen("screenLang"));
document.getElementById("searchInput").addEventListener("input", applyFilters);

buildLangList();
applyLang();
showScreen("screenLang");
