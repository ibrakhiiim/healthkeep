/* HealthKeep — clickable implementation of the Figma design.
   The `state` object mirrors the Figma prototype variables:
   isLoggedIn, role, theme, selectedClinic, selectedService, selectedDoctor, selectedDate, selectedTime,
   bookingFor, paymentMethod, showModal, activeTab. */

(() => {
  "use strict";

  /* ---------- Icons ---------- */
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 3.5a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9Z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    stetho: '<path d="M5 3v6a5 5 0 0 0 10 0V3"/><path d="M10 14v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    upload: '<path d="M12 15V3M7 8l5-5 5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/><path d="M3.2 12h4.3l2-3 3 6 2-3h6.3"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
  };
  const icon = (name, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  /* ---------- Helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => `${Number(n).toLocaleString("en-US").replace(/,/g, " ")} ₸`;
  const pad = (n) => String(n).padStart(2, "0");
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const parseYmd = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const DOW_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmtDate = (s) => { const d = parseYmd(s); return `${DOW[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]}`; };
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const toTime = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  const initials = (name) => name.replace(/^Dr\.\s*/, "").split(" ").map((p) => p[0]).slice(0, 2).join("");
  const today = () => ymd(new Date());
  const uid = () => Math.random().toString(36).slice(2, 9);
  const hash = (str) => { let h = 0; for (const c of str) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };

  /* ---------- Static data (from the brief, Appendix A) ---------- */
  const CLINICS = [
    { id: "abay", name: "HealthKeep Abay", address: "52 Abay Ave, Almaly", km: 1.2, hours: "08:00–20:00" },
    { id: "dostyk", name: "HealthKeep Dostyk", address: "118 Dostyk Ave, Medeu", km: 2.8, hours: "08:00–20:00" },
    { id: "samal", name: "HealthKeep Samal", address: "33 Samal-2, Medeu", km: 4.1, hours: "09:00–19:00" },
    { id: "tolebi", name: "HealthKeep Tole Bi", address: "210 Tole Bi St, Auezov", km: 5.6, hours: "08:00–18:00" }
  ];
  const SERVICES = [
    { id: "gp", name: "GP consultation", cat: "Consultations", tip: "" },
    { id: "cardio", name: "Cardiologist consultation", cat: "Consultations", tip: "" },
    { id: "paed", name: "Paediatrician consultation", cat: "Consultations", tip: "Bring your child's vaccination record." },
    { id: "us", name: "Abdominal ultrasound", cat: "Diagnostics", tip: "Skip breakfast — this ultrasound is done on an empty stomach." },
    { id: "ecg", name: "ECG", cat: "Diagnostics", tip: "" },
    { id: "cbc", name: "Complete blood count", cat: "Lab tests", tip: "Come in the morning, 8 hours after your last meal." },
    { id: "repeat", name: "Repeat consultation", cat: "Consultations", tip: "" },
    { id: "home", name: "Home visit", cat: "Consultations", tip: "The doctor calls you 30 minutes before arriving." },
    { id: "online", name: "Online consultation", cat: "Consultations", tip: "You get a video link by SMS 10 minutes before the visit." },
    { id: "bp", name: "Blood pressure check", cat: "Diagnostics", tip: "" },
    { id: "cert", name: "Medical certificate", cat: "Documents", tip: "" }
  ];
  const svc = (id) => SERVICES.find((s) => s.id === id);
  const clinic = (id) => CLINICS.find((c) => c.id === id);

  const ME = { name: "Aliya Nurlanova", phone: "+7 701 234 56 78" };
  const seedFamily = () => [{ id: "me", name: "Aliya Nurlanova", rel: "Me" }, { id: "son", name: "Alikhan Nurlanov", rel: "Son, 6" }];
  const OTHER_PATIENTS = ["Timur Bekov", "Dana Ospanova", "Yerlan Kassymov", "Madina Iskakova", "Arman Zhunusov", "Saule Tulegenova"];

  function seedDoctors() {
    const week = [1, 2, 3, 4, 5];
    return [
      { id: "d1", name: "Dr. Aigerim Sadykova", spec: "Therapist", years: 12, rating: 4.9, reviews: 214, clinics: ["dostyk", "abay"],
        services: { gp: { price: 8000, dur: 30, on: true }, ecg: { price: 5000, dur: 15, on: true }, repeat: { price: 6000, dur: 20, on: true },
          home: { price: 15000, dur: 60, on: true }, online: { price: 7000, dur: 30, on: true }, bp: { price: 3000, dur: 15, on: true }, cert: { price: 4000, dur: 15, on: true } },
        schedule: { days: week, start: "09:00", end: "18:00", slot: 30, lunch: true } },
      { id: "d2", name: "Dr. Nurlan Seitkali", spec: "Cardiologist", years: 18, rating: 4.8, reviews: 167, clinics: ["dostyk", "samal"],
        services: { cardio: { price: 12000, dur: 30, on: true }, ecg: { price: 5500, dur: 15, on: true } },
        schedule: { days: [1, 3, 5], start: "10:00", end: "17:00", slot: 30, lunch: true } },
      { id: "d3", name: "Dr. Dana Abenova", spec: "Paediatrician", years: 9, rating: 4.9, reviews: 302, clinics: ["abay", "tolebi"],
        services: { paed: { price: 9000, dur: 30, on: true }, gp: { price: 8000, dur: 30, on: true } },
        schedule: { days: [1, 2, 3, 4, 5, 6], start: "09:00", end: "15:00", slot: 30, lunch: false } },
      { id: "d4", name: "Dr. Marat Akhmetov", spec: "Sonographer", years: 15, rating: 4.7, reviews: 98, clinics: ["samal", "abay"],
        services: { us: { price: 12000, dur: 30, on: true } },
        schedule: { days: week, start: "08:00", end: "14:00", slot: 30, lunch: false } },
      { id: "d5", name: "Aruzhan Omarova", spec: "Lab nurse", years: 6, rating: 4.8, reviews: 451, clinics: ["abay", "dostyk", "samal", "tolebi"],
        services: { cbc: { price: 3500, dur: 10, on: true } },
        schedule: { days: [1, 2, 3, 4, 5, 6], start: "08:00", end: "12:00", slot: 20, lunch: false } }
    ];
  }

  function seedAppointments(doctors) {
    const list = [];
    const t = new Date();
    const d1 = doctors[0];
    // next working day for the patient's upcoming visit
    let up = addDays(t, 1);
    while (!d1.schedule.days.includes(up.getDay())) up = addDays(up, 1);
    list.push({ id: uid(), mine: true, patient: ME.name, forId: "me", doctorId: "d1", clinicId: "dostyk", serviceId: "gp", price: 8000, date: ymd(up), time: "10:30", status: "upcoming", pay: "card" });
    // past visit with result
    list.push({ id: "past1", mine: true, patient: ME.name, forId: "me", doctorId: "d5", clinicId: "abay", serviceId: "cbc", price: 3500, date: ymd(addDays(t, -12)), time: "08:20", status: "completed", pay: "card" });
    list.push({ id: "past2", mine: true, patient: "Alikhan Nurlanov", forId: "son", doctorId: "d3", clinicId: "abay", serviceId: "paed", price: 9000, date: ymd(addDays(t, -30)), time: "11:00", status: "completed", pay: "clinic" });
    // the doctor's sessions for the next days
    for (let i = 0; i < 6; i++) {
      const day = addDays(t, i);
      if (!d1.schedule.days.includes(day.getDay())) continue;
      const times = ["09:00", "09:30", "11:00", "14:00", "15:30", "16:30"].filter((_, k) => (k + i) % 3 !== 0 || i === 0);
      times.forEach((tm, k) => {
        list.push({ id: uid(), mine: false, patient: OTHER_PATIENTS[(k + i) % OTHER_PATIENTS.length], forId: null, doctorId: "d1", clinicId: k % 2 ? "abay" : "dostyk",
          serviceId: k % 3 === 2 ? "ecg" : "gp", price: k % 3 === 2 ? 5000 : 8000, date: ymd(day), time: tm,
          status: i === 0 && toMin(tm) < t.getHours() * 60 + t.getMinutes() ? "completed" : "upcoming", pay: k % 2 ? "card" : "clinic" });
      });
    }
    return list;
  }

  function seedResults() {
    return [
      { id: "r1", apptId: "past1", forId: "me", title: "Complete blood count", date: ymd(addDays(new Date(), -11)), doctorId: "d5", file: "CBC_result.pdf",
        note: "All values are within the normal range except a slightly raised white blood cell count. Repeat in 2 weeks if symptoms continue.",
        rows: [["Haemoglobin", "132 g/L", "120–150", ""], ["WBC", "10.4 ×10⁹/L", "4.0–9.0", "high"], ["Platelets", "260 ×10⁹/L", "150–400", ""], ["ESR", "12 mm/h", "2–15", ""]] }
    ];
  }

  /* ---------- State ---------- */
  const STORE = "healthkeep-final-v2";
  const blankBooking = () => ({ clinic: null, service: null, doctor: null, date: null, time: null, forId: "me", pay: "card", rescheduleId: null });
  function freshState() {
    const doctors = seedDoctors();
    return { isLoggedIn: false, role: "patient", theme: "light", lang: "EN", notify: true,
      doctors, appointments: seedAppointments(doctors), results: seedResults(), booking: blankBooking(), family: seedFamily(), reviews: [], seen: {}, seededOn: today() };
  }
  let state;
  try {
    state = JSON.parse(localStorage.getItem(STORE));
    if (!state || state.seededOn !== today()) state = Object.assign(freshState(), state ? { theme: state.theme, lang: state.lang || "EN" } : {});
  } catch (e) { state = freshState(); }
  if (!Array.isArray(state.family)) state.family = seedFamily();
  if (!Array.isArray(state.reviews)) state.reviews = [];
  if (!state.seen) state.seen = {};
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* storage is optional */ } };

  // UI-only state (not persisted)
  const ui = { route: "login", params: {}, history: [], loginStep: "phone", phone: "", phoneError: "", codeError: "",
    modal: null, toast: null, filterSpec: "All", search: "", bookingsTab: "upcoming", docDate: today(), apptForm: {}, dirty: false };

  const doctor = (id) => state.doctors.find((d) => d.id === id);
  const ME_DOCTOR_ID = "d1";

  /* ---------- Domain logic ---------- */
  function slotsFor(doc, date) {
    const d = parseYmd(date);
    const s = doc.schedule;
    if (!s.days.includes(d.getDay())) return null; // day off
    const out = [];
    const now = new Date();
    const nowMin = date === today() ? now.getHours() * 60 + now.getMinutes() : -1;
    for (let m = toMin(s.start); m + s.slot <= toMin(s.end); m += s.slot) {
      if (s.lunch && m >= 13 * 60 && m < 14 * 60) continue;
      const time = toTime(m);
      const booked = state.appointments.some((a) => a.doctorId === doc.id && a.date === date && a.time === time && a.status !== "cancelled" && a.id !== state.booking.rescheduleId);
      const randomBusy = hash(doc.id + date + time) % 4 === 0;
      out.push({ time, busy: booked || randomBusy || m <= nowMin });
    }
    return out;
  }
  function nearestFree(doc) {
    for (let i = 0; i < 14; i++) {
      const date = ymd(addDays(new Date(), i));
      const sl = slotsFor(doc, date);
      const free = sl && sl.find((x) => !x.busy);
      if (free) return { date, time: free.time };
    }
    return null;
  }
  const doctorsFor = (serviceId, clinicId) => state.doctors.filter((d) => d.services[serviceId]?.on && (!clinicId || d.clinics.includes(clinicId)));
  const minPrice = (serviceId, clinicId) => {
    const ps = doctorsFor(serviceId, clinicId).map((d) => d.services[serviceId].price);
    return ps.length ? Math.min(...ps) : null;
  };
  const myUpcoming = () => state.appointments.filter((a) => a.mine && a.status === "upcoming").sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const myPast = () => state.appointments.filter((a) => a.mine && a.status !== "upcoming").sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  const forName = (forId) => (state.family.find((f) => f.id === forId) || state.family[0]).name;

  /* ---------- Navigation ---------- */
  function go(route, params = {}, push = true) {
    if (push) ui.history.push({ route: ui.route, params: ui.params });
    ui.route = route;
    ui.params = params;
    ui.modal = null;
    render(true);
  }
  function back() {
    const prev = ui.history.pop();
    if (prev) { ui.route = prev.route; ui.params = prev.params; ui.modal = null; render(true); }
  }
  function tab(route) { ui.history = []; go(route, {}, false); }
  function toast(msg) {
    ui.toast = msg;
    render();
    clearTimeout(toast.t);
    toast.t = setTimeout(() => { ui.toast = null; render(); }, 2600);
  }

  /* ---------- Shared pieces ---------- */
  const header = (title, sub = "", opts = {}) => `
    <header class="header">
      ${opts.back !== false ? `<button class="icon-btn icon-btn--sm" data-action="back" aria-label="Back">${icon("chevL")}</button>` : ""}
      <div class="header__titles">
        ${opts.eyebrow ? `<p class="header__eyebrow">${esc(opts.eyebrow)}</p>` : ""}
        <h1 class="header__title">${esc(title)}</h1>
        ${sub ? `<p class="header__sub">${esc(sub)}</p>` : ""}
      </div>
      ${opts.right || ""}
    </header>`;

  const progress = (step) => `<div class="progress" aria-label="Step ${step} of 4">${[1, 2, 3, 4].map((i) => `<i class="${i <= step ? "on" : ""}"></i>`).join("")}</div>`;

  function tabBar() {
    const items = state.role === "doctor"
      ? [["d-today", "calendar", "Sessions"], ["d-schedule", "clock", "Schedule"], ["d-services", "tag", "Prices"], ["profile", "user", "Profile"]]
      : [["home", "home", "Home"], ["bookings", "calendar", "Bookings"], ["results", "flask", "Results"], ["profile", "user", "Profile"]];
    const active = { clinics: "home", services: "home", doctors: "home", slot: "home", success: "bookings", result: "results", "d-appt": "d-today", "d-patients": "d-today" }[ui.route] || ui.route;
    return `<nav class="tab-bar" aria-label="Main navigation">${items.map(([r, ic, label]) =>
      `<button class="tab-item ${active === r ? "tab-item--active" : ""}" data-action="tab" data-route="${r}" ${active === r ? 'aria-current="page"' : ""}>${icon(ic)}<span>${label}</span></button>`).join("")}</nav>`;
  }

  const statusBadge = (s) => ({
    upcoming: '<span class="badge badge--info">Upcoming</span>',
    completed: '<span class="badge badge--success">Completed</span>',
    "no-show": '<span class="badge badge--warning">No-show</span>',
    cancelled: '<span class="badge badge--error">Cancelled</span>'
  }[s] || "");

  const clinicCard = (c, selected) => `
    <button class="card ${selected ? "card--selected" : ""}" data-action="pick-clinic" data-id="${c.id}">
      <span class="card__icon">${icon("pin", "i--md")}</span>
      <span class="card__body"><span class="card__title">${esc(c.name)}</span><span class="card__sub">${esc(c.address)} · ${c.hours}</span></span>
      <span class="card__meta">${c.km} km</span>
    </button>`;

  /* ---------- Reviews (demo: the 10 latest are shown) ---------- */
  const REVIEW_POOL = [
    ["Madina K.", 5, "Very attentive doctor. She explained every result and what to do next."],
    ["Yerlan S.", 5, "Booked in the evening for the next morning. No queue, everything on time."],
    ["Asel T.", 4, "Good consultation. Had to wait about 10 minutes, but the doctor was great."],
    ["Daniyar B.", 5, "Clear, calm and friendly. I finally understood my blood test."],
    ["Gulnara A.", 5, "I booked for my mother from my phone. The doctor called us back with advice."],
    ["Timur Zh.", 4, "Quick visit between classes. The price was the same as in the app."],
    ["Saule M.", 5, "Professional and kind. The reminder the day before really helped."],
    ["Arman N.", 5, "The doctor sent the result to the app the same day. No second trip."],
    ["Kamila R.", 4, "Everything was fine. I would like more evening slots."],
    ["Nurlan O.", 5, "Best clinic experience in Almaty so far. Will book again."],
    ["Aigerim S.", 5, "She listened carefully and did not rush. Highly recommend."],
    ["Bekzat Y.", 4, "Good doctor, clean clinic. Parking near Dostyk is hard."]
  ];
  function reviewsFor(d) {
    const off = Number(d.id.replace(/\D/g, "")) || 0;
    const demo = Array.from({ length: 10 }, (_, i) => { const [author, stars, text] = REVIEW_POOL[(i + off * 3) % REVIEW_POOL.length];
      return { author, stars, text, date: ymd(addDays(new Date(), -(i * 3 + 2 + off))) }; });
    return state.reviews.filter((r) => r.doctorId === d.id).concat(demo).slice(0, 10);
  }
  function ratingOf(d) {
    const own = state.reviews.filter((r) => r.doctorId === d.id);
    const count = d.reviews + own.length;
    const avg = (d.rating * d.reviews + own.reduce((t, r) => t + r.stars, 0)) / count;
    return { avg: avg.toFixed(1), count };
  }
  const stars = (n) => `<span class="stars" aria-label="${n} stars">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= n ? "on" : ""}">${icon("star", "i--sm")}</span>`).join("")}</span>`;

  function doctorCard(d, serviceId, opts = {}) {
    const nf = nearestFree(d);
    const price = serviceId ? d.services[serviceId]?.price : null;
    return `
      <button class="card ${opts.selected ? "card--selected" : ""}" data-action="${opts.action || "pick-doctor"}" data-id="${d.id}">
        <span class="avatar">${initials(d.name)}</span>
        <span class="card__body">
          <span class="card__title">${esc(d.name)}</span>
          <span class="card__sub">${esc(d.spec)} · ${d.years} years</span>
          <span class="row"><span class="rating">${icon("star", "i--sm")}${ratingOf(d).avg}</span><span class="caption">${ratingOf(d).count} reviews</span></span>
        </span>
        <span class="card__meta">
          ${price ? `<span class="card__price">${money(price)}</span>` : ""}
          <span>${nf ? (nf.date === today() ? "Today " : fmtDate(nf.date).split(",")[0] + " ") + nf.time : "Fully booked"}</span>
        </span>
      </button>`;
  }

  /* ================= SCREENS: Auth ================= */
  function screenLogin() {
    if (ui.loginStep === "code") {
      return `
      ${header("Enter the code", "", { eyebrow: "Step 2 of 2" })}
      <main class="content">
        <p class="muted">We sent a 4-digit code to <b>+7 ${esc(ui.phone)}</b>. Demo code: <b>1234</b></p>
        <form class="stack stack--16" data-form="code" novalidate>
          <div class="otp ${ui.codeError ? "otp--error" : ""}" role="group" aria-label="SMS code">
            ${[0, 1, 2, 3].map((i) => `<input inputmode="numeric" maxlength="1" autocomplete="${i === 0 ? "one-time-code" : "off"}" aria-label="Digit ${i + 1}" data-otp="${i}">`).join("")}
          </div>
          ${ui.codeError ? `<p class="field__error" style="justify-content:center">${icon("alert", "i--sm")}${esc(ui.codeError)}</p>` : ""}
          <button class="btn btn--primary btn--block" type="submit">Verify and sign in</button>
          <button class="btn btn--ghost btn--block" type="button" data-action="resend">Send the code again</button>
        </form>
      </main>`;
    }
    return `
      <main class="content">
        <div class="segmented lang-switch" role="group" aria-label="Language">${["EN", "RU", "KZ"].map((l) => `<button type="button" data-action="set-lang" data-id="${l}" aria-pressed="${state.lang === l}">${l}</button>`).join("")}</div>
        <div class="login-hero">
          <span class="logo">${icon("heart")}</span>
          <h1>HealthKeep</h1>
          <p class="muted">Care on your schedule. Book a doctor at any of our 4 clinics in Almaty in under 2 minutes.</p>
        </div>
        <form class="stack stack--16" data-form="phone" novalidate>
          <div class="field">
            <span class="field__label">I am a</span>
            <div class="segmented" role="group" aria-label="Role">
              <button type="button" data-action="role" data-role="patient" aria-pressed="${state.role === "patient"}">Patient</button>
              <button type="button" data-action="role" data-role="doctor" aria-pressed="${state.role === "doctor"}">Doctor</button>
            </div>
          </div>
          <label class="field ${ui.phoneError ? "field--error" : ""}">
            <span class="field__label">Phone number</span>
            <span class="input-prefix"><span>+7</span><input class="input" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="701 234 56 78" value="${esc(ui.phone)}" aria-invalid="${!!ui.phoneError}"></span>
            ${ui.phoneError ? `<span class="field__error">${icon("alert", "i--sm")}${esc(ui.phoneError)}</span>` : ""}
          </label>
          <label class="check"><input type="checkbox" name="consent" checked><span class="check__box">${icon("check")}</span><span class="caption">I agree to the processing of my personal data</span></label>
          <button class="btn btn--primary btn--block" type="submit">Get SMS code</button>
        </form>
        <button class="btn btn--ghost" data-action="guest">Look around without signing in</button>
      </main>`;
  }

  /* ================= SCREENS: Patient ================= */
  function screenHome() {
    const up = myUpcoming()[0];
    const q = ui.search.trim().toLowerCase();
    const matches = q ? [
      ...state.doctors.filter((d) => (d.name + d.spec).toLowerCase().includes(q)).map((d) => ({ t: "doc", d })),
      ...SERVICES.filter((s) => s.name.toLowerCase().includes(q)).map((s) => ({ t: "svc", s }))
    ] : [];
    const hour = new Date().getHours();
    const hello = hour < 12 ? "Good morning!" : hour < 18 ? "Good afternoon!" : "Good evening!";
    return `
      <header class="header">
        <div class="header__titles">
          <p class="header__eyebrow">${state.isLoggedIn ? "Hello, Aliya" : "Hello, guest"}</p>
          <h1 class="header__title">${hello}</h1>
        </div>
        <button class="icon-btn" data-action="notifications" aria-label="Notifications">${icon("bell")}${state.isLoggedIn && !state.seen.patient ? '<span class="icon-btn__dot"></span>' : ""}</button>
      </header>
      <main class="content">
        <label class="search">${icon("search", "i--md")}<input type="search" data-input="search" placeholder="Search doctor, service or clinic" value="${esc(ui.search)}" aria-label="Search doctor, service or clinic"></label>
        ${q ? `<section class="section"><h2 class="section__title">Results for “${esc(ui.search)}”</h2>
          ${matches.length ? `<div class="stack">${matches.map((m) => m.t === "doc"
            ? doctorCard(m.d, Object.keys(m.d.services)[0], { action: "quick-doctor" })
            : `<button class="card" data-action="quick-service" data-id="${m.s.id}"><span class="card__icon">${icon("stetho", "i--md")}</span><span class="card__body"><span class="card__title">${esc(m.s.name)}</span><span class="card__sub">${esc(m.s.cat)}</span></span><span class="card__meta"><span class="card__price">from ${money(minPrice(m.s.id) || 0)}</span></span></button>`).join("")}</div>`
            : `<div class="empty"><span class="card__icon">${icon("search")}</span><b>Nothing found</b><p class="muted">Try “ECG”, “ultrasound” or a doctor's name.</p></div>`}
        </section>` : `
        ${up ? `<button class="hero" data-action="open-bookings">
            <span class="hero__eyebrow">Upcoming visit${up.forId === "son" ? " · for Alikhan" : ""}</span>
            <span class="hero__title">${esc(doctor(up.doctorId).name)}</span>
            <span class="hero__sub">${esc(svc(up.serviceId).name)} · ${esc(clinic(up.clinicId).name)}</span>
            <span class="hero__date">${icon("clock", "i--sm")}${fmtDate(up.date)} · ${up.time}</span>
          </button>` : `<div class="hero hero--empty"><b>No upcoming visits</b><span class="muted">Book a doctor in four quick steps.</span><button class="btn btn--primary btn--sm" data-action="start-booking">Book a visit</button></div>`}
        <section class="section">
          <div class="section__head"><h2 class="section__title">Book by service</h2></div>
          <div class="chips">${SERVICES.map((s) => `<button class="chip" data-action="quick-service" data-id="${s.id}">${esc(s.name.replace(" consultation", ""))}</button>`).join("")}</div>
        </section>
        <section class="section">
          <div class="section__head"><h2 class="section__title">Our clinics</h2><button class="link" data-action="start-booking">Book a visit</button></div>
          <div class="stack">${CLINICS.map((c) => clinicCard(c)).join("")}</div>
        </section>`}
      </main>
      ${tabBar()}`;
  }

  function screenClinics() {
    const b = state.booking;
    return `
      ${header("Choose a clinic", "Step 1 of 4 · Branch")}
      <main class="content">
        ${progress(1)}
        <div class="stack">${CLINICS.map((c) => clinicCard(c, b.clinic === c.id)).join("")}</div>
        <div class="alert alert--info">${icon("info")}<span>All four clinics have the same prices. Pick the one closest to home or work.</span></div>
      </main>`;
  }

  function screenServices() {
    const b = state.booking;
    const cats = [...new Set(SERVICES.map((s) => s.cat))];
    return `
      ${header("Choose a service", `Step 2 of 4 · ${clinic(b.clinic).name}`)}
      <main class="content">
        ${progress(2)}
        ${cats.map((cat) => `
          <section class="section"><h2 class="section__title">${cat}</h2>
            <div class="stack">${SERVICES.filter((s) => s.cat === cat).map((s) => {
              const p = minPrice(s.id, b.clinic);
              const durs = doctorsFor(s.id, b.clinic).map((d) => d.services[s.id].dur);
              return `<button class="card ${b.service === s.id ? "card--selected" : ""}" data-action="pick-service" data-id="${s.id}" ${p ? "" : "disabled"}>
                <span class="card__icon">${icon(cat === "Lab tests" ? "flask" : cat === "Diagnostics" ? "heart" : cat === "Documents" ? "file" : "stetho", "i--md")}</span>
                <span class="card__body"><span class="card__title">${esc(s.name)}</span><span class="card__sub">${p ? `${Math.min(...durs)} min · ${doctorsFor(s.id, b.clinic).length} specialist(s)` : "Not available in this clinic"}</span></span>
                <span class="card__meta"><span class="card__price">${p ? "from " + money(p) : "—"}</span></span>
              </button>`;
            }).join("")}</div>
          </section>`).join("")}
      </main>`;
  }

  function screenDoctors() {
    const b = state.booking;
    const docs = doctorsFor(b.service, b.clinic);
    return `
      ${header("Choose a doctor", `Step 3 of 4 · ${svc(b.service).name}`)}
      <main class="content">
        ${progress(3)}
        <p class="caption">${docs.length} specialist${docs.length === 1 ? "" : "s"} at ${esc(clinic(b.clinic).name)}</p>
        <div class="stack">${docs.map((d) => doctorCard(d, b.service, { selected: b.doctor === d.id })).join("")}</div>
      </main>`;
  }

  function screenSlot() {
    const b = state.booking;
    const d = doctor(b.doctor);
    const dates = Array.from({ length: 7 }, (_, i) => ymd(addDays(new Date(), i)));
    if (!b.date) {
      const nf = nearestFree(d);
      b.date = nf ? nf.date : dates[0];
    }
    const slots = slotsFor(d, b.date);
    const price = d.services[b.service].price;
    return `
      ${header(state.booking.rescheduleId ? "Reschedule" : "Pick a time", `Step 4 of 4 · ${d.name}`)}
      <main class="content">
        ${progress(4)}
        <div class="card">
          <span class="avatar avatar--sm">${initials(d.name)}</span>
          <span class="card__body"><span class="card__title">${esc(d.name)}</span><span class="card__sub">${esc(svc(b.service).name)} · ${d.services[b.service].dur} min</span></span>
          <span class="card__meta"><span class="card__price">${money(price)}</span></span>
        </div>
        <button class="link reviews-link" data-action="open-reviews" data-id="${d.id}">${icon("star", "i--sm")}<span>${ratingOf(d).avg} · ${ratingOf(d).count} reviews</span><span>See reviews ›</span></button>
        <section class="section">
          <div class="section__head"><h2 class="section__title">Select date</h2><button class="link" data-action="open-calendar">${MON[parseYmd(b.date).getMonth()]} ${parseYmd(b.date).getFullYear()} ›</button></div>
          <div class="chips">${dates.map((ds) => {
            const dd = parseYmd(ds);
            const off = !slotsFor(d, ds);
            return `<button class="chip date-chip ${b.date === ds ? "chip--selected" : ""}" data-action="pick-date" data-id="${ds}" ${off ? "disabled" : ""} aria-label="${DOW_LONG[dd.getDay()]} ${dd.getDate()}${off ? ", day off" : ""}"><small>${ds === today() ? "Today" : DOW[dd.getDay()]}</small><b>${dd.getDate()}</b></button>`;
          }).join("")}</div>
          <p class="muted">Selected date: <b>${fmtDate(b.date)}</b></p>
        </section>
        <section class="section">
          <div class="section__head"><h2 class="section__title">Available time</h2></div>
          ${slots && slots.some((s) => !s.busy) ? `
            <div class="slots">${slots.map((s) => `<button class="slot ${b.time === s.time ? "slot--selected" : ""}" data-action="pick-time" data-id="${s.time}" ${s.busy ? "disabled" : ""} aria-label="${s.time}${s.busy ? ", busy" : ""}">${s.time}</button>`).join("")}</div>
            <div class="legend"><span><i></i>Free</span><span><i class="sel"></i>Selected</span><span><i class="busy"></i>Busy</span></div>`
            : `<div class="empty"><span class="card__icon">${icon("calendar")}</span><b>${esc(d.name.split(" ").slice(-1)[0])} is fully booked this day</b><p class="muted">Pick another date above.</p></div>`}
        </section>
      </main>
      <div class="bottom">
        <div class="bottom__row"><span class="muted">${b.time ? `${fmtDate(b.date)} · ${b.time}` : "Choose a time slot"}</span><b>${money(price)}</b></div>
        <button class="btn btn--primary btn--block" data-action="${state.booking.rescheduleId ? "confirm-reschedule" : "open-summary"}" ${b.time ? "" : "disabled"}>${state.booking.rescheduleId ? "Move my visit" : "Continue"}</button>
      </div>`;
  }

  function sheetSummary() {
    const b = state.booking;
    const d = doctor(b.doctor);
    const s = svc(b.service);
    return `
      <div class="overlay" data-action="close-modal-bg">
        <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sum-t">
          <div class="sheet__grab"></div>
          <div class="sheet__head"><h2 id="sum-t">Check your booking</h2><button class="icon-btn icon-btn--sm" data-action="close-modal" aria-label="Close">${icon("x")}</button></div>
          <div class="sheet__body">
            <div class="summary">
              <div class="summary__row"><span>Clinic</span><b>${esc(clinic(b.clinic).name)}</b></div>
              <div class="summary__row"><span>Service</span><b>${esc(s.name)}</b></div>
              <div class="summary__row"><span>Doctor</span><b>${esc(d.name)}</b></div>
              <div class="summary__row"><span>Date and time</span><b>${fmtDate(b.date)} · ${b.time}</b></div>
              <div class="summary__row"><span>Price</span><b>${money(d.services[b.service].price)}</b></div>
            </div>
            <div class="field"><span class="field__label">Who is it for?</span>
              <select class="select" data-input="forId" aria-label="Who is it for">${state.family.map((f) => `<option value="${f.id}" ${b.forId === f.id ? "selected" : ""}>${esc(f.rel === "Me" ? "Me — " + f.name : f.name + " (" + f.rel + ")")}</option>`).join("")}</select>
            </div>
            <div class="field"><span class="field__label">Payment</span>
              <div class="stack">
                <label class="option radio"><input type="radio" name="pay" value="card" ${b.pay === "card" ? "checked" : ""} data-input="pay"><span class="radio__dot"></span><span class="option__text"><b>Card •••• 4417</b><span class="caption">Pay now, get a receipt in the app</span></span>${icon("card", "i--md")}</label>
                <label class="option radio"><input type="radio" name="pay" value="clinic" ${b.pay === "clinic" ? "checked" : ""} data-input="pay"><span class="radio__dot"></span><span class="option__text"><b>At the clinic</b><span class="caption">Kaspi QR or card at the reception</span></span>${icon("pin", "i--md")}</label>
              </div>
            </div>
            ${s.tip ? `<div class="alert alert--warning">${icon("alert")}<span>${esc(s.tip)}</span></div>` : ""}
          </div>
          <div class="sheet__foot"><button class="btn btn--primary btn--block" data-action="confirm-booking">Confirm booking${b.pay === "card" ? " · " + money(d.services[b.service].price) : ""}</button></div>
        </div>
      </div>`;
  }

  function screenSuccess() {
    const a = state.appointments.find((x) => x.id === ui.params.id);
    const d = doctor(a.doctorId);
    const dd = parseYmd(a.date);
    return `
      <main class="content content--center">
        <span class="success-mark">${icon("check")}</span>
        <h1 class="header__title">You're booked!</h1>
        <p class="muted">See you on ${DOW_LONG[dd.getDay()]} at ${a.time}.<br>We'll remind you 1 day and 2 hours before.</p>
        <div class="summary" style="width:100%;text-align:left">
          <div class="summary__row"><span>Doctor</span><b>${esc(d.name)}</b></div>
          <div class="summary__row"><span>Service</span><b>${esc(svc(a.serviceId).name)}</b></div>
          <div class="summary__row"><span>Clinic</span><b>${esc(clinic(a.clinicId).name)}</b></div>
          <div class="summary__row"><span>When</span><b>${fmtDate(a.date)} · ${a.time}</b></div>
          <div class="summary__row"><span>Patient</span><b>${esc(a.patient)}</b></div>
          <div class="summary__row"><span>Payment</span><b>${a.pay === "card" ? '<span class="badge badge--success">Paid</span>' : "At the clinic"}</b></div>
        </div>
      </main>
      <div class="bottom">
        <button class="btn btn--primary btn--block" data-action="tab" data-route="bookings">Go to my bookings</button>
        <button class="btn btn--ghost btn--block" data-action="tab" data-route="home">Back to home</button>
      </div>`;
  }

  function apptCard(a, actions = true) {
    const d = doctor(a.doctorId);
    return `
      <article class="card card--col">
        <div class="row" style="justify-content:space-between">${statusBadge(a.status)}<span class="caption">${a.forId === "son" ? "For Alikhan" : ""}</span></div>
        <div class="row" style="gap:12px">
          <span class="avatar avatar--sm">${initials(d.name)}</span>
          <span class="card__body"><span class="card__title">${esc(d.name)}</span><span class="card__sub">${esc(svc(a.serviceId).name)} · ${esc(clinic(a.clinicId).name)}</span></span>
        </div>
        <div class="row caption">${icon("clock", "i--sm")}<span>${fmtDate(a.date)} · ${a.time}</span><span class="grow"></span><b class="card__price">${money(a.price)}</b></div>
        ${actions && a.status === "upcoming" ? `<div class="row"><button class="btn btn--secondary btn--sm grow" data-action="reschedule" data-id="${a.id}">Reschedule</button><button class="btn btn--danger-outline btn--sm grow" data-action="ask-cancel" data-id="${a.id}">Cancel</button></div>` : ""}
        ${a.status === "completed" && state.results.some((r) => r.apptId === a.id) ? `<button class="btn btn--secondary btn--sm" data-action="open-result" data-id="${state.results.find((r) => r.apptId === a.id).id}">${icon("file", "i--sm")}View result</button>` : ""}
        ${a.status === "completed" && a.mine ? (a.reviewed ? `<div class="row caption"><span>Your rating</span>${stars(a.reviewed)}</div>` : `<button class="btn btn--secondary btn--sm" data-action="rate-visit" data-id="${a.id}">${icon("star", "i--sm")}Rate this visit</button>`) : ""}
        ${a.status === "completed" ? `<button class="btn btn--ghost btn--sm" data-action="rebook" data-id="${a.id}">Book a follow-up</button>` : ""}
      </article>`;
  }

  function screenBookings() {
    const list = ui.bookingsTab === "upcoming" ? myUpcoming() : myPast();
    return `
      ${header("My bookings", "", { back: false, right: `<button class="icon-btn" data-action="start-booking" aria-label="New booking">${icon("plus")}</button>` })}
      <main class="content">
        <div class="segmented" role="group" aria-label="Filter bookings">
          <button data-action="bookings-tab" data-id="upcoming" aria-pressed="${ui.bookingsTab === "upcoming"}">Upcoming (${myUpcoming().length})</button>
          <button data-action="bookings-tab" data-id="past" aria-pressed="${ui.bookingsTab === "past"}">Past</button>
        </div>
        ${list.length ? `<div class="stack">${list.map((a) => apptCard(a)).join("")}</div>`
          : `<div class="empty"><span class="card__icon">${icon("calendar")}</span><b>No ${ui.bookingsTab} visits</b><p class="muted">When you book a doctor, the visit appears here.</p><button class="btn btn--primary btn--sm" data-action="start-booking">Book a visit</button></div>`}
      </main>
      ${tabBar()}`;
  }

  function screenResults() {
    const res = state.results.filter((r) => r.forId === "me" || r.forId === "son").sort((a, b) => b.date.localeCompare(a.date));
    const pending = state.appointments.filter((a) => a.mine && a.status === "completed" && ["cbc", "us", "ecg"].includes(a.serviceId) && !state.results.some((r) => r.apptId === a.id));
    return `
      ${header("Test results", "", { back: false })}
      <main class="content">
        ${pending.map((a) => `<div class="card"><span class="card__icon">${icon("clock", "i--md")}</span><span class="card__body"><span class="card__title">${esc(svc(a.serviceId).name)}</span><span class="card__sub">${fmtDate(a.date)} · processing</span></span><span class="badge badge--warning">Pending</span></div>`).join("")}
        ${res.length ? `<div class="stack">${res.map((r) => `
          <button class="card" data-action="open-result" data-id="${r.id}">
            <span class="card__icon">${icon("file", "i--md")}</span>
            <span class="card__body"><span class="card__title">${esc(r.title)}</span><span class="card__sub">${fmtDate(r.date)} · ${esc(doctor(r.doctorId).name)}${r.forId === "son" ? " · Alikhan" : ""}</span></span>
            <span class="row">${r.fresh ? '<span class="badge badge--info">New</span>' : '<span class="badge badge--success">Ready</span>'}${icon("chevR", "i--md card__chev")}</span>
          </button>`).join("")}</div>`
          : `<div class="empty"><span class="card__icon">${icon("flask")}</span><b>No results yet</b><p class="muted">Your doctor uploads results here after the visit.</p></div>`}
      </main>
      ${tabBar()}`;
  }

  function screenResult() {
    const r = state.results.find((x) => x.id === ui.params.id);
    if (r.fresh) { r.fresh = false; save(); }
    return `
      ${header(r.title, `${fmtDate(r.date)} · ${doctor(r.doctorId).name}`)}
      <main class="content">
        ${r.rows && r.rows.length ? `<div class="list"><table class="result-table"><thead><tr><th>Test</th><th>Value</th><th>Normal</th></tr></thead><tbody>
          ${r.rows.map(([n, v, ref, f]) => `<tr><td>${esc(n)}</td><td class="${f === "high" ? "flag-high" : ""}">${esc(v)}${f === "high" ? " ↑" : ""}</td><td>${esc(ref)}</td></tr>`).join("")}
        </tbody></table></div>` : ""}
        <section class="section"><h2 class="section__title">Doctor's note</h2><p class="muted">${esc(r.note || "No comment.")}</p></section>
        <div class="card"><span class="card__icon">${icon("file", "i--md")}</span><span class="card__body"><span class="card__title">${esc(r.file)}</span><span class="card__sub">PDF · signed by the clinic</span></span><button class="btn btn--secondary btn--sm" data-action="download">Download</button></div>
      </main>`;
  }

  function screenProfile() {
    const isDoc = state.role === "doctor";
    const d = doctor(ME_DOCTOR_ID);
    return `
      ${header("Profile", "", { back: false })}
      <main class="content">
        <div class="card">
          <span class="avatar avatar--lg">${isDoc ? initials(d.name) : state.isLoggedIn ? "AN" : icon("user")}</span>
          <span class="card__body"><span class="card__title">${isDoc ? esc(d.name) : state.isLoggedIn ? ME.name : "Guest"}</span><span class="card__sub">${isDoc ? esc(d.spec) + " · HealthKeep Dostyk, Abay" : state.isLoggedIn ? ME.phone : "Sign in to book and see results"}</span></span>
        </div>
        ${!isDoc && state.isLoggedIn ? `<section class="section"><div class="section__head"><h2 class="section__title">Family members</h2><button class="link" data-action="add-member">+ Add</button></div>
          <div class="list">${state.family.map((f) => `<div class="list-row"><span class="avatar avatar--sm">${esc(initials(f.name))}</span><span class="grow"><b>${esc(f.name)}</b><span class="caption">${esc(f.rel)}</span></span>${f.id === "me" ? "" : `<button class="icon-btn icon-btn--sm" data-action="ask-remove-member" data-id="${f.id}" aria-label="Remove ${esc(f.name)}" style="color:var(--color-error)">${icon("x", "i--md")}</button>`}</div>`).join("")}</div></section>` : ""}
        <section class="section"><h2 class="section__title">Settings</h2>
          <div class="list">
            <label class="list-row">${icon("moon", "i--md")}<span class="grow"><b>Dark theme</b></span><span class="switch"><input type="checkbox" data-input="theme" ${state.theme === "dark" ? "checked" : ""} aria-label="Dark theme"><span></span></span></label>
            <label class="list-row">${icon("bell", "i--md")}<span class="grow"><b>Visit reminders</b><span class="caption">1 day and 2 hours before</span></span><span class="switch"><input type="checkbox" data-input="notify" ${state.notify ? "checked" : ""} aria-label="Visit reminders"><span></span></span></label>
            <div class="list-row">${icon("globe", "i--md")}<span class="grow"><b>Language</b></span>
              <select class="select" style="width:120px;min-height:40px" data-input="lang" aria-label="Language">${["EN", "RU", "KZ"].map((l) => `<option ${state.lang === l ? "selected" : ""}>${l}</option>`).join("")}</select></div>
            ${isDoc ? `<button class="list-row" data-action="open-reviews" data-id="${d.id}">${icon("star", "i--md")}<span class="grow"><b>My reviews</b><span class="caption">${ratingOf(d).avg} · ${ratingOf(d).count} reviews</span></span>${icon("chevR", "i--md card__chev")}</button>` : ""}
            ${!isDoc && state.isLoggedIn ? `<button class="list-row" data-action="soon">${icon("card", "i--md")}<span class="grow"><b>Payment cards</b><span class="caption">Visa •••• 4417</span></span>${icon("chevR", "i--md card__chev")}</button>` : ""}
          </div>
        </section>
        ${state.isLoggedIn ? `<button class="btn btn--danger-outline btn--block" data-action="ask-logout">${icon("logout", "i--md")}Sign out</button>`
          : `<button class="btn btn--primary btn--block" data-action="to-login">Sign in</button>`}
        <p class="caption" style="text-align:center">HealthKeep v1.0 · UI/UX final project</p>
      </main>
      ${tabBar()}`;
  }

  /* ================= SCREENS: Doctor ================= */
  function screenDocToday() {
    const d = doctor(ME_DOCTOR_ID);
    const dates = Array.from({ length: 7 }, (_, i) => ymd(addDays(new Date(), i)));
    const list = state.appointments.filter((a) => a.doctorId === d.id && a.date === ui.docDate && a.status !== "cancelled").sort((a, b) => a.time.localeCompare(b.time));
    const done = list.filter((a) => a.status === "completed");
    const income = done.reduce((s, a) => s + a.price, 0);
    const working = !!slotsFor(d, ui.docDate);
    return `
      <header class="header">
        <div class="header__titles"><p class="header__eyebrow">${esc(d.name)}</p><h1 class="header__title">${ui.docDate === today() ? "Today's sessions" : fmtDate(ui.docDate)}</h1></div>
        <button class="icon-btn" data-action="notifications" aria-label="Notifications">${icon("bell")}${!state.seen.doctor ? '<span class="icon-btn__dot"></span>' : ""}</button>
      </header>
      <main class="content">
        <div class="chips">${dates.map((ds) => { const dd = parseYmd(ds); const n = state.appointments.filter((a) => a.doctorId === d.id && a.date === ds && a.status !== "cancelled").length;
          return `<button class="chip date-chip ${ui.docDate === ds ? "chip--selected" : ""}" data-action="doc-date" data-id="${ds}"><small>${ds === today() ? "Today" : DOW[dd.getDay()]}</small><b>${dd.getDate()}</b><small>${n ? n + " pts" : "—"}</small></button>`; }).join("")}</div>
        <div class="section__head"><span class="muted">${weekPatients().length} patients this week</span><button class="link" data-action="all-patients">All patients ›</button></div>
        <div class="stats">
          <div class="stat stat--brand"><b>${list.length}</b><span>Sessions</span></div>
          <div class="stat"><b>${done.length}</b><span>Completed</span></div>
          <div class="stat"><b>${income ? Math.round(income / 1000) + "k" : 0}</b><span>Earned, ₸</span></div>
        </div>
        ${!working ? `<div class="empty"><span class="card__icon">${icon("sun")}</span><b>Day off</b><p class="muted">You don't work on ${DOW_LONG[parseYmd(ui.docDate).getDay()]}s. Change it in Schedule.</p><button class="btn btn--secondary btn--sm" data-action="tab" data-route="d-schedule">Open schedule</button></div>`
          : list.length ? `<div class="timeline">${list.map((a) => `
            <div class="session ${a.status !== "upcoming" ? "session--done" : ""}">
              <span class="session__time">${a.time}</span>
              <button class="card" data-action="open-appt" data-id="${a.id}">
                <span class="avatar avatar--sm">${initials(a.patient)}</span>
                <span class="card__body"><span class="card__title">${esc(a.patient)}</span><span class="card__sub">${esc(svc(a.serviceId).name)} · ${esc(clinic(a.clinicId).name.replace("HealthKeep ", ""))}</span></span>
                <span class="card__meta">${statusBadge(a.status)}${a.mine ? '<span class="badge badge--info">New · app</span>' : ""}</span>
              </button>
            </div>`).join("")}</div>`
          : `<div class="empty"><span class="card__icon">${icon("calendar")}</span><b>No sessions yet</b><p class="muted">Free slots are open for booking in the app.</p></div>`}
      </main>
      ${tabBar()}`;
  }

  function weekPatients() {
    const from = today(); const to = ymd(addDays(new Date(), 6));
    const list = state.appointments.filter((a) => a.doctorId === ME_DOCTOR_ID && a.date >= from && a.date <= to && a.status !== "cancelled").sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    const byName = new Map();
    for (const a of list) { if (!byName.has(a.patient)) byName.set(a.patient, { first: a, count: 0 }); byName.get(a.patient).count++; }
    return [...byName.values()];
  }

  function screenDocPatients() {
    const ps = weekPatients();
    return `
      ${header("All patients", `${ps.length} patients this week`, { eyebrow: `${fmtDate(today())} – ${fmtDate(ymd(addDays(new Date(), 6)))}` })}
      <main class="content">
        ${ps.length ? `<div class="stack">${ps.map(({ first: a, count }) => `
          <button class="card" data-action="open-appt" data-id="${a.id}">
            <span class="avatar avatar--sm">${initials(a.patient)}</span>
            <span class="card__body"><span class="card__title">${esc(a.patient)}</span><span class="card__sub">${fmtDate(a.date)} · ${a.time} · ${esc(svc(a.serviceId).name)}</span></span>
            <span class="card__meta">${count > 1 ? `<span class="badge badge--info">${count} visits</span>` : statusBadge(a.status)}</span>
          </button>`).join("")}</div>`
          : `<div class="empty"><span class="card__icon">${icon("users")}</span><b>No patients this week</b><p class="muted">Free slots are open for booking in the app.</p></div>`}
      </main>
      ${tabBar()}`;
  }

  function screenDocAppt() {
    const a = state.appointments.find((x) => x.id === ui.params.id);
    const f = ui.apptForm;
    if (f.id !== a.id) Object.assign(ui.apptForm, { id: a.id, status: a.status === "upcoming" ? "completed" : a.status, title: svc(a.serviceId).name, file: "", note: "", notify: true, error: "" });
    const existing = state.results.find((r) => r.apptId === a.id);
    return `
      ${header(a.patient, `${fmtDate(a.date)} · ${a.time} · ${svc(a.serviceId).name}`)}
      <main class="content">
        <div class="summary">
          <div class="summary__row"><span>Status</span><b>${statusBadge(a.status)}</b></div>
          <div class="summary__row"><span>Clinic</span><b>${esc(clinic(a.clinicId).name)}</b></div>
          <div class="summary__row"><span>Price</span><b>${money(a.price)}</b></div>
          <div class="summary__row"><span>Payment</span><b>${a.pay === "card" ? '<span class="badge badge--success">Paid online</span>' : "At the clinic"}</b></div>
          <div class="summary__row"><span>Phone</span><b>+7 7•• ••• •• ${pad(hash(a.patient) % 100)}</b></div>
        </div>
        <section class="section"><h2 class="section__title">Visit outcome</h2>
          <div class="stack">
            ${[["completed", "Completed", "The patient came and was seen"], ["no-show", "No-show", "The patient did not come"], ["upcoming", "Still waiting", "Keep the visit open"]].map(([v, t, s]) => `
              <label class="option radio"><input type="radio" name="st" value="${v}" data-input="appt-status" ${f.status === v ? "checked" : ""}><span class="radio__dot"></span><span class="option__text"><b>${t}</b><span class="caption">${s}</span></span></label>`).join("")}
          </div>
        </section>
        <section class="section"><h2 class="section__title">Test result</h2>
          ${existing ? `<div class="alert alert--success">${icon("check")}<span>Result “${esc(existing.title)}” was sent to the patient on ${fmtDate(existing.date)}.</span></div>` : `
          <label class="field"><span class="field__label">Title</span><input class="input" data-input="res-title" value="${esc(f.title)}" ${f.status !== "completed" ? "disabled" : ""}></label>
          <label class="field ${f.error ? "field--error" : ""}"><span class="field__label">File (PDF or image)</span>
            <span class="btn btn--secondary ${f.status !== "completed" ? "is-off" : ""}" style="position:relative">${icon("upload", "i--md")}${f.file ? esc(f.file) : "Choose a file"}
              <input type="file" accept=".pdf,image/*" data-input="res-file" style="position:absolute;inset:0;opacity:0;cursor:pointer" ${f.status !== "completed" ? "disabled" : ""} aria-label="Choose result file"></span>
            ${f.error ? `<span class="field__error">${icon("alert", "i--sm")}${esc(f.error)}</span>` : ""}
          </label>
          <label class="field"><span class="field__label">Comment for the patient</span><textarea class="textarea" data-input="res-note" placeholder="e.g. All values are normal. Repeat in 6 months." ${f.status !== "completed" ? "disabled" : ""}>${esc(f.note)}</textarea></label>
          <label class="check"><input type="checkbox" data-input="res-notify" ${f.notify ? "checked" : ""}><span class="check__box">${icon("check")}</span><span>Notify the patient by push and SMS</span></label>`}
        </section>
      </main>
      <div class="bottom"><button class="btn btn--primary btn--block" data-action="save-appt">Save</button></div>`;
  }

  function screenDocSchedule() {
    const d = doctor(ME_DOCTOR_ID);
    const s = ui.sched || (ui.sched = JSON.parse(JSON.stringify(d.schedule)));
    const times = []; for (let m = 7 * 60; m <= 21 * 60; m += 30) times.push(toTime(m));
    const bad = toMin(s.end) <= toMin(s.start);
    const count = bad ? 0 : Math.floor((toMin(s.end) - toMin(s.start) - (s.lunch ? 60 : 0)) / s.slot);
    return `
      ${header("Working hours", "Patients see free slots from this schedule", { back: false })}
      <main class="content">
        <section class="section"><h2 class="section__title">Working days</h2>
          <div class="row row--wrap">${[1, 2, 3, 4, 5, 6, 0].map((i) => `<button class="chip ${s.days.includes(i) ? "chip--selected" : ""}" data-action="toggle-day" data-id="${i}" aria-pressed="${s.days.includes(i)}">${DOW[i]}</button>`).join("")}</div>
        </section>
        <section class="section"><h2 class="section__title">Hours</h2>
          <div class="row">
            <label class="field grow"><span class="field__label">Start</span><select class="select" data-input="sched-start">${times.map((t) => `<option ${s.start === t ? "selected" : ""}>${t}</option>`).join("")}</select></label>
            <label class="field grow ${bad ? "field--error" : ""}"><span class="field__label">End</span><select class="select" data-input="sched-end">${times.map((t) => `<option ${s.end === t ? "selected" : ""}>${t}</option>`).join("")}</select></label>
          </div>
          ${bad ? `<p class="field__error">${icon("alert", "i--sm")}The end time must be later than the start time.</p>` : ""}
          <label class="list-row list" style="border-radius:var(--radius-md)">${icon("clock", "i--md")}<span class="grow"><b>Lunch break 13:00–14:00</b></span><span class="switch"><input type="checkbox" data-input="sched-lunch" ${s.lunch ? "checked" : ""} aria-label="Lunch break"><span></span></span></label>
        </section>
        <section class="section"><h2 class="section__title">Slot length</h2>
          <div class="segmented" role="group" aria-label="Slot length">${[15, 20, 30, 45].map((m) => `<button data-action="slot-len" data-id="${m}" aria-pressed="${s.slot === m}">${m} min</button>`).join("")}</div>
        </section>
        <div class="list">${[1, 2, 3, 4, 5, 6, 0].map((i) => `<div class="day-row"><span class="day-row__name">${DOW[i]}</span><span class="day-row__hours">${!s.days.includes(i) ? "Day off" : bad ? "Check the hours" : `${s.start}–${s.end}${s.lunch ? " · lunch 13–14" : ""}`}</span>${!s.days.includes(i) ? '<span class="badge badge--neutral">Off</span>' : bad ? '<span class="badge badge--error">Error</span>' : `<span class="badge badge--success">${count} slots</span>`}</div>`).join("")}</div>
      </main>
      <div class="bottom"><button class="btn btn--primary btn--block" data-action="save-schedule" ${bad || !s.days.length || !ui.dirty ? "disabled" : ""}>${ui.dirty ? "Save schedule" : "Saved"}</button></div>
      ${tabBar()}`;
  }

  function screenDocServices() {
    const d = doctor(ME_DOCTOR_ID);
    const ids = Object.keys(d.services);
    return `
      ${header("Services and prices", "What patients see when they book you", { back: false })}
      <main class="content">
        <p class="muted">Type a new price and it is saved right away. Switch a service off to hide it from booking.</p>
        ${ids.map((id) => { const v = d.services[id]; return `
          <article class="card card--col">
            <div class="row"><span class="card__icon">${icon("stetho", "i--md")}</span><span class="card__body"><span class="card__title">${esc(svc(id).name)}</span><span class="card__sub">${v.on ? "Visible to patients" : "Hidden from booking"}</span></span>
              <span class="switch"><input type="checkbox" data-input="svc-on" data-id="${id}" ${v.on ? "checked" : ""} aria-label="Show ${esc(svc(id).name)}"><span></span></span></div>
            <div class="row">
              <label class="field grow"><span class="field__label">Price</span><span class="input-suffix"><input class="input" type="number" min="1000" step="500" inputmode="numeric" data-input="svc-price" data-id="${id}" value="${v.price}"><span>₸</span></span></label>
              <label class="field" style="width:120px"><span class="field__label">Duration</span><select class="select" data-input="svc-dur" data-id="${id}">${[10, 15, 20, 30, 45, 60].map((m) => `<option value="${m}" ${v.dur === m ? "selected" : ""}>${m} min</option>`).join("")}</select></label>
            </div>
          </article>`; }).join("")}
        <div class="alert alert--info">${icon("info")}<span>Prices update in the patient app right away. Patients who already booked keep their price.</span></div>
      </main>
      ${tabBar()}`;
  }


  /* ---------- Modals ---------- */
  function modalHTML() {
    const m = ui.modal;
    if (!m) return "";
    if (m.type === "summary") return sheetSummary();
    const confirm = (ic, tone, title, text, okLabel, okAction, okClass = "btn--danger") => `
      <div class="overlay overlay--center" data-action="close-modal-bg">
        <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="m-t">
          <span class="card__icon" style="background:var(--color-${tone}-bg);color:var(--color-${tone})">${icon(ic)}</span>
          <h2 id="m-t">${title}</h2><p class="muted">${text}</p>
          <div class="modal__actions"><button class="btn btn--secondary" data-action="close-modal">Keep it</button><button class="btn ${okClass}" data-action="${okAction}">${okLabel}</button></div>
        </div>
      </div>`;
    if (m.type === "cancel") {
      const a = state.appointments.find((x) => x.id === m.id);
      return confirm("alert", "error", "Cancel this visit?", `${esc(doctor(a.doctorId).name)}, ${fmtDate(a.date)} at ${a.time}.${a.pay === "card" ? " The money returns to your card in 1–3 days." : ""}`, "Cancel visit", "confirm-cancel");
    }
    if (m.type === "logout") return confirm("logout", "warning", "Sign out?", "You will need an SMS code to sign in again.", "Sign out", "logout");
    if (m.type === "need-login") return `
      <div class="overlay overlay--center" data-action="close-modal-bg">
        <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="m-t">
          <span class="card__icon">${icon("user")}</span><h2 id="m-t">Sign in to book</h2>
          <p class="muted">It takes 30 seconds: phone number and an SMS code. Your choice will be kept.</p>
          <div class="modal__actions"><button class="btn btn--secondary" data-action="close-modal">Later</button><button class="btn btn--primary" data-action="to-login">Sign in</button></div>
        </div>
      </div>`;
    if (m.type === "remove-member") {
      const f = state.family.find((x) => x.id === m.id);
      return confirm("x", "error", `Remove ${esc(f.name)}?`, "Their past visits stay in your history. You can add them again later.", "Remove", "remove-member");
    }
    if (m.type === "add-member") {
      const f = ui.newMember;
      return `<div class="overlay" data-action="close-modal-bg"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="am-t"><div class="sheet__grab"></div>
        <div class="sheet__head"><h2 id="am-t">Add a family member</h2><button class="icon-btn icon-btn--sm" data-action="close-modal" aria-label="Close">${icon("x")}</button></div>
        <div class="sheet__body">
          <label class="field ${f.error ? "field--error" : ""}"><span class="field__label">Full name</span><input class="input" data-input="nm-name" value="${esc(f.name)}" placeholder="e.g. Dana Nurlanova" autocomplete="off">${f.error ? `<span class="field__error">${icon("alert", "i--sm")}${esc(f.error)}</span>` : ""}</label>
          <label class="field"><span class="field__label">Relation</span><select class="select" data-input="nm-rel">${["Daughter", "Son", "Spouse", "Parent", "Other"].map((r) => `<option ${f.rel === r ? "selected" : ""}>${r}</option>`).join("")}</select></label>
          <label class="field"><span class="field__label">Year of birth</span><select class="select" data-input="nm-year">${Array.from({ length: 90 }, (_, i) => new Date().getFullYear() - i).map((y) => `<option ${String(f.year) === String(y) ? "selected" : ""}>${y}</option>`).join("")}</select></label>
        </div>
        <div class="sheet__foot"><button class="btn btn--primary btn--block" data-action="save-member">Add to family</button></div></div></div>`;
    }
    if (m.type === "calendar") {
      const b = state.booking; const d = doctor(b.doctor);
      const first = new Date(ui.calMonth.y, ui.calMonth.m, 1);
      const days = new Date(ui.calMonth.y, ui.calMonth.m + 1, 0).getDate();
      const lead = (first.getDay() + 6) % 7;
      const now = new Date(); const minM = now.getFullYear() * 12 + now.getMonth(); const curM = ui.calMonth.y * 12 + ui.calMonth.m;
      const cells = [];
      for (let i = 0; i < lead; i++) cells.push('<span></span>');
      for (let day = 1; day <= days; day++) {
        const ds = ymd(new Date(ui.calMonth.y, ui.calMonth.m, day));
        const past = ds < today(); const sl = past ? null : slotsFor(d, ds); const off = !past && !sl; const full = sl && !sl.some((x) => !x.busy);
        const dis = past || off || full;
        cells.push(`<button class="cal-day ${b.date === ds ? "cal-day--sel" : ""} ${ds === today() ? "cal-day--today" : ""} ${off ? "cal-day--off" : ""}" data-action="cal-pick" data-id="${ds}" ${dis ? "disabled" : ""} aria-label="${day} ${MON[ui.calMonth.m]}${off ? ", day off" : full ? ", fully booked" : ""}">${day}</button>`);
      }
      return `<div class="overlay" data-action="close-modal-bg"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="cal-t"><div class="sheet__grab"></div>
        <div class="sheet__head"><h2 id="cal-t">${["January","February","March","April","May","June","July","August","September","October","November","December"][ui.calMonth.m]} ${ui.calMonth.y}</h2>
          <div class="row"><button class="icon-btn icon-btn--sm" data-action="cal-prev" aria-label="Previous month" ${curM <= minM ? "disabled" : ""}>${icon("chevL")}</button><button class="icon-btn icon-btn--sm" data-action="cal-next" aria-label="Next month" ${curM >= minM + 2 ? "disabled" : ""}>${icon("chevR")}</button></div></div>
        <div class="sheet__body">
          <div class="cal">${["Mo","Tu","We","Th","Fr","Sa","Su"].map((w) => `<span class="cal-w">${w}</span>`).join("")}${cells.join("")}</div>
          <p class="caption">${esc(d.name)} works ${d.schedule.days.slice().sort((a, b2) => ((a + 6) % 7) - ((b2 + 6) % 7)).map((x) => DOW[x]).join(", ")}. Grey crossed-out days are off.</p>
        </div><div class="sheet__foot"></div></div></div>`;
    }
    if (m.type === "notifications") {
      const lastReview = state.reviews.filter((r) => r.doctorId === ME_DOCTOR_ID)[0];
      const items = !state.isLoggedIn ? []
        : state.role === "doctor"
        ? [lastReview ? ["star", `New review · ${lastReview.stars} stars`, lastReview.author, "reviews"] : null,
           ["calendar", "New booking from the app", "Aliya Nurlanova booked GP consultation", "d-today"],
           ["clock", "Your next session starts in 30 min", "Check today's list", "d-today"]].filter(Boolean)
        : [["clock", "Reminder", "Your visit is tomorrow. Tap Bookings to see details.", "bookings"],
           ["flask", "Your blood test is ready", "Open Results to see the values", "results"]];
      return `<div class="overlay" data-action="close-modal-bg"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="n-t"><div class="sheet__grab"></div>
        <div class="sheet__head"><h2 id="n-t">Notifications</h2><button class="icon-btn icon-btn--sm" data-action="close-modal" aria-label="Close">${icon("x")}</button></div>
        <div class="sheet__body">${items.length ? `<div class="list">${items.map(([ic, t, sub, go]) => `<button class="list-row" data-action="notif-go" data-route="${go}">${'<span class="card__icon">' + icon(ic, "i--md") + "</span>"}<span class="grow"><b>${t}</b><span class="caption">${esc(sub)}</span></span>${icon("chevR", "i--md card__chev")}</button>`).join("")}</div>`
          : `<div class="empty"><span class="card__icon">${icon("bell")}</span><b>No notifications</b><p class="muted">Sign in to get visit reminders and results.</p></div>`}</div><div class="sheet__foot"></div></div></div>`;
    }
    if (m.type === "reviews") {
      const d = doctor(m.id); const r = ratingOf(d); const list = reviewsFor(d);
      return `<div class="overlay" data-action="close-modal-bg"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="rv-t"><div class="sheet__grab"></div>
        <div class="sheet__head"><h2 id="rv-t">Reviews</h2><button class="icon-btn icon-btn--sm" data-action="close-modal" aria-label="Close">${icon("x")}</button></div>
        <div class="sheet__body">
          <div class="card"><span class="avatar avatar--sm">${initials(d.name)}</span><span class="card__body"><span class="card__title">${esc(d.name)}</span><span class="card__sub">${esc(d.spec)}</span></span><span class="card__meta"><span class="rating-big">${r.avg}</span>${stars(Math.round(r.avg))}</span></div>
          <div class="stack">${list.map((x) => `<article class="review"><div class="row" style="justify-content:space-between"><b>${esc(x.author)}</b><span class="caption">${fmtDate(x.date)}</span></div>${stars(x.stars)}${x.text ? `<p>${esc(x.text)}</p>` : ""}</article>`).join("")}</div>
          <p class="caption" style="text-align:center">Showing ${list.length} of ${r.count} reviews · demo</p>
        </div><div class="sheet__foot"></div></div></div>`;
    }
    if (m.type === "rate") {
      const a = state.appointments.find((x) => x.id === m.id); const d = doctor(a.doctorId);
      return `<div class="overlay" data-action="close-modal-bg"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="rt-t"><div class="sheet__grab"></div>
        <div class="sheet__head"><h2 id="rt-t">How was your visit?</h2><button class="icon-btn icon-btn--sm" data-action="close-modal" aria-label="Close">${icon("x")}</button></div>
        <div class="sheet__body">
          <p class="muted">${esc(d.name)} · ${esc(svc(a.serviceId).name)} · ${fmtDate(a.date)}</p>
          <div class="star-pick" role="group" aria-label="Rating">${[1, 2, 3, 4, 5].map((n) => `<button class="${n <= m.stars ? "on" : ""}" data-action="rate-star" data-id="${n}" aria-label="${n} stars" aria-pressed="${n === m.stars}">${icon("star")}</button>`).join("")}</div>
          <label class="field"><span class="field__label">Your comment (optional)</span><textarea class="input textarea" data-input="rv-text" rows="3" placeholder="e.g. The doctor explained everything clearly.">${esc(m.text || "")}</textarea></label>
        </div>
        <div class="sheet__foot"><button class="btn btn--primary btn--block" data-action="save-review" ${m.stars ? "" : "disabled"}>Publish review</button></div></div></div>`;
    }
    return "";
  }

  /* ---------- Render ---------- */
  const SCREENS = { login: screenLogin, home: screenHome, clinics: screenClinics, services: screenServices, doctors: screenDoctors, slot: screenSlot,
    success: screenSuccess, bookings: screenBookings, results: screenResults, result: screenResult, profile: screenProfile,
    "d-today": screenDocToday, "d-patients": screenDocPatients, "d-appt": screenDocAppt, "d-schedule": screenDocSchedule, "d-services": screenDocServices };

  const root = document.getElementById("app");
  function render(scrollTop) {
    const prevScroll = root.querySelector(".content")?.scrollTop || 0;
    const focusKey = document.activeElement?.dataset?.input;
    const caret = document.activeElement?.selectionStart;
    root.dataset.theme = state.theme;
    document.body.style.setProperty("--app-bg", state.theme === "dark" ? "#0b1220" : "#f8fafc");
    root.innerHTML = (SCREENS[ui.route] || screenHome)() + modalHTML() +
      (ui.toast ? `<div class="toast" role="status">${icon("check", "i--md")}<span>${esc(ui.toast)}</span></div>` : "");
    if (window.HKi18n) window.HKi18n.translate(root, state.lang);
    document.documentElement.lang = { EN: "en", RU: "ru", KZ: "kk" }[state.lang] || "en";
    const c = root.querySelector(".content");
    if (c && !scrollTop) c.scrollTop = prevScroll;
    if (focusKey) {
      const el = root.querySelector(`[data-input="${focusKey}"]`);
      if (el && el.type !== "radio" && el.type !== "checkbox") { el.focus(); try { el.setSelectionRange(caret, caret); } catch (e) { /* not a text field */ } }
    }
    if (ui.route === "login" && ui.loginStep === "code" && !root.querySelector(".otp input:focus")) root.querySelector(".otp input")?.focus();
    save();
  }

  /* ---------- Actions ---------- */
  function startBooking(preset = {}) {
    state.booking = Object.assign(blankBooking(), preset);
    if (!state.booking.clinic) return go("clinics");
    if (!state.booking.service) return go("services");
    if (!state.booking.doctor) return go("doctors");
    go("slot");
  }

  const actions = {
    back,
    tab: (el) => tab(el.dataset.route),
    role: (el) => { state.role = el.dataset.role; render(); },
    guest: () => { state.isLoggedIn = false; state.role = "patient"; ui.history = []; go("home", {}, false); },
    "to-login": () => { ui.modal = null; ui.loginStep = "phone"; ui.history = []; go("login", {}, false); },
    resend: () => { ui.codeError = ""; toast("A new code was sent. Demo code: 1234"); },
    notifications: () => { ui.modal = { type: "notifications" }; if (state.isLoggedIn) state.seen[state.role === "doctor" ? "doctor" : "patient"] = true; save(); render(); },
    "notif-go": (el) => { const r = el.dataset.route; ui.modal = null; if (r === "reviews") { ui.modal = { type: "reviews", id: ME_DOCTOR_ID }; render(); } else tab(r); },
    "open-reviews": (el) => { ui.modal = { type: "reviews", id: el.dataset.id }; render(); },
    "rate-visit": (el) => { ui.modal = { type: "rate", id: el.dataset.id, stars: 0, text: "" }; render(); },
    "rate-star": (el) => { ui.modal.stars = Number(el.dataset.id); render(); },
    "save-review": () => {
      const m = ui.modal; const a = state.appointments.find((x) => x.id === m.id);
      state.reviews.unshift({ id: uid(), doctorId: a.doctorId, apptId: a.id, author: a.forId === "son" ? "Aliya N. (for Alikhan)" : "Aliya N.", stars: m.stars, text: (m.text || "").trim(), date: today() });
      a.reviewed = m.stars; state.seen.doctor = false; ui.modal = null; save(); render(); toast("Thanks! Your review is published.");
    },
    "close-modal": () => { ui.modal = null; render(); },
    "close-modal-bg": (el, e) => { if (e.target === el) actions["close-modal"](); },
    "start-booking": () => startBooking(),
    "pick-clinic": (el) => { if (ui.route === "home") return startBooking({ clinic: el.dataset.id }); const b = state.booking; b.clinic = el.dataset.id; b.doctor = b.time = b.date = null;
      if (b.service && minPrice(b.service, b.clinic)) return go("doctors");
      b.service = null; go("services"); },
    "pick-service": (el) => { state.booking.service = el.dataset.id; state.booking.doctor = state.booking.time = state.booking.date = null; go("doctors"); },
    "pick-doctor": (el) => { state.booking.doctor = el.dataset.id; state.booking.date = state.booking.time = null; go("slot"); },
    "quick-service": (el) => { ui.search = ""; startBooking({ service: el.dataset.id, clinic: null }); },
    "quick-doctor": (el) => { const d = doctor(el.dataset.id); ui.search = ""; startBooking({ clinic: d.clinics[0], service: Object.keys(d.services).find((k) => d.services[k].on), doctor: d.id }); },
    "pick-date": (el) => { state.booking.date = el.dataset.id; state.booking.time = null; render(); },
    "pick-time": (el) => { state.booking.time = el.dataset.id; render(); },
    "open-summary": () => { if (!state.isLoggedIn) { ui.modal = { type: "need-login" }; ui.resumeBooking = true; return render(); } ui.modal = { type: "summary" }; render(); },
    "confirm-booking": () => {
      const b = state.booking; const d = doctor(b.doctor);
      const a = { id: uid(), mine: true, patient: forName(b.forId), forId: b.forId, doctorId: b.doctor, clinicId: b.clinic, serviceId: b.service, price: d.services[b.service].price, date: b.date, time: b.time, status: "upcoming", pay: b.pay };
      state.appointments.push(a);
      state.booking = blankBooking();
      ui.history = [];
      go("success", { id: a.id }, false);
    },
    "open-bookings": () => tab("bookings"),
    "bookings-tab": (el) => { ui.bookingsTab = el.dataset.id; render(); },
    "ask-cancel": (el) => { ui.modal = { type: "cancel", id: el.dataset.id }; render(); },
    "confirm-cancel": () => { const a = state.appointments.find((x) => x.id === ui.modal.id); a.status = "cancelled"; ui.modal = null; toast("Visit cancelled. The slot is free again."); },
    reschedule: (el) => { const a = state.appointments.find((x) => x.id === el.dataset.id); state.booking = Object.assign(blankBooking(), { clinic: a.clinicId, service: a.serviceId, doctor: a.doctorId, date: a.date, rescheduleId: a.id }); go("slot"); },
    "confirm-reschedule": () => { const b = state.booking; const a = state.appointments.find((x) => x.id === b.rescheduleId); a.date = b.date; a.time = b.time; state.booking = blankBooking(); ui.history = []; ui.route = "bookings"; toast(`Moved to ${fmtDate(a.date)} at ${a.time}`); },
    rebook: (el) => { const a = state.appointments.find((x) => x.id === el.dataset.id); startBooking({ clinic: a.clinicId, service: a.serviceId, doctor: a.doctorId }); },
    "open-result": (el) => go("result", { id: el.dataset.id }),
    download: () => toast("Result saved to Files"),
    soon: () => toast("Coming in the next version"),
    "add-member": () => { ui.newMember = { name: "", rel: "Daughter", year: new Date().getFullYear() - 5, error: "" }; ui.modal = { type: "add-member" }; render(); },
    "save-member": () => {
      const f = ui.newMember; const name = f.name.trim();
      if (name.length < 2) { f.error = "Enter the full name."; return render(); }
      if (state.family.some((x) => x.name.toLowerCase() === name.toLowerCase())) { f.error = "This person is already in your family list."; return render(); }
      const age = new Date().getFullYear() - Number(f.year);
      state.family.push({ id: uid(), name, rel: `${f.rel}${f.rel === "Other" ? "" : ", " + age}` });
      ui.modal = null; toast(`${name} added. Choose them in “Who is it for?”`);
    },
    "ask-remove-member": (el) => { ui.modal = { type: "remove-member", id: el.dataset.id }; render(); },
    "remove-member": () => { const id = ui.modal.id; const f = state.family.find((x) => x.id === id); state.family = state.family.filter((x) => x.id !== id); if (state.booking.forId === id) state.booking.forId = "me"; ui.modal = null; toast(`${f.name} removed`); },
    "open-calendar": () => { const dd = parseYmd(state.booking.date || today()); ui.calMonth = { y: dd.getFullYear(), m: dd.getMonth() }; ui.modal = { type: "calendar" }; render(); },
    "cal-prev": () => { const t = ui.calMonth.y * 12 + ui.calMonth.m - 1; ui.calMonth = { y: Math.floor(t / 12), m: t % 12 }; render(); },
    "cal-next": () => { const t = ui.calMonth.y * 12 + ui.calMonth.m + 1; ui.calMonth = { y: Math.floor(t / 12), m: t % 12 }; render(); },
    "cal-pick": (el) => { state.booking.date = el.dataset.id; state.booking.time = null; ui.modal = null; render(); },
    "ask-logout": () => { ui.modal = { type: "logout" }; render(); },
    logout: () => { state.isLoggedIn = false; ui.modal = null; ui.loginStep = "phone"; ui.phone = ""; ui.history = []; go("login", {}, false); },
    // doctor
    "doc-date": (el) => { ui.docDate = el.dataset.id; render(); },
    "open-appt": (el) => go("d-appt", { id: el.dataset.id }),
    "all-patients": () => go("d-patients"),
    "set-lang": (el) => { state.lang = el.dataset.id; render(); },
    "save-appt": () => {
      const f = ui.apptForm; const a = state.appointments.find((x) => x.id === f.id);
      const hasResult = state.results.some((r) => r.apptId === a.id);
      if (f.status === "completed" && !hasResult && (f.file || f.note) && !f.file) { f.error = "Attach the result file or clear the comment."; return render(); }
      a.status = f.status;
      if (f.status === "completed" && f.file && !hasResult) {
        state.results.push({ id: uid(), apptId: a.id, forId: a.mine ? a.forId : null, title: f.title || svc(a.serviceId).name, date: today(), doctorId: a.doctorId, file: f.file, note: f.note, rows: [], fresh: true });
      }
      ui.apptForm = {};
      back();
      toast(f.file && !hasResult ? (f.notify ? "Saved. The patient got the result." : "Saved with the result.") : "Visit saved");
    },
    "toggle-day": (el) => { const s = ui.sched; const i = Number(el.dataset.id); s.days = s.days.includes(i) ? s.days.filter((x) => x !== i) : [...s.days, i]; ui.dirty = true; render(); },
    "slot-len": (el) => { ui.sched.slot = Number(el.dataset.id); ui.dirty = true; render(); },
    "save-schedule": () => { doctor(ME_DOCTOR_ID).schedule = JSON.parse(JSON.stringify(ui.sched)); ui.dirty = false; toast("Schedule saved. Patients see the new slots."); },
  };

  root.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    if (!el || el.disabled) return;
    const fn = actions[el.dataset.action];
    if (fn) { if (el.tagName === "A") e.preventDefault(); fn(el, e); }
  });

  // inputs
  root.addEventListener("input", (e) => {
    const el = e.target; const k = el.dataset.input;
    if (el.dataset.otp !== undefined) {
      el.value = el.value.replace(/\D/g, "").slice(-1);
      if (el.value && el.nextElementSibling) el.nextElementSibling.focus();
      const code = [...root.querySelectorAll("[data-otp]")].map((i) => i.value).join("");
      if (code.length === 4) root.querySelector('[data-form="code"]').requestSubmit();
      return;
    }
    if (k === "search") { ui.search = el.value; render(); }
    if (k === "res-title") ui.apptForm.title = el.value;
    if (k === "res-note") ui.apptForm.note = el.value;
    if (k === "rv-text" && ui.modal) ui.modal.text = el.value;
    if (k === "nm-name") { ui.newMember.name = el.value; if (ui.newMember.error) { ui.newMember.error = ""; } }
    if (k === "svc-price") { const v = Number(el.value); if (v >= 1000) { doctor(ME_DOCTOR_ID).services[el.dataset.id].price = v; save(); } }
    if (el.name === "phone") ui.phone = el.value;
  });
  root.addEventListener("keydown", (e) => {
    if (e.target.dataset.otp !== undefined && e.key === "Backspace" && !e.target.value) e.target.previousElementSibling?.focus();
  });
  root.addEventListener("paste", (e) => {
    if (e.target.dataset.otp === undefined) return;
    const digits = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 4);
    if (!digits) return;
    e.preventDefault();
    root.querySelectorAll("[data-otp]").forEach((i, n) => { i.value = digits[n] || ""; });
    if (digits.length === 4) root.querySelector('[data-form="code"]').requestSubmit();
  });
  root.addEventListener("change", (e) => {
    const el = e.target; const k = el.dataset.input;
    const map = {
      theme: () => { state.theme = el.checked ? "dark" : "light"; render(); },
      notify: () => { state.notify = el.checked; save(); },
      lang: () => { state.lang = el.value; render(); },
      forId: () => { state.booking.forId = el.value; save(); },
      pay: () => { state.booking.pay = el.value; render(); },
      "appt-status": () => { ui.apptForm.status = el.value; ui.apptForm.error = ""; render(); },
      "res-file": () => { ui.apptForm.file = el.files[0]?.name || ""; ui.apptForm.error = ""; render(); },
      "res-notify": () => { ui.apptForm.notify = el.checked; },
      "sched-start": () => { ui.sched.start = el.value; ui.dirty = true; render(); },
      "sched-end": () => { ui.sched.end = el.value; ui.dirty = true; render(); },
      "sched-lunch": () => { ui.sched.lunch = el.checked; ui.dirty = true; render(); },
      "svc-on": () => { doctor(ME_DOCTOR_ID).services[el.dataset.id].on = el.checked; render(); toast(el.checked ? "Visible to patients" : "Hidden from booking"); },
      "svc-dur": () => { doctor(ME_DOCTOR_ID).services[el.dataset.id].dur = Number(el.value); save(); },
      "svc-price": () => { const v = Number(el.value); if (v < 1000) { el.value = doctor(ME_DOCTOR_ID).services[el.dataset.id].price; toast("The minimum price is 1 000 ₸"); } else toast("Price updated"); },
      "nm-rel": () => { ui.newMember.rel = el.value; },
      "nm-year": () => { ui.newMember.year = el.value; }
    };
    map[k]?.();
  });

  root.addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target.dataset.form;
    if (form === "phone") {
      const digits = ui.phone.replace(/\D/g, "");
      const consent = e.target.consent.checked;
      if (digits.length !== 10 || digits[0] !== "7") ui.phoneError = "Enter 10 digits that start with 7, e.g. 701 234 56 78.";
      else if (!consent) ui.phoneError = "Please agree to the processing of personal data.";
      else { ui.phoneError = ""; ui.loginStep = "code"; ui.codeError = ""; }
      render();
    }
    if (form === "code") {
      const code = [...root.querySelectorAll("[data-otp]")].map((i) => i.value).join("");
      if (code !== "1234") { ui.codeError = code.length < 4 ? "Enter all 4 digits." : "Wrong code. Check the SMS and try again."; root.querySelectorAll("[data-otp]").forEach((i) => { i.value = ""; }); return render(); }
      state.isLoggedIn = true;
      ui.loginStep = "phone";
      ui.history = [];
      ui.sched = null; ui.dirty = false;
      if (state.role === "doctor") return go("d-today", {}, false);
      if (ui.resumeBooking && state.booking.time) { ui.resumeBooking = false; go("slot", {}, false); ui.modal = { type: "summary" }; return render(); }
      go("home", {}, false);
    }
  });

  if (state.isLoggedIn) ui.route = state.role === "doctor" ? "d-today" : "home";
  render(true);
})();
