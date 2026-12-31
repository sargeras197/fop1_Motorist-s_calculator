"use strict";

const calculators = [
  { id: "trip", name: "Вартість поїздки", icon: "↗", description: "Дізнайтеся повну вартість маршруту та розділіть витрати між пасажирами." },
  { id: "payback", name: "Окупність ГБО / електро", icon: "↻", description: "Порівняйте вартість пального й визначте, коли альтернативне авто окупиться." },
  { id: "ownership", name: "Вартість володіння", icon: "▣", description: "Порахуйте всі витрати на авто за рік, місяць і кожен кілометр." },
  { id: "import", name: "Розмитнення авто", icon: "⌂", description: "Оцініть вартість імпорту авто в Україну з основними податками та витратами." },
  { id: "tires", name: "Розмір шин", icon: "◉", description: "Порівняйте розміри шин і дізнайтеся, як зміняться кліренс та покази спідометра." },
  { id: "braking", name: "Гальмівний шлях", icon: "⊙", description: "Оцініть гальмівний шлях з урахуванням швидкості та дорожнього покриття." },
  { id: "units", name: "Перерахунок одиниць", icon: "⇄", description: "Швидко переведіть витрату пального, тиск у шинах або відстань." }
];

const fields = {
  distance: { label: "Відстань", unit: "км", value: 250, min: 0, step: 1 },
  consumption: { label: "Витрата пального", unit: "л / 100 км", value: 8, min: 0, step: 0.1 },
  fuelPrice: { label: "Ціна пального", unit: "₴ / л", value: 55, min: 0, step: 0.1 },
  passengers: { label: "Кількість пасажирів", unit: "осіб", value: 2, min: 1, step: 1 },
  extras: { label: "Платні дороги та паркінг", unit: "₴", value: 0, min: 0, step: 1 },
  price: { label: "Ціна за літр", unit: "₴ / л", value: 55, min: 0, step: 0.1 },
  annualKm: { label: "Річний пробіг", unit: "км / рік", value: 15000, min: 0, step: 100 },
  retrofit: { label: "Вартість встановлення / переплати", unit: "₴", value: 45000, min: 0, step: 500 },
  maintenance: { label: "Додаткове ТО", unit: "₴ / рік", value: 2500, min: 0, step: 100 },
  altPrice: { label: "Ціна газу / електроенергії", unit: "₴ / л", value: 30, min: 0, step: 0.1 },
  altConsumption: { label: "Витрата газу / бензину", unit: "л / 100 км", value: 9.5, min: 0, step: 0.1 },
  annualInsurance: { label: "Страхування", unit: "₴ / рік", value: 8000, min: 0, step: 100 },
  annualService: { label: "Планове ТО", unit: "₴ / рік", value: 10000, min: 0, step: 100 },
  annualTires: { label: "Шини, зберігання та монтаж", unit: "₴ / рік", value: 8000, min: 0, step: 100 },
  annualParking: { label: "Мийки та паркінг", unit: "₴ / рік", value: 6000, min: 0, step: 100 },
  depreciation: { label: "Амортизація", unit: "₴ / рік", value: 50000, min: 0, step: 500 },
  carPrice: { label: "Ціна авто за кордоном", unit: "€", value: 10000, min: 0, step: 100 },
  engine: { label: "Об'єм двигуна", unit: "см³", value: 1600, min: 0, step: 100 },
  age: { label: "Вік авто (для акцизу)", unit: "років", value: 5, min: 0, step: 1 },
  delivery: { label: "Доставка до кордону", unit: "€", value: 1000, min: 0, step: 50 },
  extraCosts: { label: "Брокер, сертифікація та послуги", unit: "€", value: 500, min: 0, step: 50 },
  exchange: { label: "Курс євро", unit: "₴ / €", value: 47, min: 0, step: 0.1 },
  battery: { label: "Ємність батареї", unit: "кВт·год", value: 60, min: 0, step: 1 },
  registrationFee: { label: "Реєстрація та номери", unit: "₴", value: 1360, min: 0, step: 10 },
  oldWidth: { label: "Ширина старої шини", unit: "мм", value: 205, min: 1, step: 1 },
  oldAspect: { label: "Профіль старої шини", unit: "%", value: 55, min: 1, step: 1 },
  oldRim: { label: "Діаметр старого диска", unit: "дюймів", value: 16, min: 1, step: 1 },
  newWidth: { label: "Ширина нової шини", unit: "мм", value: 215, min: 1, step: 1 },
  newAspect: { label: "Профіль нової шини", unit: "%", value: 50, min: 1, step: 1 },
  newRim: { label: "Діаметр нового диска", unit: "дюймів", value: 17, min: 1, step: 1 },
  speed: { label: "Швидкість", unit: "км / год", value: 80, min: 0, step: 1 },
  reaction: { label: "Час реакції водія", unit: "секунд", value: 1.5, min: 0, step: 0.1 },
  conversion: { label: "Значення для конвертації", unit: "", value: 10, min: 0, step: 0.1 }
};

