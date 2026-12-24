// Owners flow and emergency numbers.
// Local demo only: nothing is sent, saved, or stored.

// ---------- Texts (merged into the existing language files) ----------

Object.assign(window.LOCALES.ar, {
  providersTitle: "مقدمو الخدمة",
  mawkibNote: "خدمة مجانية. كل طلب يُراجع قبل ظهوره.",
  lodgingNote: "نشاط تجاري. يتطلب ترخيصاً ومراجعة.",
  emergencyText: "أرقام الطوارئ",
  emTitle: "أرقام الطوارئ",
  emNotice: "الأرقام قيد التحقق في النسخة التجريبية. في الخطر الفوري اتصل بالرقم المناسب.",
  emPolice: "الشرطة",
  emAmbulance: "الإسعاف",
  emFire: "الإطفاء",
  emClose: "إغلاق",
  medicalUnavailable: "لا توجد مفرزة طبية مسجلة في هذه النسخة. اضغط زر أرقام الطوارئ عند وجود طارئ.",
  reportNotice: "هذه تجربة محلية فقط. لن يُرسل البلاغ إلى أي جهة. في الخطر الفوري استخدم أرقام الطوارئ؛ لا تعرض نفسك للخطر للتصوير.",
  mrTitle: "تسجيل صاحب موكب",
  mrFree: "تسجيل المواكب مجاني. كل طلب يُراجع قبل ظهور الموكب على الخريطة.",
  mrNotice: "نموذج تجريبي: لا يُرسل ولا يُحفظ أي شيء. لا تُدخل بيانات شخصية حقيقية أو رقم هوية حقيقياً.",
  mrNameLabel: "الاسم الكامل لصاحب الموكب",
  mrCountryLabel: "الدولة",
  mrGovLabel: "المحافظة أو الولاية",
  mrMawkibLabel: "اسم الموكب",
  mrPhoneLabel: "رقم الهاتف (مع رمز الدولة)",
  mrIdLabel: "رقم هوية الموكب (إن وجدت)",
  mrIssuerLabel: "جهة الإصدار",
  mrIssuerNone: "— اختر —",
  mrIssuerHussain: "العتبة الحسينية المقدسة",
  mrIssuerAbbas: "العتبة العباسية المقدسة",
  mrIssuerOther: "جهة أخرى",
  mrSubmit: "معاينة الطلب (تجريبي)",
  mrBack: "رجوع",
  mrErrName: "اكتب الاسم الكامل (اسمان على الأقل).",
  mrErrField: "أكمل هذا الحقل.",
  mrErrPhone: "اكتب رقم هاتف صحيحاً مثل +964...",
  mrErrId: "رقم الهوية يحتوي أحرفاً غير مسموحة.",
  mrErrIssuer: "اختر جهة إصدار الهوية.",
  mrOk: "اكتملت المعاينة محلياً. لم يُرسل ولم يُحفظ أي شيء.",
  lgTitle: "تسجيل الفنادق والمبيت",
  lgMsg: "الفنادق والمبيت نشاط تجاري: الأسعار تحددها الجهة المالكة، والتطبيق لا يستلم أي مدفوعات في هذه النسخة. سيتطلب التسجيل رخصة نشاط ومراجعة قبل الظهور على الخريطة. سيُضاف النموذج في إصدار لاحق.",
  lgToMap: "استعراض الخريطة",
  lgBack: "رجوع"
});

Object.assign(window.LOCALES.en, {
  providersTitle: "Service providers",
  mawkibNote: "Free service. Every request is reviewed before it appears.",
  lodgingNote: "Commercial activity. Requires a license and review.",
  emergencyText: "Emergency numbers",
  emTitle: "Emergency numbers",
  emNotice: "Numbers are being verified in this test version. In immediate danger, call the right number.",
  emPolice: "Police",
  emAmbulance: "Ambulance",
  emFire: "Fire",
  emClose: "Close",
  medicalUnavailable: "No medical post is registered in this version. Tap the emergency numbers button in an emergency.",
  reportNotice: "Local demo only. No report will be sent. In immediate danger use the emergency numbers; do not put yourself at risk to take photos.",
  mrTitle: "Mawkib owner registration",
  mrFree: "Mawkib registration is free. Every request is reviewed before the mawkib appears on the map.",
  mrNotice: "Demo form: nothing is sent or saved. Do not enter real personal data or a real ID number.",
  mrNameLabel: "Mawkib owner full name",
  mrCountryLabel: "Country",
  mrGovLabel: "Governorate or province",
  mrMawkibLabel: "Mawkib name",
  mrPhoneLabel: "Phone number (with country code)",
  mrIdLabel: "Mawkib ID number (if any)",
  mrIssuerLabel: "Issuing authority",
  mrIssuerNone: "Select...",
  mrIssuerHussain: "Imam Hussain Holy Shrine",
  mrIssuerAbbas: "Abbas Holy Shrine",
  mrIssuerOther: "Other authority",
  mrSubmit: "Preview request (demo)",
  mrBack: "Back",
  mrErrName: "Enter the full name (at least two words).",
  mrErrField: "Please complete this field.",
  mrErrPhone: "Enter a valid phone number, e.g. +964...",
  mrErrId: "The ID number has invalid characters.",
  mrErrIssuer: "Choose the issuing authority.",
  mrOk: "Local preview completed. Nothing was sent or saved.",
  lgTitle: "Hotel and lodging registration",
  lgMsg: "Hotels and lodging are commercial activities: prices are set by the owner, and this app receives no payments in this version. Registration will require a business license and review before appearing on the map. The form will be added in a later version.",
  lgToMap: "Browse the map",
  lgBack: "Back"
});

