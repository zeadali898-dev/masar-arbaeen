// ==============================================
// MASAR AL-ARBAEEN
// Version 0.3
// Reverse Transport System
// Owner Registration
// 3D Simulation
//
// Founder: Zaid Ali Mones Alyahya
// ==============================================


// ==============================================
// 1. GENERAL FUNCTIONS
// ==============================================

const getMasarElement = (id) => {

  return document.getElementById(id);

};

function masarText(ar, en) {

  return lang === "ar" ? ar : en;

}

const workDialog =
  getMasarElement("work");


// ==============================================
// 2. DEMONSTRATION SETTINGS
// ==============================================

const TRANSPORT_DEMO = true;


// ==============================================
// 3. IRAQI GOVERNORATES
// ==============================================

const GOVERNORATES = [

  { ar: "الديوانية", en: "Diwaniyah" },

  { ar: "بغداد", en: "Baghdad" },

  { ar: "النجف", en: "Najaf" },

  { ar: "البصرة", en: "Basra" },

  { ar: "بابل", en: "Babil" },

  { ar: "المثنى", en: "Muthanna" },

  { ar: "ذي قار", en: "Dhi Qar" },

  { ar: "ميسان", en: "Maysan" },

  { ar: "واسط", en: "Wasit" },

  { ar: "ديالى", en: "Diyala" },

  { ar: "الأنبار", en: "Anbar" },

  { ar: "صلاح الدين", en: "Salah Al-Din" },

  { ar: "نينوى", en: "Nineveh" },

  { ar: "كركوك", en: "Kirkuk" },

  { ar: "أربيل", en: "Erbil" },

  { ar: "السليمانية", en: "Sulaymaniyah" },

  { ar: "دهوك", en: "Duhok" },

  { ar: "حلبجة", en: "Halabja" },

  { ar: "كربلاء", en: "Karbala" }

];


// ==============================================
// 4. VEHICLE TYPES
// ==============================================

const VEHICLE_TYPES = [

  {
    id: "sedan",
    key: "vehicleSedan",
    passenger: true,
    maxSeats: 4
  },

  {
    id: "van",
    key: "vehicleVan",
    passenger: true,
    maxSeats: 11
  },

  {
    id: "bus",
    key: "vehicleBus",
    passenger: true,
    maxSeats: 60
  },

  {
    id: "cargo",
    key: "vehicleTruck",
    passenger: false
  }

];


// ==============================================
// 5. DEMO TRANSPORT STATIONS
// Fictional data only
// ==============================================

const DEMO_STATIONS = [

  {
    id: "A",

    name: {
      ar: "المحطة التجريبية الأولى",
      en: "Demo Station A"
    },

    distance: 340,

    crowd: 2,

    seats: 5,

    closed: false,

    test: true
  },

  {
    id: "B",

    name: {
      ar: "المحطة التجريبية الثانية",
      en: "Demo Station B"
    },

    distance: 520,

    crowd: 0,

    seats: 8,

    closed: false,

    test: true
  },

  {
    id: "C",

    name: {
      ar: "المحطة التجريبية الثالثة",
      en: "Demo Station C"
    },

    distance: 690,

    crowd: 1,

    seats: 3,

    closed: false,

    test: true
  }

];


// Fictional seat availability
// for the first three destinations only.

const DEMO_SEATS = {

  0: [5, 8, 3],

  1: [10, 0, 9],

  2: [0, 6, 12]

};


// ==============================================
// 6. DIALOG MANAGEMENT
// ==============================================

function openWorkDialog(title, content) {

  workDialog.replaceChildren();

  const closeButton =
    document.createElement("button");

  closeButton.id = "closeWork";

  closeButton.type = "button";

  closeButton.textContent = "×";

  closeButton.setAttribute(
    "aria-label",
    t("close")
  );

  closeButton.addEventListener(
    "click",
    () => workDialog.close()
  );

  const heading =
    document.createElement("h2");

  heading.id = "workDialogTitle";

  heading.textContent = title;

  workDialog.setAttribute(
    "aria-labelledby",
    "workDialogTitle"
  );

  const contentBox =
    document.createElement("div");

  contentBox.id = "workContent";

  contentBox.innerHTML = content;

  workDialog.append(

    closeButton,

    heading,

    contentBox

  );

  if (!workDialog.open) {

    workDialog.showModal();

  }

  workDialog.scrollTop = 0;

}