const selectOptions = {
  fuelType: [
    ["petrol", "Бензин"],
    ["diesel", "Дизель"],
    ["hybrid", "Гібрид"],
    ["electric", "Електро"]
  ],
  road: [
    ["dry", "Сухий асфальт"],
    ["wet", "Мокрий асфальт"],
    ["snow", "Сніг"],
    ["ice", "Ожеледь"]
  ],
  unitType: [
    ["economy", "Витрата пального"],
    ["pressure", "Тиск у шинах"],
    ["distance", "Відстань"]
  ],
  direction: [
    ["toMetric", "У метричну систему"],
    ["toImperial", "В американську систему"]
  ]
};

const configs = {
  trip: { modes: [{ id: "fuel", label: "Витрати на пальне" }, { id: "electric", label: "Електропоїздка" }] },
  payback: { modes: [{ id: "lpg", label: "Окупність ГБО" }, { id: "electric", label: "Електроавто" }] },
  ownership: { modes: [{ id: "full", label: "Повна вартість" }] },
  import: { modes: [{ id: "used", label: "Вживане авто" }, { id: "electric", label: "Електроавто" }] },
  tires: { modes: [{ id: "size", label: "Порівняння розмірів" }] },
  braking: { modes: [{ id: "distance", label: "Гальмівний шлях" }] },
  units: { modes: [{ id: "economy", label: "Витрата пального" }, { id: "pressure", label: "Тиск у шинах" }, { id: "distance", label: "Відстань" }] }
};

const state = { calculator: "trip", mode: "fuel", toastTimer: null };
const nav = document.getElementById("calculator-nav");
const tabs = document.getElementById("mode-tabs");
const formFields = document.getElementById("form-fields");
const results = document.getElementById("results");
const form = document.getElementById("calculator-form");

function makeField(id, customLabel) {
  const definition = fields[id];
  const label = customLabel || definition.label;
  const wrapper = document.createElement("div");
  wrapper.className = "field";
  const labelElement = document.createElement("label");
  labelElement.htmlFor = `field-${id}`;
  labelElement.append(document.createTextNode(label));
  const unit = document.createElement("span");
  unit.className = "field-unit";
  unit.textContent = definition.unit;
  labelElement.append(unit);
  wrapper.append(labelElement);
  const input = document.createElement("input");
  input.id = `field-${id}`;
  input.name = id;
  input.type = "number";
  input.min = String(definition.min);
  input.step = String(definition.step);
  input.value = String(definition.value);
  input.inputMode = "decimal";
  input.required = true;
  input.setAttribute("aria-label", `${label}${definition.unit ? `, ${definition.unit}` : ""}`);
  wrapper.append(input);
  return wrapper;
}

function makeSelect(id, label, options) {
  const wrapper = document.createElement("div");
  wrapper.className = "field";
  const labelElement = document.createElement("label");
  labelElement.htmlFor = `field-${id}`;
  labelElement.textContent = label;
  wrapper.append(labelElement);
  const select = document.createElement("select");
  select.id = `field-${id}`;
  select.name = id;
  for (const [value, text] of options) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    select.append(option);
  }
  if (id === "fuelType" && state.mode === "electric") select.value = "electric";
  wrapper.append(select);
  return wrapper;
}

function setFieldUnit(id, unit) {
  const input = formFields.querySelector(`[name="${id}"]`);
  const field = input.closest(".field");
  field.querySelector(".field-unit").textContent = unit;
  const label = field.querySelector("label").firstChild.textContent;
  input.setAttribute("aria-label", `${label}, ${unit}`);
}

