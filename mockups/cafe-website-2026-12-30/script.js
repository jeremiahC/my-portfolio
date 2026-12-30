// Quoll Street Café mockup (demo, fictional). Nothing here is sent or stored.
const $ = (id) => document.getElementById(id);
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// Opening hours by weekday, in minutes after midnight. null is closed.
const HOURS = [[480, 900], null, [420, 900], [420, 900], [420, 900], [420, 900], [480, 900]];
const LAST_BOOKING = 13 * 60 + 30;

const clock = (m) => {
  const h = Math.floor(m / 60), min = m % 60;
  return `${h % 12 || 12}${min ? ":" + String(min).padStart(2, "0") : ""} ${h < 12 ? "am" : "pm"}`;
};

// The time at the café, whatever the visitor's own time zone.
function cafeNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-AU", { timeZone: "Australia/Melbourne", hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" })
      .formatToParts(new Date()).map((p) => [p.type, Number(p.value)])
  );
  return { date: new Date(Date.UTC(parts.year, parts.month - 1, parts.day)), minutes: parts.hour * 60 + parts.minute };
}
const addDays = (date, n) => new Date(date.getTime() + n * 86400000);

// Open or closed
function statusParts({ date, minutes }) {
  const day = date.getUTCDay(), today = HOURS[day];
  if (today && minutes >= today[0] && minutes < today[1]) return ["Open", ` until ${clock(today[1])}`];
  if (today && minutes < today[0]) return ["", `Opens at ${clock(today[0])} today`];
  let n = 1;
  while (!HOURS[(day + n) % 7]) n++;
  const next = (day + n) % 7, when = n === 1 ? "tomorrow" : DAYS[next];
  return ["", today ? `Closed now, opens ${when} at ${clock(HOURS[next][0])}` : `Closed today, opens ${when} at ${clock(HOURS[next][0])}`];
}
function showStatus() {
  const now = cafeNow(), [open, rest] = statusParts(now);
  const b = document.createElement("b");
  b.textContent = open;
  $("status").replaceChildren(b, rest);
  $("status").hidden = false;
  document.querySelectorAll("[data-day]").forEach((row) => {
    const isToday = Number(row.dataset.day) === now.date.getUTCDay();
    row.classList.toggle("today", isToday);
    row.querySelector("th").textContent = DAYS[row.dataset.day] + (isToday ? " (Today)" : "");
  });
}
showStatus();
setInterval(showStatus, 60000);

// Menu filters: a dish has to match every filter that is on
const chips = [...document.querySelectorAll(".chip")];
function filterMenu() {
  const on = chips.filter((c) => c.getAttribute("aria-pressed") === "true").map((c) => c.dataset.tag);
  let shown = 0, total = 0;
  document.querySelectorAll(".cat").forEach((cat) => {
    let here = 0;
    cat.querySelectorAll("li").forEach((li) => {
      const tags = li.dataset.tags.split(" ");
      li.hidden = !on.every((t) => tags.includes(t));
      total++;
      if (!li.hidden) here++;
    });
    cat.querySelector(".none").hidden = here > 0;
    shown += here;
  });
  $("count").textContent = on.length ? `Showing ${shown} of ${total}` : "";
}
chips.forEach((c) => c.addEventListener("click", () => {
  c.setAttribute("aria-pressed", String(c.getAttribute("aria-pressed") !== "true"));
  filterMenu();
}));
$("filters").hidden = false;

// Booking
const form = $("form");
const timesFor = (date) => {
  const now = cafeNow(), times = [];
  const isToday = date.getTime() === now.date.getTime();
  for (let t = HOURS[date.getUTCDay()][0]; t <= LAST_BOOKING; t += 30) if (!isToday || t > now.minutes) times.push(t);
  return times;
};
for (let n = 0; n <= 30; n++) {
  const d = addDays(cafeNow().date, n);
  if (!HOURS[d.getUTCDay()] || !timesFor(d).length) continue;
  const label = `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
  form.date.add(new Option(n === 0 ? `Today, ${label}` : label, d.toISOString().slice(0, 10)));
}
form.date.addEventListener("input", () => {
  const keep = form.time.value;
  form.time.length = 0;
  form.time.add(new Option(form.date.value ? "Choose a time" : "Choose a day first", ""));
  if (form.date.value) timesFor(new Date(form.date.value)).forEach((t) => form.time.add(new Option(clock(t), t)));
  form.time.value = [...form.time.options].some((o) => o.value === keep) ? keep : "";
});
const CHECKS = {
  date: (v) => (v ? "" : "Choose a day."),
  people: (v) => (v === "more" ? "For more than 8 people, call us on (03) 5550 0142 and we’ll push tables together." : ""),
  time: (v) => (v ? "" : form.date.value ? "Choose a time." : "Choose a day first, then a time."),
  name: (v) => (v.trim() ? "" : "Tell us your name, so we can find your table."),
};
function check(field) {
  const message = CHECKS[field](form.elements[field].value), err = $(`${field}-err`);
  err.textContent = message;
  err.hidden = !message;
  form.elements[field].setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}
// "input" clears an error while typing. On "change" the button would move mid-click.
Object.keys(CHECKS).forEach((f) => form.elements[f].addEventListener("input", () => {
  if (f === "people" || form.elements[f].getAttribute("aria-invalid") === "true") check(f);
  if (f === "date" && form.time.getAttribute("aria-invalid") === "true") check("time");
}));
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const bad = Object.keys(CHECKS).filter((f) => !check(f));
  if (bad.length) return form.elements[bad[0]].focus();
  const day = form.date.selectedOptions[0].text.replace("Today, ", "");
  $("done-text").textContent = `Table for ${form.people.value}, ${day} at ${clock(Number(form.time.value))}. See you then, ${form.elements.name.value.trim()}.`;
  form.hidden = true;
  $("done").hidden = false;
  $("done").focus();
});
$("again").addEventListener("click", () => {
  $("done").hidden = true;
  form.hidden = false;
  form.date.focus();
});
form.hidden = false;

// The header is see-through over the hero, solid after that
const overHero = () => $("head").classList.toggle("over", scrollY < 60);
overHero();
addEventListener("scroll", overHero, { passive: true });

// Sections rise once
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("motion");
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".rise").forEach((el) => seen.observe(el));
}