workDialog.addEventListener(
  "close",
  () => {

    workDialog.replaceChildren();

  }
);


// ==============================================
// 7. FORM COMPONENTS
// ==============================================

function createMasarSelect(

  id,

  label,

  items

) {

  const options = items.map(

    (item, index) => {

      return `

        <option value="${index}">
          ${item}
        </option>

      `;

    }

  ).join("");

  return `

    <label for="${id}">

      ${label}

      <select id="${id}">

        ${options}

      </select>

    </label>

  `;

}

function createMasarInput(

  id,

  label,

  type = "text",

  attributes = "required"

) {

  return `

    <label for="${id}">

      ${label}

      <input
        id="${id}"
        type="${type}"
        autocomplete="off"
        ${attributes}
      >

    </label>

  `;

}

function createGovernorateField() {

  return createMasarSelect(

    "destination",

    t("reverseDestination"),

    GOVERNORATES.map(

      (gov) => gov[lang] || gov.en

    )

  );

}

function createStationField() {

  return createMasarSelect(

    "departureStation",

    t("reverseStation"),

    DEMO_STATIONS.map(

      (station) =>

        station.name[lang] ||

        station.name.en

    )

  );

}


// ==============================================
// 8. REVERSE TRANSPORT MAIN SCREEN
// ==============================================

function openReverseTransport(

  start3D = false

) {

  openWorkDialog(

    t("reverseTitle"),

    `

      <p class="warn">

        ${t("reverseDemo")}

      </p>

      <div class="bar" id="transportRoles">

        <button
          id="transportVisitor"
          type="button"
        >

          ${t("reverseVisitor")}

        </button>

        <button
          id="transportDriver"
          type="button"
        >

          ${t("reverseDriver")}

        </button>

        <button
          id="transportMawkib"
          type="button"
        >

          ${t("reverseMawkib")}

        </button>

      </div>

      <div id="transportFlow"></div>

    `

  );

  const visitorButton =
    getMasarElement("transportVisitor");

  const driverButton =
    getMasarElement("transportDriver");

  const mawkibButton =
    getMasarElement("transportMawkib");

  function selectRole(role) {

    visitorButton.classList.toggle(

      "selected",

      role === "visitor"

    );

    driverButton.classList.toggle(

      "selected",

      role === "driver"

    );

    mawkibButton.classList.toggle(

      "selected",

      role === "mawkib"

    );

    if (role === "visitor") {

      buildVisitorTransport(start3D);

    }

    if (role === "driver") {

      buildDriverTransport();

    }

    if (role === "mawkib") {

      buildMawkibTransport();

    }

  }

  visitorButton.onclick = () => {

    selectRole("visitor");

  };

  driverButton.onclick = () => {

    selectRole("driver");

  };

  mawkibButton.onclick = () => {

    selectRole("mawkib");

  };

  selectRole("visitor");

}


// ==============================================
// 9. VISITOR TRANSPORT SCREEN
// ==============================================