function renderNav() {
  nav.replaceChildren();
  for (const calculator of calculators) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `nav-item${calculator.id === state.calculator ? " active" : ""}`;
    button.setAttribute("aria-current", calculator.id === state.calculator ? "page" : "false");
    button.innerHTML = `<span class="nav-icon" aria-hidden="true">${calculator.icon}</span><span></span>`;
    button.lastElementChild.textContent = calculator.name;
    button.addEventListener("click", () => selectCalculator(calculator.id));
    nav.append(button);
  }
}

function renderModes() {
  tabs.replaceChildren();
  for (const mode of configs[state.calculator].modes) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `tab-button${mode.id === state.mode ? " active" : ""}`;
    button.textContent = mode.label;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(mode.id === state.mode));
    button.addEventListener("click", () => {
      state.mode = mode.id;
      renderModes();
      renderFields();
      calculate();
    });
    tabs.append(button);
  }
  tabs.hidden = configs[state.calculator].modes.length === 1;
}

function selectCalculator(id) {
  state.calculator = id;
  state.mode = configs[id].modes[0].id;
  const calculator = calculators.find(item => item.id === id);
  document.getElementById("calculator-title").textContent = calculator.name;
  document.getElementById("calculator-description").textContent = calculator.description;
  document.getElementById("breadcrumb-current").textContent = calculator.name;
  renderNav();
  renderModes();
  renderFields();
  calculate();
}

function renderFields() {
  formFields.replaceChildren();
  const add = (id, label) => formFields.append(makeField(id, label));
  const addSelect = (id, label, options) => formFields.append(makeSelect(id, label, options));
  switch (state.calculator) {
    case "trip":
      add("distance");
      if (state.mode === "electric") {
        add("consumption", "Витрата електроенергії");
        add("fuelPrice", "Ціна електроенергії");
        formFields.children[1].querySelector("input").value = "18";
        formFields.children[2].querySelector("input").value = "4";
        setFieldUnit("consumption", "кВт·год / 100 км");
        setFieldUnit("fuelPrice", "₴ / кВт·год");
      } else {
        add("consumption", "Витрата пального");
        add("fuelPrice", "Ціна пального");
        setFieldUnit("consumption", "л / 100 км");
      }
      add("passengers");
      add("extras");
      break;
    case "payback":
      add("price", "Ціна бензину");
      add("consumption", "Витрата бензину");
      add("altPrice", state.mode === "electric" ? "Ціна електроенергії" : "Ціна газу");
      add("altConsumption", state.mode === "electric" ? "Витрата електроенергії" : "Витрата газу");
      if (state.mode === "electric") {
        formFields.children[2].querySelector("input").value = "4";
        formFields.children[3].querySelector("input").value = "18";
        setFieldUnit("altPrice", "₴ / кВт·год");
        setFieldUnit("altConsumption", "кВт·год / 100 км");
      }
      add("annualKm");
      add("retrofit", state.mode === "electric" ? "Переплата за електроавто" : "Вартість встановлення ГБО");
      add("maintenance");
      break;
    case "ownership":
      add("annualKm");
      add("consumption");
      add("fuelPrice");
      add("annualInsurance");
      add("annualService");
      add("annualTires");
      add("annualParking");
      add("depreciation");
      break;
    case "import":
      addSelect("fuelType", "Тип пального", selectOptions.fuelType);
      add("carPrice");
      add("engine");
      add("age");
      add("delivery");
      add("extraCosts");
      add("exchange");
      add("registrationFee");
      add("battery", "Ємність батареї (для електро)");
      formFields.lastElementChild.hidden = form.elements.fuelType.value !== "electric";
      break;
    case "tires":
      add("oldWidth", "Ширина старої шини");
      add("oldAspect", "Профіль старої шини");
      add("oldRim", "Діаметр старого диска");
      add("newWidth", "Ширина нової шини");
      add("newAspect", "Профіль нової шини");
      add("newRim", "Діаметр нового диска");
      break;
    case "braking":
      add("speed");
      addSelect("road", "Стан дороги", selectOptions.road);
      add("reaction");
      break;
    case "units":
      addSelect("unitType", "Що конвертуємо?", selectOptions.unitType);
      add("conversion");
      addSelect("direction", "Напрямок", selectOptions.direction);
      break;
  }
  form.addEventListener("input", calculate);
  form.addEventListener("change", handleFieldChange);
}

