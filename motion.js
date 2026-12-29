// All the movement on the page. Everything still works with animations turned off.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pins = [...document.querySelectorAll("[data-pin]")], onPin = {};
{
  const rise = "main h2, .item, .two > *, #board li, tbody tr";
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.12 });
  const watch = () => document.querySelectorAll(rise).forEach((el) => {
    if (el.closest("[data-pin]") || (el.matches("h2") && el.closest(".two"))) return;
    el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 4);
    el.classList.add("rise"); seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  // Each [data-pin] section gets --p, from 0 to 1 as you scroll through it
  const scrolled = () => pins.forEach((el) => {
    const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    el.style.setProperty("--p", p.toFixed(4)); onPin[el.id]?.(p);
  });
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); addEventListener("load", scrolled);

  const hero = document.querySelector(".hero");
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3)); hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // Items fly to the basket
  document.addEventListener("added", ({ detail: img }) => {
    const open = document.getElementById("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
{
  const stops = [["Day 1", "The wrong bus. A gravel lot, one lamp and a dog."], ["Day 3", "The forest. The dog knows the way. I do not."], ["Day 5", "The waterfall that isn't on the map."], ["Day 8", "A stranger with a boat and one rule: no questions."], ["Day 11", "Home, by the same bus. The driver remembers me."]];
  const $ = (id) => document.getElementById(id), path = $("route"), len = path.getTotalLength();
  $("stops").innerHTML = stops.map((_, i) => { const q = path.getPointAtLength((len * i) / 4); return `<circle cx="${q.x}" cy="${q.y}" r="11"/>`; }).join("");
  let at = -1;
  onPin.trip = (v) => {
    const p = still ? 1 : v, q = path.getPointAtLength(len * p), n = Math.min(4, Math.floor(p * 4 + 0.08));
    $("me").setAttribute("cx", q.x); $("me").setAttribute("cy", q.y);
    if (still) $("trip").style.setProperty("--p", 1);
    if (n === at) return; at = n;
    [...$("stops").children].forEach((c, i) => c.classList.toggle("on", i <= n));
    $("day").textContent = stops[n][0]; $("where").textContent = stops[n][1];
    if (!still) for (const id of ["day", "where"]) $(id).animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], 350);
  };
  // Pages turn
  if (!still) for (const id of ["prev", "next"]) $(id).addEventListener("click", () => $("page").animate([{ transform: `rotateY(${id === "next" ? 80 : -80}deg)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 550, easing: "cubic-bezier(.2,.9,.2,1)" }));
}