function buildVisitorTransport(

  start3D = false

) {

  const flow =
    getMasarElement("transportFlow");

  flow.innerHTML = `

    ${createGovernorateField()}

    ${createMasarSelect(

      "routePriority",

      masarText(

        "طريقة اختيار المحطة",

        "Station selection method"

      ),

      [

        t("lessCrowded"),

        t("shortestRoute")

      ]

    )}

    ${createMasarSelect(

      "transportScenario",

      masarText(

        "محاكاة الظروف الميدانية",

        "Simulated conditions"

      ),

      [

        masarText(
          "الحالة الاعتيادية",
          "Normal conditions"
        ),

        masarText(
          "امتلاء المحطة B",
          "Station B is full"
        ),

        masarText(
          "إغلاق المسار A",
          "Route A is closed"
        ),

        masarText(
          "انقطاع بيانات الحشود",
          "Crowd data unavailable"
        ),

        masarText(
          "امتلاء جميع المحطات",
          "All stations are full"
        )

      ]

    )}

    <div
      class="box"
      id="transportPlan"
      aria-live="polite">
    </div>

    <canvas
      id="city"
      width="900"
      height="500"
      role="img"
      aria-label="${t("sceneDemo")}">
    </canvas>

    <div class="bar">

      <button
        id="tilt"
        type="button">
      </button>

      <button
        id="night"
        type="button">
      </button>

      <button
        id="rotate"
        type="button">
        ↻ 45°
      </button>

    </div>

    <p class="warn">

      ${t("sceneDemo")}

    </p>

  `;

  let threeD = start3D;

  let nightMode = false;

  let angle = 0;

  function updateSimulation() {

    const destination = Number(

      getMasarElement("destination").value

    );

    const priority = Number(

      getMasarElement("routePriority").value

    );

    const scenario = Number(

      getMasarElement("transportScenario").value

    );

    const stations = getSimulatedStations(

      destination,

      scenario

    );

    const best = chooseBestStation(

      stations,

      priority,

      scenario

    );

    displayStationResults(

      stations,

      best,

      scenario

    );

    getMasarElement("tilt").textContent =

      threeD ? "2D" : "3D";

    getMasarElement("night").textContent =

      nightMode

        ? t("dayMode")

        : t("nightMode");

    drawTransportScene(

      stations,

      best,

      threeD,

      nightMode,

      angle

    );

  }

  getMasarElement("destination")

    .addEventListener(

      "change",

      updateSimulation

    );

  getMasarElement("routePriority")

    .addEventListener(

      "change",

      updateSimulation

    );

  getMasarElement("transportScenario")

    .addEventListener(

      "change",

      updateSimulation

    );

  getMasarElement("tilt")

    .addEventListener("click", () => {

      threeD = !threeD;

      updateSimulation();

    });

  getMasarElement("night")

    .addEventListener("click", () => {

      nightMode = !nightMode;

      updateSimulation();

    });

  getMasarElement("rotate")

    .addEventListener("click", () => {

      angle += Math.PI / 4;

      updateSimulation();

    });

  updateSimulation();

}


// ==============================================
// 10. TRANSPORT SCENARIOS
// ==============================================

function getSimulatedStations(

  destination,

  scenario

) {

  const availability =
    DEMO_SEATS[destination];

  if (!availability) {

    return [];

  }

  const stations = DEMO_STATIONS.map(

    (station, index) => {

      return {

        ...station,

        seats: availability[index]

      };

    }

  );

  // Station B full

  if (scenario === 1) {

    stations[1].seats = 0;

  }

  // Route A closed

  if (scenario === 2) {

    stations[0].closed = true;

  }

  // Crowd data unavailable

  if (scenario === 3) {

    stations.forEach((station) => {

      station.crowd = null;

    });

  }

  // All stations full

  if (scenario === 4) {

    stations.forEach((station) => {

      station.seats = 0;

    });

  }

  return stations;

}


// ==============================================
// 11. STATION SELECTION ALGORITHM
// Demonstration only
// ==============================================

function chooseBestStation(

  stations,

  priority,

  scenario

) {

  if (

    !stations.length ||

    scenario === 3

  ) {

    return null;

  }

  const available = stations.filter(

    (station) => {

      return (

        station.closed === false &&

        station.seats > 0 &&

        station.crowd !== null

      );

    }

  );

  if (available.length === 0) {

    return null;

  }

  if (priority === 0) {

    // Lower crowding, then distance

    available.sort((a, b) => {

      return (

        a.crowd - b.crowd ||

        a.distance - b.distance

      );

    });

  } else {

    // Shortest simulated distance

    available.sort((a, b) => {

      return a.distance - b.distance;

    });

  }

  return available[0];

}


// ==============================================
// 12. DISPLAY TRANSPORT RESULTS
// ==============================================

