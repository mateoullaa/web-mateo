// The public page: nothing here talks to a server. The videos are files.
const $ = s => document.querySelector(s), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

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
const ICON = {"play": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 4.5v15l12.5-7.5z\" fill=\"currentColor\" stroke=\"none\"/></svg>", "pause": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 5v14M16 5v14\" stroke-width=\"3.4\"/></svg>", "mute": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z\" fill=\"currentColor\"/><path d=\"m16 9.5 5 5m0-5-5 5\"/></svg>", "sound": "<svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z\" fill=\"currentColor\"/><path d=\"M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11\"/></svg>"}, vol = $("#vol"), WORDS = { es: ["Reproducir", "Pausar", "Activar sonido", "Silenciar", "Volumen"], en: ["Play", "Pause", "Turn sound on", "Mute", "Volume"] };
const set = (b, name, text) => { b.innerHTML = ICON[name]; b.title = text; b.setAttribute("aria-label", text); };
const label = () => {
  const w = WORDS[root.lang === "en" ? "en" : "es"];
  set($("#play"), fin.paused ? "play" : "pause", w[fin.paused ? 0 : 1]); set($("#sound"), fin.muted ? "mute" : "sound", w[fin.muted ? 2 : 3]);
  vol.value = fin.muted ? 0 : Math.round(fin.volume * 100); vol.style.setProperty("--p", vol.value + "%"); vol.setAttribute("aria-label", w[4]);
};
fin.volume = .5; vol.hidden = fin.volume !== .5; fin.volume = 1;                     // some phones only let their own buttons change it
vol.oninput = () => { const n = Number(vol.value); if (n) fin.volume = n / 100; fin.muted = !n; };
fin.onplay = () => { raw.play().catch(() => { }); label(); };
fin.onpause = () => { raw.pause(); label(); };
fin.onvolumechange = label;
$("#play").onclick = () => { held = !fin.paused; held ? fin.pause() : fin.play(); };
$("#sound").onclick = () => { fin.muted = !fin.muted; if (fin.paused) { held = false; fin.play(); } };
setInterval(() => { if (!fin.paused && !raw.seeking && Math.abs(raw.currentTime - fin.currentTime) > .07) raw.currentTime = fin.currentTime + .02; }, 300);

// Spanish is what the page is written in; English is here. A video's title carries its own.
const EN = { nav: "Your month of content", h1: "You talk.<br>It does the rest.", say: "Drag the red button. On the left, what I recorded. On the right, how it turns out.", want: "I want my month of content", see: "See the videos",
  a1: "What I record", a2: "With mistakes and silences.", b1: "What I post", b2: "No mistakes, with subtitles and animations.", how: "Step by step",
  s1: "Ideas", s1t: "The AI suggests topics. You choose.", s2: "Script", s2t: "It writes it the way you talk.", s3: "Recording", s3t: "You talk to the camera with the script in sight.", s4: "Editing", s4t: "It cuts the mistakes, adds subtitles and animates.", s5: "Posting", s5t: "It gets scheduled on your networks, on the days you choose.",
  wall: "These came out of Nuntia", beta: "It's still a beta", betat: "For now I use it myself, for my videos and my clients' videos. If you want your month of content, I make it with Nuntia and you see it finished before you pay. My videos and the offer page are in Spanish.", mine: "I want mine", by: "Nuntia, made by",
  title: "Nuntia: you talk, it does the rest", theme: "Switch between light and dark", cmp: "Compare before and after" };
const ES = { title: document.title, theme: $("#theme").title, cmp: ln.getAttribute("aria-label") };
document.querySelectorAll("[data-t]").forEach(e => { ES[e.dataset.t] = e.innerHTML; });
function speak(lang) {
  const T = lang === "en" ? EN : ES, b = $("#lang"), other = lang === "en" ? "Pasar a español" : "Switch to English";
  root.lang = lang; document.title = T.title; $("#theme").title = T.theme; $("#theme").setAttribute("aria-label", T.theme); ln.setAttribute("aria-label", T.cmp);
  document.querySelectorAll("[data-t]").forEach(e => { e.innerHTML = T[e.dataset.t]; });
  document.querySelectorAll("[data-en]").forEach(e => { e.dataset.es ??= e.textContent; e.textContent = e.dataset[lang]; });
  b.textContent = lang === "en" ? "ES" : "EN"; b.lang = lang === "en" ? "es" : "en"; b.title = other; b.setAttribute("aria-label", other); label();
}
$("#lang").onclick = () => { const l = root.lang === "en" ? "es" : "en"; speak(l); try { localStorage.setItem("nuntia-lang", l); } catch { } };
speak(root.lang);

// only what's on screen plays
const seen = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => { if (!isIntersecting) v.pause(); else if (v === fin ? !held : !calm) v.play().catch(() => { }); }), { rootMargin: "60px" });
document.querySelectorAll("#fin,.wall6 video").forEach(v => seen.observe(v));
