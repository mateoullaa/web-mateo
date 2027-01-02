// Shared by every page: menu, footer, email form and video players
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const aqui = location.pathname.replace(/\.html$/, '').split('/').pop() || 'index';
const MENU = [['recursos', 'Recursos'], ['sistemas', 'Sistemas'], ['asistente', 'Asistente gratis']];
const enlaces = MENU.map(([h, t]) => `<a class="m" href="${h}"${h === aqui ? ' aria-current="page"' : ''}>${t}</a>`).join('') + '<a class="m" href="./#contacto">Contacto</a>';
const oferta = aqui === 'videos' ? '' : '<a class="b" href="videos">Tu mes de contenido</a>';  // what he sells is the button that stands out
$('.nav').innerHTML = `<div class="w"><a class="yo" href="./"><i></i>Mateo Ulla</a>${enlaces}${oferta}<details><summary aria-label="Menú"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16"/><path d="M4 16h16"/></svg></summary><div>${enlaces}${oferta}</div></details></div>`;
// Phone menu: full screen, so what's behind can't be reached until it closes (button, link, Escape or a wider screen)
const menu = $('.nav details'), fondo = () => ['main', 'footer'].forEach(s => $(s).inert = menu.open), cierra = () => { menu.open = false; fondo(); };
menu.ontoggle = fondo; $$('a', menu).forEach(a => a.onclick = cierra);
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { cierra(); $('summary', menu).focus(); } });
matchMedia('(min-width: 861px)').onchange = e => { if (e.matches) cierra(); };
const pie = $('footer'), nota = pie.innerHTML;
const RED = [['instagram', 'Instagram', 'https://www.instagram.com/mateoullaaa'], ['tiktok', 'TikTok', 'https://www.tiktok.com/@mateoullaaa'], ['youtube', 'YouTube', 'https://www.youtube.com/@mateoullaa'], ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/mateoulla/'], ['mail', 'contacto@mateoulla.me', 'mailto:contacto@mateoulla.me']];
pie.innerHTML = `<div class="w"><img src="icono.svg" alt="" width="30" height="30"><p>© Mateo Ulla, ${new Date().getFullYear()}</p><nav>${RED.map(([r, t, u]) => `<a href="${u}"${r === 'mail' ? '' : ' target="_blank" rel="noopener"'} data-red="${r}" aria-label="${t}" title="${t}"></a>`).join('')}</nav>${nota}</div>`;

// Network logos, in their own colors
const NOTA = 'M12.5 0h4c.1 1.6.6 3.1 1.8 4.2 1.1 1.1 2.7 1.6 4.2 1.8v4c-1.4 0-2.9-.3-4.2-1-.6-.3-1.1-.6-1.6-.9v8.7c-.1 1.4-.5 2.8-1.4 3.9-1.3 1.9-3.6 3.2-5.9 3.2-1.4.1-2.9-.3-4.1-1-2-1.2-3.4-3.4-3.6-5.7v-1.5c.2-1.9 1.1-3.7 2.6-5C6 9.3 8.3 8.6 10.5 9v4.4c-1-.3-2.2-.2-3 .4-.6.4-1.1 1-1.4 1.7-.2.5-.1 1.1-.1 1.6.2 1.6 1.8 3 3.5 2.9 1.1 0 2.2-.7 2.8-1.6.2-.3.4-.7.4-1.1.1-1.8.1-3.6.1-5.4z';
const LOGOS = {
  instagram: '<defs><radialGradient id="ig" cx=".3" cy="1.05" r="1.1"><stop offset="0" stop-color="#FFD776"/><stop offset=".3" stop-color="#F9703E"/><stop offset=".6" stop-color="#D62E7A"/><stop offset="1" stop-color="#6A45D6"/></radialGradient></defs><rect width="24" height="24" rx="6" fill="url(#ig)"/><g fill="none" stroke="#fff" stroke-width="1.8"><rect x="4.5" y="4.5" width="15" height="15" rx="4.5"/><circle cx="12" cy="12" r="3.6"/></g><circle cx="16.4" cy="7.6" r="1.1" fill="#fff"/>',
  tiktok: `<rect x=".3" y=".3" width="23.4" height="23.4" rx="6" fill="#000" stroke="#333337" stroke-width=".6"/><g transform="translate(4.7 4.6) scale(.62)"><path fill="#25F4EE" transform="translate(-1.3 -.9)" d="${NOTA}"/><path fill="#FE2C55" transform="translate(1.3 .9)" d="${NOTA}"/><path fill="#fff" d="${NOTA}"/></g>`,
  youtube: '<rect y="3.5" width="24" height="17" rx="5" fill="#F03"/><path fill="#fff" d="M9.6 8.2v7.6l6.5-3.8z"/>',
  linkedin: '<rect width="24" height="24" rx="6" fill="#0A66C2"/><g fill="#fff"><circle cx="7.1" cy="6.9" r="1.7"/><path d="M5.6 9.9h3v8.6h-3zM10.4 9.9h2.9v1.2c.5-.8 1.5-1.4 2.7-1.4 2.4 0 3.1 1.5 3.1 3.8v5h-3v-4.6c0-1.1-.3-1.8-1.3-1.8s-1.4.8-1.4 1.8v4.6h-3z"/></g>',
  mail: '<rect width="24" height="24" rx="6" fill="#F5F5F7"/><g fill="none" stroke="#0B0B0C" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><rect x="4.5" y="6.5" width="15" height="11" rx="2"/><path d="M5 7.5l7 5.5 7-5.5"/></g>' };
$$('[data-red]').forEach((a, n) => a.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" aria-hidden="true">${LOGOS[a.dataset.red].replaceAll('ig"', `ig${n}"`).replace('#ig)', `#ig${n})`)}</svg>`));

// Kit form "Plantilla" (10364458). Kit may answer "quarantined" with a check page the person has to pass,
// so the answer is read and, if so, the person goes there instead of /lista. Only Kit's own addresses are followed
const KIT = ['https://app.kit.com', 'https://app.convertkit.com'];
const deKit = u => { try { return KIT.includes(new URL(u).origin); } catch { return false; } };
$$('[data-mail]').forEach(el => {
  el.className = 'mail'; el.innerHTML = '<form><input type="email" required placeholder="Tu email" aria-label="Tu email" autocomplete="email"><button class="b">Lo quiero</button></form><p class="s" role="alert" hidden>No pude anotarte. Probá de nuevo en un rato o escribime a <a href="mailto:contacto@mateoulla.me">contacto@mateoulla.me</a>.</p><p class="s">100% gratis. Los domingos también te llega mi newsletter.</p>';
  el.firstChild.onsubmit = async e => { e.preventDefault();
    const boton = $('button', el), error = $('[role=alert]', el), d = new FormData(); d.append('email_address', $('input', el).value);
    boton.disabled = true; error.hidden = true;
    let r; try { r = await (await fetch('https://app.kit.com/forms/10364458/subscriptions', { method: 'POST', body: d, headers: { Accept: 'application/json' } })).json(); } catch {}
    if (r?.status === 'success') location.href = 'lista';
    else if (r?.status === 'quarantined' && deKit(r.url)) location.href = r.url;
    else { error.hidden = false; boton.disabled = false; } };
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

// Home: drag the line between the two profiles. It moves once by itself, so people see it can be dragged
const pf = $('.v2 .pf');
if (pf) {
  const r = $(':scope > input', pf), pon = v => pf.style.setProperty('--x', v + '%'); let toco = false;
  r.oninput = () => { toco = true; pon(r.value); };
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t0 = performance.now();
    (function f(t) { if (toco) return; const q = Math.max(0, (t - t0) / 2600), v = q < 1 ? 50 + 42 * Math.sin(q * 2 * Math.PI) : 50; pon(v); r.value = v; if (q < 1) requestAnimationFrame(f); })(t0);
  }, { threshold: .5 }).observe(pf);
}

// Visit counter (goatcounter.com, no cookies). Empty: nothing loads. Put the site's code here to turn it on,
// and add gc.zgo.at (script-src) and the goatcounter.com address (connect-src, img-src) to the CSP of every page
const CONTADOR = '';
if (CONTADOR && !/^(localhost|127\.)/.test(location.hostname)) {
  const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = '//' + CONTADOR + '.goatcounter.com/count'; document.body.append(s);
  $$('a[href*="ig.me/m/"]').forEach(a => a.addEventListener('click', () => window.goatcounter && window.goatcounter.count({ path: 'quiero-mi-mes', title: 'Quiero mi mes', event: true })));
}