function displayStationResults(

  stations,

  best,

  scenario

) {

  const box =
    getMasarElement("transportPlan");

  box.replaceChildren();

  const heading =
    document.createElement("strong");

  if (stations.length === 0) {

    heading.textContent =

      masarText(

        "لا توجد بيانات تجريبية لهذه المحافظة حالياً.",

        "No demonstration data for this governorate."

      );

    box.appendChild(heading);

    return;

  }

  if (scenario === 3) {

    heading.textContent =
      t("crowdUnavailable");

  } else if (best) {

    heading.textContent =

      masarText(

        "نتيجة المحاكاة: ",

        "Simulation result: "

      ) +

      best.name[lang];

  } else {

    heading.textContent =

      masarText(

        "لا توجد محطة متاحة حالياً.",

        "No available station."

      );

  }

  box.appendChild(heading);

  const crowdLabels = [

    t("crowdLow"),

    t("crowdMedium"),

    t("crowdHigh")

  ];

  stations.forEach((station) => {

    const row =
      document.createElement("div");

    const title =
      document.createElement("strong");

    title.textContent =

      station.name[lang] +

      " (" +

      station.id +

      ")";

    const distance =
      document.createElement("p");

    distance.textContent =

      t("estimatedDistance") +

      ": " +

      station.distance +

      " " +

      t("unitM");

    const seats =
      document.createElement("p");

    seats.textContent =

      t("reverseSeats") +

      ": " +

      station.seats;

    const crowd =
      document.createElement("p");

    crowd.textContent =

      t("crowdLevel") +

      ": " +

      (

        station.crowd === null

          ? t("crowdUnknown")

          : crowdLabels[station.crowd]

      );

    const status =
      document.createElement("p");

    if (station.closed) {

      status.textContent =
        t("reverseClosed");

      status.style.color = "#b91c1c";

    } else if (station.seats === 0) {

      status.textContent =
        t("reverseFull");

      status.style.color = "#b45309";

    } else {

      status.textContent =
        t("reverseAvailable");

      status.style.color = "#176b50";

    }

    if (

      best &&

      station.id === best.id

    ) {

      row.style.background = "#e3f3e9";

      row.style.padding = "12px";

      row.style.borderRadius = "12px";

    }

    row.append(

      title,

      distance,

      seats,

      crowd,

      status

    );

    box.appendChild(row);

  });

}


// ==============================================
// 13. 3D TRANSPORT SIMULATION
// Fictional geometry
// ==============================================

function drawTransportScene(

  stations,

  best,

  threeD,

  dark,

  angle

) {

  const canvas =
    getMasarElement("city");

  if (!canvas) {

    return;

  }

  const ctx =
    canvas.getContext("2d");

  if (!ctx) {

    return;

  }

  const width = canvas.width;

  const height = canvas.height;

  ctx.clearRect(

    0,

    0,

    width,

    height

  );

  ctx.fillStyle = dark

    ? "#102630"

    : "#e3eee8";

  ctx.fillRect(

    0,

    0,

    width,

    height

  );

  if (!stations.length) {

    ctx.fillStyle = dark

      ? "#ffffff"

      : "#17382b";

    ctx.font = "bold 24px Arial";

    ctx.textAlign = "center";

    ctx.fillText(

      t("reverseNoData"),

      width / 2,

      height / 2,

      width - 40

    );

    return;

  }

  // Projection

  function project(x, y, z = 0) {

    const rotatedX =

      x * Math.cos(angle) -

      y * Math.sin(angle);

    const rotatedY =

      x * Math.sin(angle) +

      y * Math.cos(angle);

    return [

      width / 2 +

      rotatedX * (threeD ? 1.35 : 1),

      height / 2 +

      rotatedY * (threeD ? 0.72 : 1) -

      (threeD ? z : 0)

    ];

  }

  // Draw a polygon

  function polygon(points, color) {

    ctx.fillStyle = color;

    ctx.beginPath();

    points.forEach((point, index) => {

      if (index === 0) {

        ctx.moveTo(

          point[0],

          point[1]

        );

      } else {

        ctx.lineTo(

          point[0],

          point[1]

        );

      }

    });

    ctx.closePath();

    ctx.fill();

  }

  // Buildings

  const buildings = [];

  for (let i = -3; i < 3; i++) {

    for (let j = -3; j < 3; j++) {

      const x = i * 52 + 26;

      const y = j * 52 + 26;

      const buildingHeight =

        12 +

        (

          (i + 3) * 17 +

          (j + 3) * 29

        ) % 58;

      function face(z) {

        return [

          [-18, -18],

          [18, -18],

          [18, 18],

          [-18, 18]

        ].map(([a, b]) => {

          return project(

            x + a,

            y + b,

            z

          );

        });

      }

      buildings.push({

        base: face(0),

        roof: face(buildingHeight),

        depth: project(x, y)[1]

      });

    }

  }

  buildings.sort(

    (a, b) => a.depth - b.depth

  );

  buildings.forEach((building) => {

    const bottom = building.base;

    const top = building.roof;

    if (threeD) {

      for (let k = 0; k < 4; k++) {

        const next = (k + 1) % 4;

        const color = k % 2

          ? dark

            ? "#295067"

            : "#90aaa5"

          : dark

            ? "#386278"

            : "#b1c5bd";

        polygon(

          [

            bottom[k],

            bottom[next],

            top[next],

            top[k]

          ],

          color

        );

      }

    }

    polygon(

      top,

      dark

        ? "#507384"

        : "#fffdf5"

    );

  });

  // Fictional station positions

  const stationPoints = [

    [-168, 0],

    [0, -168],

    [168, 0]

  ];

  ctx.font = "bold 24px Arial";

  ctx.textAlign = "center";

  ctx.textBaseline = "middle";

  stationPoints.forEach(

    ([x, y], index) => {

      const station = stations[index];

      if (!station) {

        return;

      }

      const end = project(x, y);

      const start = project(0, 0);

      let color = "#727f86";

      if (

        station.closed ||

        station.seats === 0

      ) {

        color = "#b91c1c";

      } else if (

        best &&

        station.id === best.id

      ) {

        color = "#008665";

      }

      ctx.strokeStyle = color;

      ctx.lineWidth = 8;

      ctx.beginPath();

      ctx.moveTo(

        start[0],

        start[1]

      );

      ctx.lineTo(

        end[0],

        end[1]

      );

      ctx.stroke();

      ctx.fillStyle = color;

      ctx.beginPath();

      ctx.arc(

        end[0],

        end[1],

        22,

        0,

        Math.PI * 2

      );

      ctx.fill();

      ctx.fillStyle = "#ffffff";

      ctx.fillText(

        station.id,

        end[0],

        end[1]

      );

    }

  );

  // Simulated starting point

  const origin = project(0, 0);

  ctx.fillStyle = "#1763d4";

  ctx.beginPath();

  ctx.arc(

    origin[0],

    origin[1],

    14,

    0,

    Math.PI * 2

  );

  ctx.fill();

  ctx.strokeStyle = "#ffffff";

  ctx.lineWidth = 3;

  ctx.stroke();

  // Simulation label

  ctx.fillStyle = dark

    ? "#ffffff"

    : "#17382b";

  ctx.font = "bold 20px Arial";

  ctx.fillText(

    masarText(

      "محاكاة افتراضية",

      "Fictional simulation"

    ),

    width / 2,

    height - 22

  );

}


