// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});
// Close the menu after choosing a link, or when going back to desktop width
const closeMenu = () => {
  links.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
};
links.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
window.matchMedia("(min-width: 1025px)").addEventListener("change", (e) => { if (e.matches) closeMenu(); });

// Sale countdown — starts at 3 days 12 hours 45 minutes from page load
const saleEnd = Date.now() + ((3 * 24 + 12) * 60 + 45) * 60 * 1000;
const units = {
  days: document.querySelector('[data-unit="days"]'),
  hours: document.querySelector('[data-unit="hours"]'),
  minutes: document.querySelector('[data-unit="minutes"]'),
};
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  const mins = Math.max(0, Math.ceil((saleEnd - Date.now()) / 60000));
  units.days.textContent = pad(Math.floor(mins / 1440));
  units.hours.textContent = pad(Math.floor((mins % 1440) / 60));
  units.minutes.textContent = pad(mins % 60);
}
tick();
setInterval(tick, 1000);

// Best-seller tabs
const tabCategories = {
  "Match Football": ["Football"],
  "Pro Gym Gloves": ["Fitness"],
  "Court Shoes": ["Footwear"],
  "Yoga Mat Pro": ["Fitness"],
  "Sports Bottle": ["Fitness", "Cricket", "Football"],
};
const tabs = document.querySelectorAll(".tab");
const bestCards = document.querySelectorAll(".best-card");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.toggle("is-active", t === tab);
      t.setAttribute("aria-selected", String(t === tab));
    });
    const filter = tab.textContent.trim();
    bestCards.forEach((card) => {
      const name = card.querySelector("h3").textContent.trim();
      const show = filter === "All" || (tabCategories[name] || []).includes(filter);
      card.classList.toggle("is-hidden", !show);
    });
  });
});

// Kit card selection
const kitCards = document.querySelectorAll(".kit-card");
kitCards.forEach((card) =>
  card.addEventListener("click", () =>
    kitCards.forEach((c) => c.classList.toggle("is-active", c === card))
  )
);

// Newsletter form
const form = document.querySelector(".subscribe");
const input = form.querySelector("input");
const msg = form.querySelector(".form-msg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  input.classList.toggle("is-invalid", !ok);
  msg.textContent = ok
    ? "You're in! Check your inbox for your 10% code."
    : "Please enter a valid email address.";
  if (ok) input.value = "";
});