// ---------- Settings ----------

// TODO before public release: verify these numbers with the Ministry of Interior,
// the Karbala Health Directorate, and the Shrines' Arbaeen hotline.
const EMERGENCY_NUMBERS = [
  { key: "emPolice", number: "104" },
  { key: "emAmbulance", number: "122" },
  { key: "emFire", number: "115" }
];

const OWNER_IDS = [
  "providersTitle", "mawkibNote", "lodgingNote",
  "mrTitle", "mrFree", "mrNotice", "mrNameLabel", "mrCountryLabel", "mrGovLabel",
  "mrMawkibLabel", "mrPhoneLabel", "mrIdLabel", "mrIssuerLabel", "mrIssuerNone",
  "mrIssuerHussain", "mrIssuerAbbas", "mrIssuerOther", "mrSubmit", "mrBack",
  "lgTitle", "lgMsg", "lgToMap", "lgBack",
  "emTitle", "emNotice", "emClose"
];

const MY_SCREENS = ["screenMawkibReg", "screenLodging"];
const ALL_SCREENS = ["screenLang", "screenWelcome", "screenOwner", "screenMap"].concat(MY_SCREENS);

// ---------- Language ----------

function applyOwnersLang() {
  OWNER_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(id);
  });
}

// Every language change also translates the owners screens.
const baseApplyLang = applyLang;
applyLang = function () {
  baseApplyLang();
  applyOwnersLang();
};

// ---------- Screens ----------

function showMine(id) {
  ALL_SCREENS.forEach((s) => {
    document.getElementById(s).classList.toggle("hidden", s !== id);
  });
}

function leaveMyScreens() {
  MY_SCREENS.forEach((s) => document.getElementById(s).classList.add("hidden"));
}

// The owner buttons on the welcome screen now open separate screens.
showOwner = function (titleKey) {
  showMine(titleKey === "ownerTitleLodging" ? "screenLodging" : "screenMawkibReg");
};

// ---------- Emergency numbers ----------

const emDialog = document.getElementById("emergencyDialog");

function buildEmergencyList() {
  const box = document.getElementById("emList");
  box.textContent = "";
  EMERGENCY_NUMBERS.forEach(({ key, number }) => {
    const a = document.createElement("a");
    a.className = "emCall";
    a.href = "tel:" + number;
    a.textContent = t(key) + "  " + number;
    box.appendChild(a);
  });
}

document.getElementById("emergencyBtn").addEventListener("click", (e) => {
  e.preventDefault();
  buildEmergencyList();
  emDialog.showModal();
});
document.getElementById("emClose").addEventListener("click", () => emDialog.close());

// ---------- Mawkib owner form (preview only) ----------

const mawkibForm = document.getElementById("mawkibForm");
const mrResult = document.getElementById("mrResult");

function showResult(key, ok, fieldId) {
  mrResult.textContent = t(key);
  mrResult.className = ok ? "ok" : "err";
  if (fieldId) document.getElementById(fieldId).focus();
}

mawkibForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = (id) => document.getElementById(id).value.trim();

  const name = v("mrName");
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length < 2 || name.length > 100) return showResult("mrErrName", false, "mrName");

  if (v("mrCountry").length < 2) return showResult("mrErrField", false, "mrCountry");
  if (v("mrGov").length < 2) return showResult("mrErrField", false, "mrGov");
  if (v("mrMawkib").length < 2) return showResult("mrErrField", false, "mrMawkib");

  if (!/^\+?[0-9\u0660-\u0669\u06F0-\u06F9][0-9\u0660-\u0669\u06F0-\u06F9\s-]{6,17}$/.test(v("mrPhone"))) {
    return showResult("mrErrPhone", false, "mrPhone");
  }

  const mid = v("mrId");
  if (mid !== "") {
    if (!/^[A-Za-z0-9\u0660-\u0669\u06F0-\u06F9\-\/ ]{2,40}$/.test(mid)) {
      return showResult("mrErrId", false, "mrId");
    }
    if (v("mrIssuer") === "") return showResult("mrErrIssuer", false, "mrIssuer");
  }

  // Valid. Nothing is sent or stored. Clear the fields.
  mawkibForm.reset();
  showResult("mrOk", true);
});

mawkibForm.addEventListener("input", () => { mrResult.textContent = ""; });

// ---------- Navigation ----------

document.getElementById("mrBack").addEventListener("click", () => {
  mawkibForm.reset();
  mrResult.textContent = "";
  showMine("screenWelcome");
});
document.getElementById("lgBack").addEventListener("click", () => showMine("screenWelcome"));
document.getElementById("lgToMap").addEventListener("click", () => {
  leaveMyScreens();
  enterMap();
});