function handleFieldChange() {
  const batteryField = form.querySelector('[name="battery"]');
  if (batteryField) batteryField.closest(".field").hidden = form.elements.fuelType.value !== "electric";
  calculate();
}

function readValues() {
  const values = {};
  for (const element of form.elements) {
    if (element.name) values[element.name] = element.type === "number" ? Number(element.value) : element.value;
  }
  return values;
}

function money(value, currency = "₴") {
  if (!Number.isFinite(value)) return "—";
  return `${new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 }).format(Math.round(value))} ${currency}`;
}

function number(value, digits = 1) {
  if (!Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("uk-UA", { maximumFractionDigits: digits }).format(value);
}

function item(label, value, options = {}) {
  return { label, value, ...options };
}

function compute(v) {
  switch (state.calculator) {
    case "trip": {
      const total = v.distance * v.consumption * v.fuelPrice / 100 + v.extras;
      const perPassenger = total / v.passengers;
      return [
        item("Загальна вартість", money(total), { primary: true }),
        item("На одного пасажира", money(perPassenger), { primary: true }),
        item("Вартість 1 км", v.distance > 0 ? money(total / v.distance) : "—"),
        item("Вартість енергії", money(v.distance * v.consumption * v.fuelPrice / 100)),
        item("Платні дороги та паркінг", money(v.extras))
      ];
    }
    case "payback": {
      const baseline = v.consumption * v.price / 100;
      const alternative = v.altConsumption * v.altPrice / 100;
      const netSavingPerKm = baseline - alternative - v.maintenance / Math.max(v.annualKm, 1);
      const annualSaving = netSavingPerKm * v.annualKm;
      const months = annualSaving > 0 ? v.retrofit / annualSaving * 12 : Infinity;
      const years = [1, 3, 5].map(period => item(`Чиста економія за ${period} ${period === 1 ? "рік" : "роки"}`, money(annualSaving * period - v.retrofit)));
      return [
        item("Економія на 100 км", money(netSavingPerKm * 100), { primary: true }),
        item("Окупність", Number.isFinite(months) ? `${number(months, 1)} міс.` : "Не окупиться", { primary: true, note: "за вказаного пробігу" }),
        item("До окупності", annualSaving > 0 ? `${number(v.retrofit / netSavingPerKm, 0)} км` : "—"),
        ...years
      ];
    }
    case "ownership": {
      const fuel = v.annualKm * v.consumption * v.fuelPrice / 100;
      const annual = fuel + v.annualInsurance + v.annualService + v.annualTires + v.annualParking + v.depreciation;
      return [
        item("Витрати за місяць", money(annual / 12), { primary: true }),
        item("Вартість 1 км", v.annualKm > 0 ? money(annual / v.annualKm) : "—", { primary: true }),
        item("Витрати за рік", money(annual)),
        item("Пальне на рік", money(fuel)),
        item("Страхування, ТО, гума та паркінг", money(v.annualInsurance + v.annualService + v.annualTires + v.annualParking)),
        item("Амортизація за рік", money(v.depreciation))
      ];
    }
    case "import": {
      const customsValue = v.carPrice + v.delivery;
      const age = Math.min(Math.max(v.age, 1), 15);
      const engineLiters = v.engine / 1000;
      const exciseRate = v.fuelType === "diesel"
        ? (v.engine > 3500 ? 150 : 75)
        : (v.engine > 3000 ? 100 : 50);
      const excise = v.fuelType === "electric" ? v.battery : engineLiters * exciseRate * age;
      const duty = v.fuelType === "electric" ? 0 : customsValue * 0.1;
      const vat = (customsValue + duty + excise) * 0.2;
      const pensionBase = (customsValue + duty + excise) * v.exchange;
      const pensionRate = v.fuelType === "electric" ? 0 : pensionBase <= 549120 ? 0.03 : pensionBase <= 965120 ? 0.04 : 0.05;
      const pension = pensionBase * pensionRate;
      const total = (customsValue + duty + excise + vat) * v.exchange + v.extraCosts * v.exchange + pension + v.registrationFee;
      return [
        item("Орієнтовно «під ключ»", money(total), { primary: true }),
        item("Мито", money(duty * v.exchange)),
        item("Акциз", money(excise * v.exchange), {
          note: v.fuelType === "electric"
            ? "€1 за 1 кВт·год ємності батареї"
            : `€${exciseRate} × ${number(engineLiters, 2)} л × коефіцієнт віку ${age}`
        }),
        item("ПДВ", money(vat * v.exchange)),
        item("Пенсійний фонд", money(pension)),
        item("Реєстрація та номери", money(v.registrationFee)),
        item("Брокер, сертифікація та послуги", money(v.extraCosts * v.exchange)),
        item("Митна вартість", money(customsValue * v.exchange)),
        item("Ставка пенсійного збору", `${number(pensionRate * 100, 0)}%`, {
          note: "Пороги 2026 року · електромобілі звільнені",
          link: "https://hsc.gov.ua/2026/01/01/pensijnij-zbir-pri-pershij-reyestratsiyi-legkovogo-avtomobilya-v-ukrayini-u-2026-rotsi/"
        }),
        item("Курс євро", `${number(v.exchange, 2)} ₴`, { note: "Орієнтовні ставки 2026 року. Перевірте актуальні тарифи перед купівлею." })
      ];
    }
    case "tires": {
      const oldDiameter = v.oldWidth * v.oldAspect / 100 * 2 + v.oldRim * 25.4;
      const newDiameter = v.newWidth * v.newAspect / 100 * 2 + v.newRim * 25.4;
      const delta = newDiameter - oldDiameter;
      const speed = 100 * newDiameter / oldDiameter;
      const percent = delta / oldDiameter * 100;
      return [
        item("Зміна кліренсу", `${delta > 0 ? "+" : ""}${number(delta / 2)} мм`, { primary: true }),
        item("Реальна швидкість", `${number(speed)} км/год`, { primary: true, note: "коли спідометр показує 100" }),
        item("Зміна діаметра", `${delta > 0 ? "+" : ""}${number(delta)} мм`),
        item("Відхилення", `${percent > 0 ? "+" : ""}${number(percent)}%`),
        item("Довжина кола", `${number(Math.PI * newDiameter)} мм`),
        item("Сумісність", Math.abs(percent) <= 2 ? "У межах ±2% — добре" : Math.abs(percent) <= 3 ? "Перевірте рекомендації авто" : "Значна відмінність — можливе тертя", { note: "Також перевірте ширину шини та виліт диска" })
      ];
    }
    case "braking": {
      const friction = { dry: 0.8, wet: 0.45, snow: 0.2, ice: 0.08 }[v.road];
      const ms = v.speed / 3.6;
      const reactionDistance = ms * v.reaction;
      const brakingDistance = ms * ms / (2 * friction * 9.81);
      const total = reactionDistance + brakingDistance;
      return [
        item("Повний шлях зупинки", `${number(total)} м`, { primary: true }),
        item("Гальмівний шлях", `${number(brakingDistance)} м`, { primary: true }),
        item("Шлях за час реакції", `${number(reactionDistance)} м`),
        item("Швидкість", `${number(v.speed)} км/год`),
        item("Стан дороги", selectOptions.road.find(option => option[0] === v.road)[1]),
        item("Оцінка", "Фізична модель — реальний шлях залежить від шин і умов", { note: "Дотримуйтесь безпечної дистанції" })
      ];
    }
    case "units": {
      const toMetric = form.elements.direction.value === "toMetric";
      if (v.unitType === "economy") {
        const result = toMetric ? 235.215 / v.conversion : 235.215 / v.conversion;
        const unit = toMetric ? "л / 100 км" : "US MPG";
        return [item("Результат", `${number(result, 2)} ${unit}`, { primary: true }), item("Введено", `${number(v.conversion)} ${toMetric ? "US MPG" : "л / 100 км"}`), item("Примітка", "Використано американські (US) галони")];
      }
      if (v.unitType === "pressure") {
        const result = toMetric ? v.conversion * 0.0689476 : v.conversion / 0.0689476;
        const unit = toMetric ? "bar" : "PSI";
        const atmosphere = toMetric ? result * 0.986923 : result / 14.6959;
        return [item("Результат", `${number(result, 2)} ${unit}`, { primary: true }), item("Введено", `${number(v.conversion)} ${toMetric ? "PSI" : "bar"}`), item("Додатково", `${number(atmosphere, 2)} атм`)];
      }
      const result = toMetric ? v.conversion * 1.60934 : v.conversion / 1.60934;
      return [item("Результат", `${number(result, 2)} ${toMetric ? "км" : "миль"}`, { primary: true }), item("Введено", `${number(v.conversion)} ${toMetric ? "миль" : "км"}`), item("Перерахунок", "1 миля = 1,60934 км")];
    }
  }
  return [];
}

function calculate() {
  results.replaceChildren();
  const invalid = Array.from(form.querySelectorAll('input[type="number"]')).find(input =>
    !input.closest(".field").hidden && (!input.value || !input.validity.valid)
  );
  if (invalid) {
    const definition = fields[invalid.name];
    const message = document.createElement("p");
    message.className = "validation-message";
    message.textContent = `${definition.label}: введіть коректне число, не менше ${definition.min}.`;
    results.append(message);
    return;
  }
  if (state.calculator === "units" && ["economy", "pressure"].includes(form.elements.unitType.value) && Number(form.elements.conversion.value) === 0) {
    const message = document.createElement("p");
    message.className = "validation-message";
    message.textContent = "Для перерахунку витрати та тиску введіть значення більше за нуль.";
    results.append(message);
    return;
  }
  for (const result of compute(readValues())) {
    const card = document.createElement("div");
    card.className = `result-card${result.primary ? " primary" : ""}`;
    const label = document.createElement("span");
    label.className = "result-label";
    label.textContent = result.label;
    const value = document.createElement("strong");
    value.className = "result-value";
    value.textContent = result.value;
    card.append(label, value);
    if (result.note) {
      const note = document.createElement("span");
      note.className = "result-note";
      note.textContent = result.note;
      card.append(note);
    }
    if (result.link) {
      const link = document.createElement("a");
      link.className = "result-note source-link";
      link.href = result.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Офіційні ставки 2026";
      card.append(link);
    }
    results.append(card);
  }
  if (state.calculator === "trip" && form.elements.passengers && Number(form.elements.passengers.value) > 0) {
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "copy-button";
    copy.textContent = "⧉ Скопіювати суму";
    copy.addEventListener("click", () => {
      const v = readValues();
      const perPassenger = (v.distance * v.consumption * v.fuelPrice / 100 + v.extras) / v.passengers;
      copyText(`На одну особу: ${money(perPassenger)} за поїздку`);
    });
    results.append(copy);
  }
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("Скопійовано в буфер обміну");
  } catch (error) {
    showToast("Не вдалося скопіювати. Виділіть суму вручну.");
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

const systemTheme = matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme) {
  const resolved = theme === "system" ? (systemTheme.matches ? "dark" : "light") : theme;
  document.documentElement.dataset.theme = resolved;
  document.querySelector('meta[name="theme-color"]').content = resolved === "dark" ? "#141a16" : "#f4f6f8";
}

function applyFont(size) {
  document.documentElement.style.setProperty("--font-scale", { normal: "1", large: "1.1", larger: "1.2" }[size] || "1");
}

function readPreference(key, fallback, validValues) {
  try {
    const value = localStorage.getItem(key);
    return validValues.includes(value) ? value : fallback;
  } catch (error) {
    showToast("Браузер не може зберігати налаштування — вони діятимуть до закриття сторінки.");
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    showToast("Зміни застосовано, але браузер не може їх зберегти.");
  }
}

document.getElementById("theme-select").addEventListener("change", event => {
  applyTheme(event.target.value);
  savePreference("autocalc-theme", event.target.value);
});
document.getElementById("font-select").addEventListener("change", event => {
  applyFont(event.target.value);
  savePreference("autocalc-font", event.target.value);
});
document.getElementById("reset-button").addEventListener("click", () => {
  renderFields();
  calculate();
});
form.addEventListener("submit", event => event.preventDefault());

const savedTheme = readPreference("autocalc-theme", "light", ["light", "dark", "system"]);
const savedFont = readPreference("autocalc-font", "normal", ["normal", "large", "larger"]);
document.getElementById("theme-select").value = savedTheme;
document.getElementById("font-select").value = savedFont;
applyTheme(savedTheme);
applyFont(savedFont);
const handleSystemThemeChange = () => {
  if (document.getElementById("theme-select").value === "system") applyTheme("system");
};
if (systemTheme.addEventListener) {
  systemTheme.addEventListener("change", handleSystemThemeChange);
} else if (systemTheme.addListener) {
  systemTheme.addListener(handleSystemThemeChange);
}
renderNav();
renderModes();
renderFields();
calculate();
