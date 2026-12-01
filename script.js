/* ==========================================================================
   AM STUDIOS — SITE CONFIG
   Everything the owner might want to change lives here. No coding needed:
   edit the values, save, redeploy.
   ========================================================================== */
const CONFIG = {
  // Contact — replace with the real details before going live
  phone: "+353 1 000 0000",          // shown on site + "tap to call"
  whatsapp: "353870000000",          // international format, no + or spaces
  email: "bookings@amstudios.ie",
  instagram: "___amstudios___",
  address: ["Main Street", "Maynooth", "Co. Kildare, W23"],
  mapQuery: "Main Street, Maynooth, Co. Kildare, Ireland",

  // Booking
  // bookingUrl — the shop's Fresha booking link (Fresha dashboard → booking links).
  //   When set, every "Book" button on the site goes straight to Fresha, and the
  //   request form below becomes a backup ("Can't find a time?").
  //   PLACEHOLDER: replace with the real link, e.g. "https://www.fresha.com/a/am-studios-maynooth-xxxx".
  //   Set to "" to make the request form the main way to book again.
  // formEndpoint — optional Formspree URL so backup requests land in the shop's inbox.
  //   If empty, the form hands the request to WhatsApp (or email) pre-filled.
  bookingUrl: "https://www.fresha.com/",
  formEndpoint: "",

  slotMinutes: 30,
  bookingWindowDays: 28,
  minNoticeMinutes: 60,

  // 0 = Sunday … 6 = Saturday. null = closed. 24h "HH:MM".
  hours: {
    1: ["09:00", "18:00"],
    2: ["09:00", "18:00"],
    3: ["09:00", "18:00"],
    4: ["09:00", "20:00"],
    5: ["09:00", "20:00"],
    6: ["09:00", "17:00"],
    0: null,
  },
  closedDates: [], // e.g. ["2026-12-25", "2026-12-26"]

  services: [
    { name: "Skin Fade",            price: 22, mins: 45, desc: "Bald / foil fade, blended to perfection, styled to finish." },
    { name: "Classic Cut",          price: 20, mins: 30, desc: "Scissor or clipper cut, tapered neckline, hot towel." },
    { name: "Fade + Beard",         price: 30, mins: 60, desc: "Any fade plus a full beard shape-up with hot towel and razor line." },
    { name: "Beard Trim & Shape",   price: 12, mins: 20, desc: "Trim, shape and razor-lined edges. Beard oil finish." },
    { name: "Hot Towel Shave",      price: 20, mins: 30, desc: "Traditional straight-razor shave with hot towels." },
    { name: "Student Cut",          price: 17, mins: 30, desc: "Any cut, Mon–Thu, with valid student ID.", note: "Mon–Thu" },
    { name: "Kids Cut (Under 12)",  price: 15, mins: 30, desc: "Patient, quick and tidy. First cuts welcome." },
    { name: "Line-up / Shape-up",   price: 10, mins: 15, desc: "Edges, hairline and neck tidy between cuts." },
  ],

  // Drop real photos into /assets/gallery/ and list them here.
  gallery: [
    // { src: "assets/gallery/fade-1.jpg", alt: "Skin fade with textured crop" },
  ],
};

/* ==========================================================================
   Helpers
   ========================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const fmt = (mins) => `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Current time in Ireland, regardless of the visitor's device timezone.
function dublinNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Dublin", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date()).map((p) => [p.type, p.value])
  );
  const date = new Date(+parts.year, +parts.month - 1, +parts.day);
  return { date, ymd: ymd(date), day: date.getDay(), mins: +parts.hour * 60 + +parts.minute };
}

/* ==========================================================================
   Render content
   ========================================================================== */
function renderServices() {
  $("#services-list").innerHTML = CONFIG.services.map((s, i) => `
    <article class="service">
      <h3>${esc(s.name)}</h3>
      <div class="service__price">€${s.price}${s.note ? `<small>${esc(s.note)}</small>` : ""}</div>
      <p>${esc(s.desc)}</p>
      <div class="service__meta"><span>${s.mins} min</span>
        ${CONFIG.bookingUrl
          ? `<a class="service__book" href="${esc(CONFIG.bookingUrl)}" target="_blank" rel="noopener">Book on Fresha →</a>`
          : `<button class="service__book" data-i="${i}" type="button">Book this →</button>`}</div>
    </article>`).join("");

  $("#services-list").addEventListener("click", (e) => {
    const b = e.target.closest("button.service__book");
    if (!b) return;
    $("#f-service").value = b.dataset.i;
    $("#f-service").dispatchEvent(new Event("change"));
    $("#book").scrollIntoView({ behavior: "smooth" });
  });
}

function renderGallery() {
  const grid = $("#gallery-grid");
  if (CONFIG.gallery.length) {
    grid.innerHTML = CONFIG.gallery.map((g) =>
      `<figure><img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy"></figure>`).join("");
  } else {
    grid.innerHTML = Array.from({ length: 4 }, () =>
      `<figure><div class="placeholder"><div><img src="assets/logo.svg" alt=""><span>Fresh cuts coming soon</span></div></div></figure>`).join("");
  }
  $("#insta-link").href = `https://www.instagram.com/${CONFIG.instagram}/`;
  $("#insta-link").textContent = `Follow @${CONFIG.instagram}`;
}