// ==============================================
// 14. DRIVER TRANSPORT FORM
// ==============================================

function buildDriverTransport() {

  const flow =
    getMasarElement("transportFlow");

  flow.innerHTML = `

    <form id="driverForm">

      ${createGovernorateField()}

      ${createStationField()}

      ${createMasarSelect(

        "vehicleType",

        t("reverseVehicle"),

        VEHICLE_TYPES.map(

          (vehicle) => t(vehicle.key)

        )

      )}

      <div id="vehicleCapacity"></div>

      ${createMasarInput(

        "departureTime",

        t("reverseDeparture"),

        "datetime-local"

      )}

      <button
        type="submit"
        class="action">

        ${t("reversePreview")}

      </button>

      <output
        id="driverResult"
        aria-live="polite">
      </output>

    </form>

  `;

  const vehicleSelect =
    getMasarElement("vehicleType");

  function updateCapacity() {

    const vehicle = VEHICLE_TYPES[

      Number(vehicleSelect.value)

    ];

    const container =
      getMasarElement("vehicleCapacity");

    if (vehicle.passenger) {

      container.innerHTML =

        createMasarInput(

          "availableSeats",

          t("reverseSeats"),

          "number",

          `min="1"
           max="${vehicle.maxSeats}"
           step="1"
           required`

        );

    } else {

      container.innerHTML =

        createMasarInput(

          "cargoWeight",

          t("cargoCapacity"),

          "number",

          'min="1" step="1" required'

        );

    }

    getMasarElement(
      "driverResult"
    ).textContent = "";

  }

  vehicleSelect.addEventListener(

    "change",

    updateCapacity

  );

  updateCapacity();

  const form =
    getMasarElement("driverForm");

  form.addEventListener(

    "submit",

    (event) => {

      event.preventDefault();

      const vehicle = VEHICLE_TYPES[

        Number(vehicleSelect.value)

      ];

      const destination =

        GOVERNORATES[

          Number(

            getMasarElement(
              "destination"
            ).value

          )

        ];

      const station =

        DEMO_STATIONS[

          Number(

            getMasarElement(
              "departureStation"
            ).value

          )

        ];

      const amount = vehicle.passenger

        ? getMasarElement(
            "availableSeats"
          ).value

        : getMasarElement(
            "cargoWeight"
          ).value;

      const departure =

        getMasarElement(
          "departureTime"
        ).value;

      const result =

        getMasarElement("driverResult");

      result.textContent = [

        destination[lang],

        station.name[lang],

        t(vehicle.key),

        vehicle.passenger

          ? t("reverseSeats") + ": " + amount

          : t("cargoCapacity") + ": " + amount,

        departure.replace("T", " "),

        t("reverseDemo")

      ].join(" • ");

    }

  );

  form.addEventListener(

    "input",

    () => {

      getMasarElement(
        "driverResult"
      ).textContent = "";

    }

  );

}


