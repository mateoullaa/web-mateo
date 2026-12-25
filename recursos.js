// Resources by problem. Each: [kind, title, when it helps, content or link]
const GRUPOS = [
  ['idea', 'No sé si mi idea sirve', [
    ['Prompt', 'El cliente que te dice que no', 'Antes de programar, para saber qué preguntar', `Actuá como una persona que tiene este problema: [el problema].
Yo le ofrezco esto: [qué vendo], a [precio].

Decime las 5 razones más fuertes por las que no me comprarías, de la más probable a la menos probable. Para cada una, escribime una pregunta que le pueda hacer a una persona real esta semana para saber si es cierta.

No me des ánimo ni inventes datos de mercado.`],
    ['Prompt', 'Probá tu idea a mano', 'Cuando querés construir y todavía no vendiste', `Quiero vender esto: [tu idea]. Para: [quién].

Todavía no voy a programar nada. Decime cómo entrego ese mismo resultado a mano, esta semana, a una sola persona. Dame los pasos, qué parte puedo resolver con IA y qué le digo para ofrecérselo.

Si hay una parte que no se puede hacer a mano, decímelo.`],
    ['Prompt', 'La fecha de corte', 'Cuando arrancás proyectos y no terminás ninguno', `Estoy probando esto: [tu proyecto]. Le puedo dedicar [horas] por semana.

Ponele una fecha de corte y un número: qué tiene que pasar, y para cuándo, para que siga. Y qué resultado significa que lo cierro.

El número tiene que depender de personas que pagan o que hablan conmigo, nunca de vistas ni de cuánto construí.`]]],
  ['clientes', 'No consigo clientes', [
    ['Prompt', 'Mandá algo ya hecho', 'Para escribirle a alguien que no te conoce', `Le quiero ofrecer [qué hacés] a esta persona: [quién es y qué publicó].

Decime qué pieza chica le puedo hacer gratis, con algo suyo que ya es público, para que la vea y decida en 10 segundos. Después escribí el mensaje para mandársela: 3 líneas, sin contar quién soy y con una sola pregunta al final.

Usá solo lo que te pasé de esa persona.`],
    ['Prompt', 'Qué venden los otros', 'Cuando le pediste ideas de negocio a la IA y todas suenan igual', `No me propongas ideas de negocio. Buscá qué se está vendiendo hoy para [tipo de cliente].

Haceme una lista con 10 servicios o productos: quién lo vende, cuánto cobra y el link donde lo viste. Si no encontrás el precio, dejalo vacío.

Al final, decime de qué se quejan los que ya lo compraron, con el link de cada queja.`]]],
  ['ia', 'La IA me responde genérico', [
    ['Prompt', 'Que te entreviste primero', 'Antes de pedirle algo importante', `Necesito [qué necesitás]. No lo hagas todavía.

Primero haceme preguntas, de a una, hasta entender mi caso. Si una respuesta mía es muy general, repreguntá. Cuando tengas lo que te falta, resumime en 5 líneas lo que entendiste y esperá mi OK.`],
    ['Herramienta', 'Handy: hablale en vez de escribirle', 'Dictás y aparece escrito. Gratis, y funciona sin internet', 'https://github.com/cjpais/Handy']]],
  ['tiempo', 'Repito tareas a mano', [
    ['Prompt', 'Enseñale tu tarea a la IA', 'Para lo que hacés igual todas las semanas', `Todas las semanas hago esta tarea: [contala paso a paso, como si se la explicaras a alguien nuevo].

Convertila en instrucciones para que la hagas vos. Separá qué podés hacer solo, qué tengo que revisar yo y qué dato te falta. Antes de escribirlas, preguntame lo que no quedó claro.

Al final, dame un ejemplo hecho para que lo corrija.`],
    ['Herramienta', 'LocalSend: del celular a la compu', 'Pasás los videos sin cable y sin subirlos a ningún lado. Gratis', 'https://github.com/localsend/localsend']]],
  ['videos', 'No sé qué publicar', [
    ['Prompt', 'La primera frase del video', 'Cuando la gente se va a los 3 segundos', `Este es el tema de mi video: [tema]. Lo mira: [quién].

Escribime 5 primeras frases. Cada una tiene que hablar de un problema de esa persona, entenderse sola y no contar la respuesta. Nada de "hoy les voy a contar". 25 palabras como máximo.

Después decime cuál es la más floja y por qué.`],
    ['Asistente', 'Ariadna: un mes de contenido para tu app', 'Te entrevista y te arma 8 videos y 4 carruseles. Gratis', 'asistente'],
    ['Herramienta', 'faster-whisper: pasá tu voz a texto', 'Lo que usa mi editor para poner los subtítulos. Gratis, para el que programa', 'https://github.com/SYSTRAN/faster-whisper']]],
];
const sin = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
$('#lista').innerHTML = GRUPOS.map(([id, t, rs]) => `<div class="grupo" id="${id}"><h2>${t}</h2>${rs.map(([tipo, n, para, x]) => `<details class="rec" data-b="${esc(sin([t, tipo, n, para, x].join(' '))).replace(/"/g, '')}"><summary><b>${n}</b><span>${para}</span><i>${tipo}</i></summary><div class="in">${tipo === 'Prompt' ? `<pre>${esc(x)}</pre><button class="b" type="button">Copiar</button>` : `<a class="b" href="${x}"${x.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${tipo === 'Asistente' ? 'Lo quiero' : 'Abrir en GitHub'}</a>`}</div></details>`).join('')}</div>`).join('');
$$('.rec button').forEach(b => b.onclick = async () => {
  const pre = b.previousElementSibling;
  try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copiado'; }
  catch { const r = document.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent = 'Seleccionado, copialo'; }
  setTimeout(() => b.textContent = 'Copiar', 2000);
});
$('#q').oninput = e => {
  const ps = sin(e.target.value).split(/\s+/).filter(Boolean); let hay = 0;
  $$('.rec').forEach(r => { const va = ps.every(p => r.dataset.b.includes(p)); r.hidden = !va; hay += va; });
  $$('.grupo').forEach(g => g.hidden = !$('.rec:not([hidden])', g)); $('#nada').hidden = hay > 0;
};
if (location.hash) $(location.hash)?.scrollIntoView();
