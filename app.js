const texts = {
  en: { title: "Masar Al-Arbaeen", btn: "العربية", dir: "ltr", placeholder: "Search by name", notFound: "No location found" },
  ar: { title: "مسار الأربعين", btn: "English", dir: "rtl", placeholder: "ابحث بالاسم", notFound: "لم يتم العثور على موقع" }
};
let lang = "en";

const map = L.map("map").setView([32.6181, 44.0305], 17);

L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
  attribution: "Tiles © Esri",
  maxZoom: 19
}).addTo(map);

const markers = sampleLocations.map((loc) => {
  const marker = L.marker([loc.lat, loc.lng]).addTo(map);
  marker.bindPopup("");
  return { marker, loc };
});

function refreshPopups() {
  markers.forEach(({ marker, loc }) => {
    marker.setPopupContent("<b>" + loc.name[lang] + "</b><br>" + loc.info[lang]);
  });
}
refreshPopups();

const searchInput = document.getElementById("searchInput");
const searchMsg = document.getElementById("searchMsg");

function runSearch() {
  const q = searchInput.value.trim().toLowerCase();
  searchMsg.textContent = "";

  if (q === "") {
    markers.forEach(({ marker }) => marker.addTo(map));
    return;
  }

  const matches = markers.filter(({ loc }) =>
    loc.name.en.toLowerCase().includes(q) || loc.name.ar.includes(q)
  );

  markers.forEach(({ marker }) => map.removeLayer(marker));

  if (matches.length === 0) {
    searchMsg.textContent = texts[lang].notFound;
    return;
  }

  matches.forEach(({ marker }) => marker.addTo(map));
  const group = L.featureGroup(matches.map(({ marker }) => marker));
  map.fitBounds(group.getBounds().pad(0.3), { maxZoom: 18 });
  if (matches.length === 1) matches[0].marker.openPopup();
}

searchInput.addEventListener("input", runSearch);

document.getElementById("langBtn").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  document.documentElement.lang = lang;
  document.documentElement.dir = texts[lang].dir;
  document.getElementById("title").textContent = texts[lang].title;
  document.getElementById("langBtn").textContent = texts[lang].btn;
  searchInput.placeholder = texts[lang].placeholder;
  refreshPopups();
  runSearch();
});