function renderVisit() {
  $("#address").innerHTML = CONFIG.address.map(esc).join("<br>");
  const tel = CONFIG.phone.replace(/[^\d+]/g, "");
  $("#contact").innerHTML =
    `<a href="tel:${tel}">${esc(CONFIG.phone)}</a><br><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`;
  const q = encodeURIComponent(CONFIG.mapQuery);
  const map = $("#map");
  if (map) map.src = `https://www.google.com/maps?q=${q}&output=embed`;
  const dir = $("#directions");
  if (dir) dir.href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

  const today = dublinNow().day;
  const order = [1, 2, 3, 4, 5, 6, 0];
  $("#hours").innerHTML = order.map((d) => {
    const h = CONFIG.hours[d];
    return `<tr class="${d === today ? "today" : ""}"><td>${DAYS[d]}</td><td>${h ? `${h[0]} – ${h[1]}` : "Closed"}</td></tr>`;
  }).join("");
}

function renderStatus() {
  const now = dublinNow();
  const h = CONFIG.closedDates.includes(now.ymd) ? null : CONFIG.hours[now.day];
  const el = $("#open-status");
  if (h && now.mins >= toMin(h[0]) && now.mins < toMin(h[1])) {
    el.innerHTML = `<span class="dot" style="background:#4ade80"></span>Open now · until ${h[1]}`;
  } else {
    // find next opening
    for (let i = 0; i < 8; i++) {
      const d = new Date(now.date); d.setDate(d.getDate() + i);
      const hh = CONFIG.closedDates.includes(ymd(d)) ? null : CONFIG.hours[d.getDay()];
      if (!hh || (i === 0 && now.mins >= toMin(hh[0]))) continue;
      const when = i === 0 ? "today" : i === 1 ? "tomorrow" : DAYS[d.getDay()];
      el.innerHTML = `<span class="dot" style="background:var(--red-2)"></span>Closed · opens ${when} at ${hh[0]}`;
      return;
    }
  }
}

/* ==========================================================================
   Booking
   ========================================================================== */
const state = { slot: null };

function setupBooking() {
  const form = $("#booking-form");
  const svc = $("#f-service");
  const date = $("#f-date");

  const fallback = $("#fallback");
  if (CONFIG.bookingUrl) {
    // Fresha is the main way to book: point every Book button at it.
    document.querySelectorAll(".js-book").forEach((a) => {
      a.href = CONFIG.bookingUrl;
      a.target = "_blank";
      a.rel = "noopener";
    });
    $("#fresha-link").href = CONFIG.bookingUrl;
    $("#fresha").hidden = false;
    $("#book-intro").textContent = "Book online in under a minute. Pick your barber, service and time on Fresha.";
  } else {
    // No Fresha link: the request form is the main booking route.
    fallback.open = true;
    $("#fallback-summary").hidden = true;
  }

  svc.innerHTML = `<option value="">Choose a service…</option>` +
    CONFIG.services.map((s, i) => `<option value="${i}">${esc(s.name)} — €${s.price}</option>`).join("");

  const now = dublinNow();
  const max = new Date(now.date); max.setDate(max.getDate() + CONFIG.bookingWindowDays);
  date.min = now.ymd;
  date.max = ymd(max);
  date.value = firstOpenDate();

  svc.addEventListener("change", () => { renderSlots(); renderSummary(); });
  date.addEventListener("change", () => { renderSlots(); renderSummary(); });
  $("#slots").addEventListener("click", (e) => {
    const b = e.target.closest(".slot");
    if (!b || b.disabled) return;
    state.slot = b.dataset.t;
    $("#slots").querySelectorAll(".slot").forEach((s) => s.setAttribute("aria-checked", s === b));
    renderSummary();
  });
  form.addEventListener("submit", onSubmit);
  renderSlots();
}

function firstOpenDate() {
  const now = dublinNow();
  for (let i = 0; i <= CONFIG.bookingWindowDays; i++) {
    const d = new Date(now.date); d.setDate(d.getDate() + i);
    if (availableSlots(ymd(d), 30).some((s) => !s.disabled)) return ymd(d);
  }
  return now.ymd;
}

function availableSlots(dateStr, duration) {
  if (!dateStr || CONFIG.closedDates.includes(dateStr)) return [];
  const [y, m, d] = dateStr.split("-").map(Number);
  const day = new Date(y, m - 1, d).getDay();
  const h = CONFIG.hours[day];
  if (!h) return [];
  const now = dublinNow();
  const isToday = dateStr === now.ymd;
  const out = [];
  for (let t = toMin(h[0]); t + duration <= toMin(h[1]); t += CONFIG.slotMinutes) {
    out.push({ t: fmt(t), disabled: isToday && t < now.mins + CONFIG.minNoticeMinutes });
  }
  return out;
}

