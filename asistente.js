const clamp = v => Math.min(1, Math.max(0, v)), tramo = (p, a, b) => clamp((p - a) / (b - a)), suave = t => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
// Seven ideas come out, the generic ones fall, three stay. [text, x, y, tilt, number if it stays]
const C = [['5 apps que uso', -70, -130, -7], ['Un día programando', 72, -84, 5], ['El turno que se pierde a la noche', -14, -34, -3, 1], ['Frase motivadora', 74, 24, 5], ['No le pongas IA a todo', -58, 74, 4, 2], ['La IA es el futuro', 74, 122, -4], ['El día que se equivocó', -34, 176, 3, 3]];
$('#chips').innerHTML = C.map(([t, , , , k]) => `<div class="chip capa"><span>${t}${k ? `<i>${k}</i>` : '<s></s>'}</span></div>`).join('');
const demo = $('#demo'), mundo = $('#mundo'), esc = $('#esc'), tapa = $('#tapa'), ficha = $('#ficha'), videos = $$('.video'), tit = [...$('#tit').children], pasos = [...$('#pasos').children];
const lFicha = [...ficha.querySelectorAll('.linea')], lVideo = $$('.video .linea');
const chips = $$('.chip').map((el, i) => ({ el, marca: el.querySelector('i, s'), d: C[i], i }));
const ABANICO = [[46, -122, 9, 1.04], [-46, -122, -9, 1.04], [0, -110, 0, 1.12]];  // Video 3, Video 2, Video 1 in front
let titulo = -1;

// One continuous animation from p = 0 to p = 1. Only transform and opacity change, so the browser never lays the page out again
const escribe = (ls, p, de, paso) => ls.forEach((l, i) => { const k = tramo(p, de + i * paso, de + .025 + i * paso); l.style.opacity = k; l.style.transform = `translateX(${(1 - k) * -14}px)`; });
const hoja = (el, k, [x, y, r, e], alFrente) => { el.style.transform = `translate3d(${x * k}px,${y * k}px,0) rotate(${r * k}deg) scale(${mix(.62, e, k)})`; const z = alFrente ? '7' : '2'; if (el.style.zIndex !== z) el.style.zIndex = z; };
function pinta(p) {
  const abre = suave(tramo(p, .02, .1)), cierra = suave(tramo(p, .91, .98));
  const abajo = 290 * suave(tramo(p, .22, .3)) * (1 - suave(tramo(p, .6, .68)));
  esc.style.transform = `translate3d(0,${abajo}px,0)`;
  tapa.style.transform = `perspective(1000px) rotateX(${-78 * abre * (1 - cierra)}deg)`;
  hoja(ficha, suave(tramo(p, .05, .14)) * (1 - suave(tramo(p, .21, .27))), [0, -110, -2, 1.12], p > .08 && p < .25);
  ficha.style.opacity = 1 - tramo(p, .6, .64); escribe(lFicha, p, .12, .018);
  const sube = suave(tramo(p, .66, .75)) * (1 - suave(tramo(p, .86, .93)));
  videos.forEach((v, i) => { v.style.opacity = tramo(p, .6, .64); hoja(v, sube, ABANICO[i], i === 2 && p > .69 && p < .9); });
  escribe(lVideo, p, .75, .025);
  chips.forEach(({ el, marca, d: [, x, y, r, k], i }) => {
    const sale = suave(tramo(p, .25 + i * .007, .32 + i * .007)); let px = x * sale, py = mix(330, y, sale), pr = r * sale, op = Math.min(1, sale * 2);
    if (k) { const junta = suave(tramo(p, .46, .54)), entra = suave(tramo(p, .57, .64)); px = mix(px, 0, junta); py = mix(mix(py, -80 + (k - 1) * 84, junta), 250, entra); pr *= 1 - junta; op *= 1 - entra; marca.style.transform = `scale(${junta})`; }
    else { marca.style.transform = `scaleX(${tramo(p, .35 + i * .006, .37 + i * .006)})`; const cae = tramo(p, .41 + i * .008, .49 + i * .008); py += cae * cae * 900; pr += cae * 50; if (cae === 1) op = 0; }
    el.style.opacity = op; el.style.transform = `translate3d(${px}px,${py}px,0) rotate(${pr}deg)`;
  });
  const t = p < .05 ? 0 : p < .24 ? 1 : p < .43 ? 2 : p < .6 ? 3 : p < .9 ? 4 : 5;
  if (t !== titulo) { titulo = t; tit.forEach((e, i) => { e.className = i === t ? 'on' : i < t ? 'ya' : ''; e.setAttribute('aria-hidden', i !== t); }); pasos.forEach((e, i) => { e.className = i === t ? 'on' : ''; }); }
}
// Tap right goes forward, tap left goes back, in a loop
const PARADAS = [0, .205, .4, .56, .84, 1];
let P = 0, anim = 0, n = 0, tocado = false;
function pone(p) { P = clamp(p); pinta(P); }
function va(a, ms) { cancelAnimationFrame(anim); const de = P, t0 = performance.now(); const f = t => { const k = clamp((t - t0) / ms); pone(mix(de, a, k)); if (k < 1) anim = requestAnimationFrame(f); }; anim = requestAnimationFrame(f); }
// The closed folder looks the same at 0 and at 1, so the loop jumps between them unseen
function mueveA(d) {
  tocado = true;
  if (d > 0 && n === 5) { n = 0; pone(0); } else if (d < 0 && n === 0) { n = 5; pone(1); }
  n += d; va(PARADAS[n], Math.max(700, Math.abs(PARADAS[n] - P) * 7200));
}
$$('.flecha').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); mueveA(b.classList.contains('atr') ? -1 : 1); }));
demo.addEventListener('click', e => { const r = demo.getBoundingClientRect(); mueveA(tocado && e.clientX < r.left + r.width / 2 ? -1 : 1); });
demo.tabIndex = 0; demo.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || (e.key === 'Enter' && e.target === demo)) mueveA(1); if (e.key === 'ArrowLeft') mueveA(-1); });
// The whole scene scales so that it always fits the screen together with its hint. On phones the empty floor under the folder is cut (680 to 590)
let ancho = 0;
function ajusta() { if (innerWidth === ancho) return; ancho = innerWidth; const alto = ancho <= 700 ? 590 : 680, e = Math.max(.42, Math.min(1, demo.clientWidth / 350, (innerHeight - 24) / alto)); demo.style.height = alto * e + 'px'; demo.style.setProperty('--e', e); mundo.style.transform = `scale(${e})`; }
ajusta(); addEventListener('resize', ajusta);
pone(0);
