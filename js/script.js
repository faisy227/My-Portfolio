// Add projects here. Sample entries are intentionally hidden from the public portfolio.
import { projects } from "./projects.js";
console.log(projects);

const published = projects.filter((p) => !p.sample);
const categories = [
  "All projects",
  ...new Set(published.map((p) => p.category)),
];
function el(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt) e.textContent = txt;
  return e;
}
function preview(node, p) {
  const fallback = el("div", "fallback");
  fallback.append(
    el("small", "", "Project preview unavailable"),
    el("strong", "", p.name),
    el("small", "", p.tool),
  );
  node.append(fallback);
  if (p.image) {
    const img = el("img");
    img.alt = p.name + " project screenshot";
    img.loading = "lazy";
    img.addEventListener("error", () => img.remove());
    img.src = p.image;
    node.append(img);
  }
}
function render(category) {
  const grid = document.querySelector("#projects");
  grid.replaceChildren();
  const items = published.filter(
    (p) => category === "All projects" || p.category === category,
  );
  document.querySelector("#count").textContent = items.length + " projects";
  for (const p of items) {
    const card = el("article", "project reveal");
    const a = el("a");
    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Open " + p.name + " project (new tab)");
    const v = el("div", "visual");
    preview(v, p);
    const info = el("div", "project-info");
    info.append(
      el("span", "eyebrow", p.category + " / " + p.tool),
      el("h3", "", p.name),
      el("span", "arrow", "↗"),
      el("p", "", p.description),
    );
    if (p.password) info.append(el("p", "", "Demo password: " + p.password));
    a.append(v, info);
    card.append(a);
    grid.append(card);
  }
}
for (const c of categories) {
  const b = el("button", "filter", c);
  b.type = "button";
  b.setAttribute("aria-pressed", String(c === categories[0]));
  b.onclick = () => {
    document
      .querySelectorAll(".filter")
      .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render(c);
  };
  document.querySelector("#filters").append(b);
}
render(categories[0]);
document.querySelectorAll("[data-preview]").forEach((n) => {
  const p = published.find((p) => p.name === n.dataset.preview);
  if (p) preview(n, p);
});
const menu = document.querySelector(".menu"),
  nav = document.querySelector("#navlinks");
function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}
menu.onclick = () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
};
nav
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

// conatct form:

const form = document.querySelector("#contact-form"),
  status = document.querySelector("#form-status");
if (window.emailjs) emailjs.init("mSNfgvWmT8nD8lOXY");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    if (!window.emailjs) throw Error("Email service unavailable");
    await emailjs.send(
      "service_l5jskyz",
      "template_x5plxbw",
      Object.fromEntries(new FormData(form)),
    );
    status.textContent = "Message sent. Thank you for reaching out!";
    form.reset();
  } catch (err) {
    status.textContent =
      "Unable to send. Please email me directly at zionakakpo06@gmail.com.";
  } finally {
    button.disabled = false;
  }
});

// Animate the experience timeline only when motion is welcome.
if (
  !matchMedia("(prefers-reduced-motion: reduce)").matches &&
  "IntersectionObserver" in window
) {
  const entries = document.querySelectorAll(".journey-entry");
  const observer = new IntersectionObserver(
    (items) => {
      items.forEach((item) => {
        if (item.isIntersecting) {
          item.target.classList.remove("waiting");
          observer.unobserve(item.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  entries.forEach((entry) => {
    entry.classList.add("waiting");
    observer.observe(entry);
  });
  const journey = document.querySelector(".journey");
  const updateJourney = () => {
    const r = journey.getBoundingClientRect();
    journey.style.setProperty(
      "--journey-progress",
      Math.max(
        0,
        Math.min(1, (innerHeight * 0.78 - r.top) / Math.max(1, r.height)),
      ),
    );
  };
  addEventListener("scroll", updateJourney, { passive: true });
  addEventListener("resize", updateJourney);
  updateJourney();
}
