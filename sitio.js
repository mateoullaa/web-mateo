// Shared by every page: menu, footer, email form and video players
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const aqui = location.pathname.replace(/\.html$/, '').split('/').pop() || 'index';
const MENU = [['recursos', 'Recursos'], ['sistemas', 'Sistemas'], ['videos', 'Contenido para tu app']];
const enlaces = MENU.map(([h, t]) => `<a class="m" href="${h}"${h === aqui ? ' aria-current="page"' : ''}>${t}</a>`).join('') + '<a class="m" href="./#contacto">Contacto</a>';
$('.nav').innerHTML = `<div class="w"><a class="yo" href="./">Mateo Ulla</a>${enlaces}${aqui === 'asistente' ? '' : '<a class="b" href="asistente">Asistente gratis</a>'}<details><summary aria-label="Menú"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg></summary><div>${enlaces}</div></details></div>`;
$$('.nav details a').forEach(a => a.onclick = () => $('.nav details').open = false);
const pie = $('footer'), nota = pie.innerHTML;
pie.innerHTML = `<div class="w"><nav><a href="https://www.instagram.com/mateoullaaa" target="_blank" rel="noopener">Instagram</a><a href="https://www.tiktok.com/@mateoullaaa" target="_blank" rel="noopener">TikTok</a><a href="https://www.youtube.com/@mateoullaa" target="_blank" rel="noopener">YouTube</a><a href="mailto:contacto@mateoulla.me">contacto@mateoulla.me</a></nav>${nota}<p>© Mateo Ulla, 2026</p></div>`;

// Kit form "Plantilla" (10364458). Kit may answer "quarantined" with a check page the person has to pass,
// so the answer is read and, if so, the person goes there instead of /lista
$$('[data-mail]').forEach(el => {
  el.className = 'mail'; el.innerHTML = '<form><input type="email" required placeholder="Tu email" aria-label="Tu email" autocomplete="email"><button class="b">Lo quiero</button></form><p class="s">100% gratis</p>';
  el.firstChild.onsubmit = async e => { e.preventDefault();
    const mail = $('input', el).value, d = new FormData(); d.append('email_address', mail); $('button', el).disabled = true;
    let r = {}; try { r = await (await fetch('https://app.kit.com/forms/10364458/subscriptions', { method: 'POST', body: d, headers: { Accept: 'application/json' } })).json(); } catch {}
    try { sessionStorage.setItem('mail', mail); } catch {}
    location.href = r.status === 'quarantined' && r.url ? r.url : 'lista'; };
});

// Players. One video sounds at a time
const VA = 'M4 2l18 10L4 22z', PARA = 'M5 3h5v18H5zM14 3h5v18h-5z', icono = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const reps = $$('.rep'), mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
reps.forEach(r => {
  const total = +r.dataset.d, que = r.dataset.t;
  r.innerHTML = `<div class="vid"><video src="${r.dataset.v}.mp4" poster="${r.dataset.v}.jpg" preload="none" playsinline></video><button class="play" type="button" aria-label="Reproducir o pausar: ${que}"><span>${icono(VA)}</span></button><button class="amp" type="button" aria-label="Pantalla completa">${icono('M3 3h7v3H6v4H3zM14 3h7v7h-3V6h-4zM3 14h3v4h4v3H3zM18 14h3v7h-7v-3h4z')}</button></div><div class="ctl"><input type="range" min="0" max="${total}" step="0.1" value="0" aria-label="Avance del video"><small></small><div><button type="button" data-s="-10" aria-label="Atrás 10 segundos">-10 s</button><button type="button" class="pp" aria-label="Reproducir o pausar">${icono(VA)}</button><button type="button" data-s="10" aria-label="Adelante 10 segundos">+10 s</button></div></div>`;
  const v = $('video', r), barra = $('input', r), hora = $('small', r);
  const pinta = () => { const t = Math.min(v.currentTime, total); barra.value = t; barra.style.setProperty('--p', t / total * 100 + '%'); hora.textContent = mmss(t) + ' / ' + mmss(total); };
  const estado = () => { r.classList.toggle('sonando', !v.paused); $('.pp path', r).setAttribute('d', v.paused ? VA : PARA); };
  const toca = () => { if (v.paused) { reps.forEach(o => o !== r && $('video', o).pause()); v.play(); } else v.pause(); };
  $('.play', r).onclick = $('.pp', r).onclick = toca;
  barra.oninput = () => { v.currentTime = +barra.value; pinta(); };
  $$('[data-s]', r).forEach(b => b.onclick = () => { v.currentTime = Math.max(0, Math.min(total - .1, v.currentTime + +b.dataset.s)); pinta(); });
  $('.amp', r).onclick = () => v.requestFullscreen ? v.requestFullscreen() : v.webkitEnterFullscreen && v.webkitEnterFullscreen();  // iPhone only has the second one
  v.ontimeupdate = v.onseeked = pinta; v.onplay = v.onpause = v.onended = estado; pinta();
});

// Visit counter (goatcounter.com, no cookies). Empty: nothing loads. Put the site's code here to turn it on
const CONTADOR = '';
if (CONTADOR && !/^(localhost|127\.)/.test(location.hostname)) {
  const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = '//' + CONTADOR + '.goatcounter.com/count'; document.body.append(s);
  $$('a[href*="ig.me/m/"]').forEach(a => a.addEventListener('click', () => window.goatcounter && window.goatcounter.count({ path: 'quiero-mi-mes', title: 'Quiero mi mes', event: true })));
}