// ==============================================
// 15. MAWKIB TRANSPORT REQUEST
// ==============================================

function buildMawkibTransport() {

  const flow =
    getMasarElement("transportFlow");

  flow.innerHTML = `

    <form id="mawkibTransportForm">

      ${createMasarInput(

        "transportMawkibName",

        t("mrMawkibLabel"),

        "text",

        'maxlength="100" required'

      )}

      ${createGovernorateField()}

      ${createStationField()}

      ${createMasarInput(

        "passengerCount",

        t("reversePassengers"),

        "number",

        'min="1" step="1" required'

      )}

      ${createMasarInput(

        "groupDeparture",

        t("reverseDeparture"),

        "datetime-local"

      )}

      <button
        type="submit"
        class="action">

        ${t("reversePreview")}

      </button>

      <output
        id="mawkibTransportResult"
        aria-live="polite">
      </output>

    </form>

  `;

  const form =
    getMasarElement("mawkibTransportForm");

  form.addEventListener(

    "submit",

    (event) => {

      event.preventDefault();

      const name =

        getMasarElement(
          "transportMawkibName"
        ).value.trim();

      const destination =

        GOVERNORATES[

          Number(

            getMasarElement(
              "destination"
            ).value

          )

        ];

      const station =

        DEMO_STATIONS[

          Number(

            getMasarElement(
              "departureStation"
            ).value

          )

        ];

      const passengers =

        getMasarElement(
          "passengerCount"
        ).value;

      const departure =

        getMasarElement(
          "groupDeparture"
        ).value;

      const output =

        getMasarElement(
          "mawkibTransportResult"
        );

      if (name.length < 2) {

        output.textContent =
          t("mrErrField");

        return;

      }

      output.textContent = [

        name,

        destination[lang],

        station.name[lang],

        t("reversePassengers") +

          ": " +

          passengers,

        departure.replace("T", " "),

        t("reverseDemo")

      ].join(" • ");

    }

  );

  form.addEventListener(

    "input",

    () => {

      getMasarElement(
        "mawkibTransportResult"
      ).textContent = "";

    }

  );

}


// ==============================================
// 16. OWNER REGISTRATION
// Connected to app.js
// ==============================================

function ownerDemo(hotel = false) {

  if (hotel) {

    buildHotelRegistration();

  } else {

    buildMawkibRegistration();

  }

}


// ==============================================
// 17. MAWKIB REGISTRATION FORM
// ==============================================