function renderSlots() {
  const svcI = $("#f-service").value;
  const dur = svcI === "" ? CONFIG.slotMinutes : CONFIG.services[svcI].mins;
  const dateStr = $("#f-date").value;
  const slots = availableSlots(dateStr, dur);
  const grid = $("#slots");
  state.slot = null;

  if (dateStr && (dateStr < $("#f-date").min || dateStr > $("#f-date").max)) {
    grid.innerHTML = `<div class="slots__empty">Please choose a date within the next ${CONFIG.bookingWindowDays} days.</div>`;
  } else if (!slots.length) {
    grid.innerHTML = `<div class="slots__empty">We're closed that day — try another date.</div>`;
  } else if (slots.every((s) => s.disabled)) {
    grid.innerHTML = `<div class="slots__empty">No more times today — try tomorrow.</div>`;
  } else {
    grid.innerHTML = slots.map((s) =>
      `<button type="button" class="slot" role="radio" aria-checked="false" data-t="${s.t}" ${s.disabled ? "disabled" : ""}>${s.t}</button>`).join("");
  }
  $("#slot-note").textContent = svcI === "" ? "" : `· ${dur} min appointment`;
}

function renderSummary() {
  const box = $("#summary");
  const svcI = $("#f-service").value;
  const dateStr = $("#f-date").value;
  if (svcI === "" || !dateStr || !state.slot) { box.hidden = true; return; }
  const s = CONFIG.services[svcI];
  const [y, m, d] = dateStr.split("-").map(Number);
  const nice = new Date(y, m - 1, d).toLocaleDateString("en-IE", { weekday: "long", day: "numeric", month: "long" });
  box.innerHTML = `<strong>${esc(s.name)}</strong> · €${s.price} · ${s.mins} min<br>${nice} at <strong>${state.slot}</strong>`;
  box.hidden = false;
}

function showMsg(text, kind) {
  const m = $("#form-msg");
  m.textContent = text;
  m.className = `form__msg ${kind || ""}`;
}

async function onSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  if (data._gotcha) return; // bot

  // validate
  let bad = null;
  form.querySelectorAll("[required]").forEach((el) => {
    const ok = el.checkValidity();
    el.classList.toggle("invalid", !ok);
    if (!ok && !bad) bad = el;
  });
  if (bad) { bad.focus(); showMsg("Please fill in the highlighted fields.", "err"); return; }
  if (!state.slot) { showMsg("Please pick a time.", "err"); $("#slots").scrollIntoView({ block: "center" }); return; }

  const s = CONFIG.services[data.service];
  const booking = {
    service: `${s.name} (€${s.price}, ${s.mins} min)`,
    date: data.date, time: state.slot,
    name: data.name.trim(), phone: data.phone.trim(),
    email: (data.email || "").trim(), notes: (data.notes || "").trim(),
  };
  const text =
    `Hi AM Studios, I'd like to book:\n` +
    `• ${booking.service}\n• ${booking.date} at ${booking.time}\n` +
    `• Name: ${booking.name}\n• Mobile: ${booking.phone}` +
    (booking.email ? `\n• Email: ${booking.email}` : "") +
    (booking.notes ? `\n• Notes: ${booking.notes}` : "");

  const btn = $("#submit-btn");

  if (CONFIG.formEndpoint) {
    btn.disabled = true; btn.textContent = "Sending…"; showMsg("");
    try {
      const res = await fetch(CONFIG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...booking, _subject: `New booking: ${booking.name} — ${booking.date} ${booking.time}` }),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset(); $("#f-date").value = firstOpenDate(); renderSlots(); renderSummary();
      showMsg(`Thanks ${booking.name.split(" ")[0]}! Your request is in — we'll text you to confirm.`, "ok");
    } catch {
      showMsg(`Couldn't send right now. Please call ${CONFIG.phone}.`, "err");
    } finally {
      btn.disabled = false; btn.textContent = "Request booking";
    }
    return;
  }

  const href = CONFIG.whatsapp
    ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`
    : `mailto:${CONFIG.email}?subject=${encodeURIComponent("Booking request")}&body=${encodeURIComponent(text)}`;
  const label = CONFIG.whatsapp ? "Send on WhatsApp" : "Send by email";
  const m = $("#form-msg");
  m.className = "form__msg ok";
  m.innerHTML = `Your request is ready. Tap below to send it to the shop.<br>` +
    `<a class="btn btn--red" style="margin-top:.8rem" href="${esc(href)}" target="_blank" rel="noopener">${label}</a>`;
}

/* ==========================================================================
   Nav
   ========================================================================== */
function setupNav() {
  const t = $(".nav__toggle");
  const menu = $("#menu");
  t.addEventListener("click", () => {
    const open = t.getAttribute("aria-expanded") !== "true";
    t.setAttribute("aria-expanded", open);
    menu.classList.toggle("open", open);
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) { t.setAttribute("aria-expanded", "false"); menu.classList.remove("open"); }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  setupNav();
  renderServices();
  renderGallery();
  renderVisit();
  renderStatus();
  setupBooking();
  setInterval(renderStatus, 60_000);
});
