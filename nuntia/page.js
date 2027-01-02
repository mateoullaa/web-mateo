// The public page: nothing here talks to a server. The videos are files, and "Probalo" is invented ideas.
const $ = s => document.querySelector(s), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };

// light and dark
const SUN = '<circle cx="12" cy="12" r="4.3"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.600 17.600 19 19M5 19l1.4-1.4M17.600 6.400 19 5"/>', MOON = '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>';
const root = document.documentElement, paint = () => { $("#theme").innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${root.dataset.theme === "dark" ? SUN : MOON}</svg>`; };
$("#theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("nuntia-theme", root.dataset.theme); } catch { } paint(); };
paint();

// the red button: two videos cut to match second by second
const raw = $("#raw"), fin = $("#fin"), ln = $("#ln"), frame = $("#cmp");
let pos = 50, drag = false, held = calm;
const cut = p => { pos = Math.max(0, Math.min(100, p)); fin.style.clipPath = `inset(0 0 0 ${pos}%)`; ln.style.left = pos + "%"; ln.setAttribute("aria-valuenow", Math.round(pos)); };
const at = e => { const r = frame.getBoundingClientRect(); cut((e.clientX - r.left) / r.width * 100); };
frame.onpointerdown = e => { drag = true; frame.setPointerCapture(e.pointerId); at(e); };
frame.onpointermove = e => drag && at(e);
frame.onpointerup = frame.onpointercancel = () => { drag = false; };
ln.onkeydown = e => { const d = { ArrowLeft: -4, ArrowRight: 4 }[e.key]; if (d) { cut(pos + d); e.preventDefault(); } };
const label = () => { $("#play").textContent = fin.paused ? "Reproducir" : "Pausar"; $("#sound").textContent = fin.muted ? "Con sonido" : "Sin sonido"; };
fin.onplay = () => { raw.play().catch(() => { }); label(); };
fin.onpause = () => { raw.pause(); label(); };
fin.onvolumechange = label;
$("#play").onclick = () => { held = !fin.paused; held ? fin.pause() : fin.play(); };
$("#sound").onclick = () => { fin.muted = !fin.muted; if (fin.paused) { held = false; fin.play(); } };
setInterval(() => { if (!fin.paused && !raw.seeking && Math.abs(raw.currentTime - fin.currentTime) > .07) raw.currentTime = fin.currentTime + .02; }, 300);
label();

// only what's on screen plays
const seen = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => { if (!isIntersecting) v.pause(); else if (v === fin ? !held : !calm) v.play().catch(() => { }); }), { rootMargin: "60px" });
document.querySelectorAll("#fin,.wall6 video").forEach(v => seen.observe(v));

// three touches
const IDEAS = [["Un error que te hace perder clientes", "Te escriben, les pasás el precio y no contestan más. El problema no es el precio. Es que nunca les preguntaste qué necesitaban."], ["Lo que nadie te dice antes de abrir un local", "Todos te hablan del alquiler. Nadie te avisa que el primer mes vas a estar solo, mirando la puerta. Por eso conviene tener a quién venderle antes de abrir."], ["Cómo cobrar sin perseguir a nadie", "Si cada mes tenés que pedir que te paguen, el trato arrancó mal. La fecha de pago se acuerda antes de empezar, no después de entregar."]], WEEK = [["Lun", ""], ["Mar", "Carrusel"], ["Mié", "Short"], ["Jue", "Infografía"], ["Vie", "Short"], ["Sáb", "Carrusel"], ["Dom", "Video largo"]], TITLES = ["¿De qué querés hablar?", "Este es tu guion. Ahora grabalo.", "Tu semana está lista"];
const button = (cls, text, go) => { const b = el("button", cls, ...(cls === "big1" ? [el("span", "", text)] : [text])); b.type = "button"; b.onclick = go; return b; };
function step(n, idea = 0) {
  const bar = el("div", "pgs", ...[0, 1, 2].map(i => el("i", i <= n ? "y" : ""))), title = el("h3", "", TITLES[n]);
  bar.setAttribute("role", "img"); bar.setAttribute("aria-label", `${n + 1} de 3`); title.tabIndex = -1;
  const offer = el("a", "b", "Quiero la mía"); offer.href = $(".beta .big1").href;
  const body = [() => [el("div", "ops", ...IDEAS.map(([t], i) => button("", t, () => step(1, i))))], () => [el("div", "rec1", button("big1", "Grabar", () => step(2, idea)), el("p", "", `“${IDEAS[idea][1]}”`))],
    () => [el("div", "wd", ...WEEK.map(([d, t]) => el("div", "dy", el("b", "", d), el("div", "", el("p", "", t || IDEAS[idea][0]), el("small", "ok", "Listo"))))), el("div", "acts", offer, button("b s", "Otra vez", () => step(0)))]][n]();
  const first = !$("#try").childElementCount;
  $("#try").replaceChildren(bar, title, ...body);
  if (!first) title.focus({ preventScroll: true });
}
step(0);