function buildMawkibRegistration() {

  openWorkDialog(

    t("mrTitle"),

    `

      <p>${t("mrFree")}</p>

      <p class="warn">

        ${t("mrNotice")}

      </p>

      <form id="mawkibRegistration">

        ${createMasarInput(

          "mrName",

          t("mrNameLabel"),

          "text",

          'maxlength="100" required'

        )}

        ${createMasarInput(

          "mrCountry",

          t("mrCountryLabel"),

          "text",

          'maxlength="60" required'

        )}

        ${createMasarInput(

          "mrGov",

          t("mrGovLabel"),

          "text",

          'maxlength="60" required'

        )}

        ${createMasarInput(

          "mrMawkib",

          t("mrMawkibLabel"),

          "text",

          'maxlength="100" required'

        )}

        ${createMasarInput(

          "mrPhone",

          t("mrPhoneLabel"),

          "tel",

          'maxlength="20" dir="ltr" required'

        )}

        ${createMasarInput(

          "mrId",

          t("mrIdLabel"),

          "text",

          'maxlength="40"'

        )}

        ${createMasarSelect(

          "mrIssuer",

          t("mrIssuerLabel"),

          [

            t("mrIssuerNone"),

            t("mrIssuerHussain"),

            t("mrIssuerAbbas"),

            t("mrIssuerOther")

          ]

        )}

        ${createMasarInput(

          "mrServices",

          t("mrServices"),

          "text",

          'maxlength="200" required'

        )}

        ${createMasarInput(

          "mrHours",

          t("mrHours"),

          "text",

          'maxlength="100" required'

        )}

        <button
          type="submit"
          class="action">

          ${t("mrSubmit")}

        </button>

        <output
          id="mrResult"
          aria-live="polite">
        </output>

      </form>

    `

  );

  const form =
    getMasarElement("mawkibRegistration");

  const result =
    getMasarElement("mrResult");

  form.addEventListener(

    "submit",

    (event) => {

      event.preventDefault();

      function value(id) {

        return getMasarElement(
          id
        ).value.trim();

      }

      function showError(key, field) {

        result.textContent = t(key);

        result.style.color = "#b91c1c";

        getMasarElement(field).focus();

      }

      const ownerName = value("mrName");

      const words =

        ownerName.split(/\s+/)

          .filter(Boolean);

      if (words.length < 2) {

        showError(

          "mrErrName",

          "mrName"

        );

        return;

      }

      const fields = [

        "mrCountry",

        "mrGov",

        "mrMawkib",

        "mrServices",

        "mrHours"

      ];

      for (const field of fields) {

        if (value(field).length < 2) {

          showError(

            "mrErrField",

            field

          );

          return;

        }

      }

      const phone = value("mrPhone")

        .replace(

          /[٠-٩]/g,

          (number) => String(

            number.charCodeAt(0) - 1632

          )

        )

        .replace(

          /[۰-۹]/g,

          (number) => String(

            number.charCodeAt(0) - 1776

          )

        )

        .replace(/[\s-]/g, "");

      const phonePattern =

        /^\+[1-9]\d{6,14}$/;

      if (!phonePattern.test(phone)) {

        showError(

          "mrErrPhone",

          "mrPhone"

        );

        return;

      }

      const identity = value("mrId");

      if (identity !== "") {

        const identityPattern =

          /^[A-Za-z0-9\u0660-\u0669\u06F0-\u06F9\-\/ ]{2,40}$/;

        if (!identityPattern.test(identity)) {

          showError(

            "mrErrId",

            "mrId"

          );

          return;

        }

        if (value("mrIssuer") === "0") {

          showError(

            "mrErrIssuer",

            "mrIssuer"

          );

          return;

        }

      }

      result.style.color = "#176b50";

      result.textContent = t("mrOk");

      // Preview only.
      // No personal data is transmitted.
      // No personal data is saved.

      form.reset();

    }

  );

  form.addEventListener(

    "input",

    () => {

      result.textContent = "";

    }

  );

}


// ==============================================
// 18. HOTEL REGISTRATION SCREEN
// ==============================================

function buildHotelRegistration() {

  openWorkDialog(

    t("lgTitle"),

    `

      <p class="warn">

        ${t("lgMsg")}

      </p>

      <div class="box">

        <strong>

          ${t("lodgingOwnerBtn")}

        </strong>

        <p>

          ${t("lodgingNote")}

        </p>

      </div>

      <button
        id="hotelBrowseMap"
        class="action"
        type="button">

        ${t("lgToMap")}

      </button>

      <button
        id="hotelBack"
        type="button">

        ${t("lgBack")}

      </button>

    `

  );

  getMasarElement("hotelBrowseMap")

    .addEventListener("click", () => {

      workDialog.close();

      enterMap();

    });

  getMasarElement("hotelBack")

    .addEventListener("click", () => {

      workDialog.close();

    });

}


// ==============================================
// 19. MAIN APPLICATION CONNECTIONS
// ==============================================

// Reverse transport from welcome screen

getMasarElement("depart")

  .addEventListener("click", () => {

    openReverseTransport(false);

  });


// Reverse transport from map

getMasarElement("mapReturn")

  .addEventListener("click", () => {

    openReverseTransport(false);

  });


// Open 3D simulation

getMasarElement("scene")

  .addEventListener("click", () => {

    openReverseTransport(true);

  });


// ==============================================
// 20. INITIALIZATION
// ==============================================

console.log(

  "Masar Al-Arbaeen Reverse Transport v0.3 initialized"

);

// ==============================================
// END OF RETURN.JS
// ==============================================