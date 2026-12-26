// Resources by goal, prompts last. Each: [kind, title, when it helps, content or link, what it is (links only)]
const GRUPOS = [
  ['idea', 'Validá tu idea', [
    ['Skill', 'grill-me: que te interrogue', 'Cuando tenés el plan en la cabeza y no en un papel', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/grill-me', 'Claude te hace preguntas sobre tu plan hasta entenderlo entero, y guarda cada respuesta en un archivo. Basada en la de Nate Herk.'],
    ['Skill', 'brainstorming: pensá antes de construir', 'Cuando tenés una idea suelta y ganas de empezar ya', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/brainstorming', 'Claude te pregunta qué querés lograr y te propone un diseño antes de tocar nada.'],
    ['Skill', 'storm-research: investigá un tema a fondo', 'Antes de meterte en un rubro que no conocés', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/storm-research', 'Mira el tema desde cinco puntos de vista, marca dónde se contradicen y te arma un informe con fuentes.'],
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
  ['clientes', 'Conseguí clientes', [
    ['Skill', 'copywriting: textos que venden', 'Para tu página, tu oferta y tus botones', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/copywriting', 'Primero te pregunta a quién le hablás y qué querés que haga. Después escribe o corrige el texto.'],
    ['Skill', 'seo-optimizer: que te encuentren en Google', 'Cuando tu página no aparece en las búsquedas', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/seo-optimizer', 'Busca palabras clave y revisa los textos y la parte técnica de tu página.'],
    ['Prompt', 'Mandá algo ya hecho', 'Para escribirle a alguien que no te conoce', `Le quiero ofrecer [qué hacés] a esta persona: [quién es y qué publicó].

Decime qué pieza chica le puedo hacer gratis, con algo suyo que ya es público, para que la vea y decida en 10 segundos. Después escribí el mensaje para mandársela: 3 líneas, sin contar quién soy y con una sola pregunta al final.

Usá solo lo que te pasé de esa persona.`],
    ['Prompt', 'Qué venden los otros', 'Cuando le pediste ideas de negocio a la IA y todas suenan igual', `No me propongas ideas de negocio. Buscá qué se está vendiendo hoy para [tipo de cliente].

Haceme una lista con 10 servicios o productos: quién lo vende, cuánto cobra y el link donde lo viste. Si no encontrás el precio, dejalo vacío.

Al final, decime de qué se quejan los que ya lo compraron, con el link de cada queja.`]]],
  ['ia', 'Usá mejor la IA', [
    ['Skill', 'init-harness: arrancá bien un proyecto', 'Antes de pedirle código a Claude', 'https://github.com/mateoullaa/Claude-Code-Project-Harness', 'La armé yo. Te entrevista, planifica, programa y revisa cada tarea antes de darla por terminada.'],
    ['MCP', 'context7: documentación al día', 'Cuando la IA usa funciones que ya no existen', 'https://github.com/upstash/context7', 'Le da a tu IA la documentación actual de cada librería, así no contesta de memoria.'],
    ['Repositorio', 'Handy: hablale en vez de escribirle', 'Dictás y aparece escrito. Gratis, y funciona sin internet', 'https://github.com/cjpais/Handy', 'Es lo que uso para hablarle a Claude.'],
    ['Repositorio', 'Token Dashboard: en qué se te va Claude', 'Cuando llegás al límite y no sabés por qué', 'https://github.com/mateoullaa/Token-Dashboard-', 'Un panel que muestra tu uso de Claude Code por proyecto. Corre en tu compu y no manda datos a ningún lado. Es mi versión del de Nate Herk.'],
    ['Skill', 'session-handoff: seguí en otra charla', 'Cuando la charla con Claude se hizo larga', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/session-handoff', 'Resume qué se decidió, qué se hizo y qué falta, para pegarlo en una charla nueva.'],
    ['Agente', 'prompt-engineer: mejora tus prompts', 'Cuando un prompt a veces funciona y a veces no', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/prompt-engineer.md', 'Diseña, prueba y compara versiones de un prompt.'],
    ['Agente', 'context-manager: ordena proyectos largos', 'Cuando varios agentes trabajan en lo mismo', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/context-manager.md', 'Guarda y reparte la información para que ninguno arranque de cero.'],
    ['Prompt', 'Que te entreviste primero', 'Antes de pedirle algo importante', `Necesito [qué necesitás]. No lo hagas todavía.

Primero haceme preguntas, de a una, hasta entender mi caso. Si una respuesta mía es muy general, repreguntá. Cuando tengas lo que te falta, resumime en 5 líneas lo que entendiste y esperá mi OK.`]]],
  ['tiempo', 'Automatizá tareas', [
    ['MCP', 'desktop-hands: Claude usa tu Windows', 'Para tareas en programas que no se conectan con nada', 'https://github.com/mateoullaa/desktop-hands-mcp', 'Lo armé yo. Claude ve la pantalla, hace clic y escribe. Vos aprobás cada acción.'],
    ['Skill', 'skill-builder: armá tus propias skills', 'Cuando le explicás lo mismo a Claude todas las semanas', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/skill-builder', 'Te guía para convertir una tarea en una skill, y revisa las que ya tenés. De Nate Herk.'],
    ['Repositorio', 'LocalSend: del celular a la compu', 'Pasás los videos sin cable y sin subirlos a ningún lado. Gratis', 'https://github.com/localsend/localsend', 'Funciona entre Windows, Mac, Linux, Android y iPhone, por tu red.'],
    ['Skill', 'skill-creator: creá una skill y medila', 'Cuando querés saber si tu skill mejora algo', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/skill-creator', 'Arma la skill, la prueba con casos y compara los resultados.'],
    ['Skill', 'mcp-builder: conectá Claude con otro programa', 'Cuando el programa que usás no tiene conexión con la IA', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/mcp-builder', 'Guía a Claude para armar un MCP propio.'],
    ['Skill', 'excel-analysis: analizá tus planillas', 'Cuando tenés un Excel con muchas filas', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/excel-analysis', 'Lee la planilla, arma tablas dinámicas y gráficos.'],
    ['Skill', 'excalidraw-diagram: dibujá un proceso', 'Cuando algo se entiende mejor con un dibujo', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/excalidraw-diagram', 'Arma un diagrama que después podés editar en Excalidraw.'],
    ['Prompt', 'Enseñale tu tarea a la IA', 'Para lo que hacés igual todas las semanas', `Todas las semanas hago esta tarea: [contala paso a paso, como si se la explicaras a alguien nuevo].

Convertila en instrucciones para que la hagas vos. Separá qué podés hacer solo, qué tengo que revisar yo y qué dato te falta. Antes de escribirlas, preguntame lo que no quedó claro.

Al final, dame un ejemplo hecho para que lo corrija.`]]],
  ['videos', 'Creá contenido', [
    ['Asistente', 'Ariadna: tu mes de contenido', 'Te entrevista y te arma 12 videos y 8 carruseles. Gratis', 'asistente', 'Le contás qué vendés y te llevás el plan del mes, con los primeros 3 videos escritos completos.'],
    ['Repositorio', 'faster-whisper: pasá tu voz a texto', 'Cuando tenés un audio y lo necesitás escrito. Gratis, para el que programa', 'https://github.com/SYSTRAN/faster-whisper', 'Transcribe audio y video en tu compu.'],
    ['Skill', 'content-creator: textos con tu voz', 'Para notas y posteos que suenen siempre a vos', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/content-creator', 'Revisa cómo escribís y trae formatos para cada red. De Alireza Rezvani.'],
    ['Skill', 'nano-banana-2-image-generation-master: imágenes con más control', 'Cuando la IA te devuelve cualquier imagen', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/nano-banana-2-image-generation-master', 'Convierte tu pedido en una ficha con luz, cámara y escena. Necesitás un generador de imágenes conectado.'],
    ['Prompt', 'La primera frase del video', 'Cuando la gente se va a los 3 segundos', `Este es el tema de mi video: [tema]. Lo mira: [quién].

Escribime 5 primeras frases. Cada una tiene que hablar de un problema de esa persona, entenderse sola y no contar la respuesta. Nada de "hoy les voy a contar". 25 palabras como máximo.

Después decime cuál es la más floja y por qué.`]]],
  ['pagina', 'Armá tu página', [
    ['Skill', 'frontend-design: que no parezca hecha con IA', 'Cuando todas tus páginas salen iguales', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/frontend-design', 'Le da a Claude criterio de diseño antes de escribir el código.'],
    ['Skill', 'scrollcraft: una página que se mueve al bajar', 'Para mostrar un producto con impacto', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/scrollcraft', 'Te entrevista y arma una página donde el scroll mueve las escenas. De Nate Herk.'],
    ['Skill', 'video-to-website: de un video a una página', 'Cuando ya tenés un buen video de tu producto', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/video-to-website', 'Convierte el video en una página animada que avanza con el scroll.'],
    ['Skill', 'ui-ux-pro-max: estilos, colores y letras', 'Cuando no sabés qué estilo elegir', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/ui-ux-pro-max', 'Trae 50 estilos, 21 paletas y 50 pares de letras para combinar.'],
    ['Skill', 'ui-design-system: un solo estilo en todo', 'Cuando cada pantalla parece de otra app', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/ui-design-system', 'Arma colores, letras y espacios a partir de tu marca.'],
    ['Skill', 'mobile-design: pensada para el celular', 'Antes de diseñar una app', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/mobile-design', 'Criterios para pantallas táctiles en iPhone y Android.'],
    ['Skill', 'web-performance-optimization: que cargue rápido', 'Cuando tu página tarda en abrir', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/web-performance-optimization', 'Mide la carga y propone qué achicar.'],
    ['Agente', 'ui-ux-designer: critica tu diseño', 'Antes de mostrarle la página a alguien', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/ui-ux-designer.md', 'Mira tus pantallas y marca lo que confunde o no se lee. De Madina Gbotoe.']]],
  ['codigo', 'Programá tu producto', [
    ['Skill', 'software-architecture: ordená tu código', 'Cuando el proyecto empieza a crecer', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/software-architecture', 'Criterios para dividir el código y que se pueda cambiar.'],
    ['Skill', 'code-review-checklist: revisá antes de publicar', 'Antes de subir un cambio', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/code-review-checklist', 'Una lista para revisar que funcione, que sea seguro y que sea rápido.'],
    ['Skill', 'webapp-testing: probá tu web en un navegador', 'Cuando querés saber si anda sin hacer clic en todo', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/webapp-testing', 'Claude abre tu web, la usa y saca capturas.'],
    ['Skill', 'api-security-best-practices: protegé tu API', 'Antes de abrir tu app a otras personas', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/api-security-best-practices', 'Accesos, validación de datos y límites de uso.'],
    ['Skill', 'security-compliance: normas de seguridad', 'Cuando un cliente te pide SOC 2, ISO 27001 o GDPR', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/security-compliance', 'Explica qué pide cada norma y cómo prepararte.'],
    ['Skill', 'frontend-dev-guidelines: React con TypeScript', 'Cuando programás la parte que se ve', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/frontend-dev-guidelines', 'Cómo ordenar archivos, cargar datos y dar estilo.'],
    ['Skill', 'react-best-practices: React más rápido', 'Cuando tu app con React o Next.js va lenta', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/react-best-practices', 'Más de 40 reglas de Vercel para mejorar la velocidad.'],
    ['Skill', 'backend-dev-guidelines: servidor con Node.js', 'Cuando programás la parte que no se ve', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/backend-dev-guidelines', 'Rutas, servicios y errores con Express y TypeScript.'],
    ['Skill', 'database-architect: diseñá tu base de datos', 'Antes de crear la primera tabla', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/database-architect', 'Ayuda a elegir la tecnología y a definir las tablas.'],
    ['Skill', 'supabase-postgres-best-practices: Postgres sin demoras', 'Cuando una consulta tarda', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/supabase-postgres-best-practices', 'Buenas prácticas de Supabase para consultas y tablas.'],
    ['Skill', 'data-engineer: mové y ordená muchos datos', 'Cuando los datos vienen de varios lugares', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/data-engineer', 'Guía para armar procesos con Spark, dbt y Airflow.'],
    ['Skill', 'data-scientist: sacá conclusiones de tus datos', 'Cuando querés predecir o comparar', 'https://github.com/mateoullaa/Claude-Plugins/tree/main/skills/data-scientist', 'Estadística y modelos de machine learning.'],
    ['Agente', 'fullstack-developer: una función de punta a punta', 'Cuando un cambio toca la base, el servidor y la pantalla', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/fullstack-developer.md', 'Programa las tres partes juntas.'],
    ['Agente', 'frontend-developer: programa la pantalla', 'Para arrancar o cambiar una interfaz', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/frontend-developer.md', 'Trabaja con React, Vue y Angular.'],
    ['Agente', 'backend-architect: diseña el servidor', 'Antes de programar un servicio nuevo', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/backend-architect.md', 'Define las partes, la API y cómo va a crecer.'],
    ['Agente', 'database-architect: piensa la base de datos', 'Cuando no sabés qué base elegir', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/database-architect.md', 'Diseña y planifica los datos. No programa.'],
    ['Agente', 'graphql-architect: diseña APIs con GraphQL', 'Cuando tu app usa GraphQL', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/graphql-architect.md', 'Arma el esquema y mejora las consultas.'],
    ['Agente', 'ai-engineer: suma IA a tu producto', 'Cuando tu app va a usar un modelo', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/ai-engineer.md', 'Ayuda a elegir el modelo, conectarlo y controlarlo.'],
    ['Agente', 'code-reviewer: revisa tu código', 'Después de cada cambio importante', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/code-reviewer.md', 'Busca errores, fallas de seguridad y malas prácticas.'],
    ['Agente', 'architect-reviewer: cuida la estructura', 'Cuando un cambio toca muchas partes', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/architect-reviewer.md', 'Revisa que el código nuevo respete el orden del proyecto.'],
    ['Agente', 'security-auditor: busca fallas de seguridad', 'Antes de guardar datos de clientes', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/security-auditor.md', 'Audita el sistema y ordena los riesgos.'],
    ['Agente', 'api-documenter: documenta tu API', 'Cuando otra persona va a usar tu API', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/api-documenter.md', 'Escribe la documentación con ejemplos de código.'],
    ['Agente', 'technical-writer: escribe tus manuales', 'Cuando nadie entiende cómo se usa tu producto', 'https://github.com/mateoullaa/Claude-Plugins/blob/main/agents/technical-writer.md', 'Escribe guías de uso y de instalación.']]],
];
const sin = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
$('#lista').innerHTML = GRUPOS.map(([id, t, rs]) => `<div class="grupo" id="${id}"><h2>${t}</h2>${rs.map(([tipo, n, para, x, que]) => `<details class="rec" data-k="${tipo}" data-b="${esc(sin([t, tipo, n, para, x, que].join(' '))).replace(/"/g, '')}"><summary><b>${n}</b><span>${para}</span><i>${tipo}</i></summary><div class="in">${tipo === 'Prompt' ? `<pre>${esc(x)}</pre><button class="b" type="button">Copiar</button>` : `<p class="que">${que}</p><a class="b" href="${x}"${x.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${tipo === 'Asistente' ? 'Lo quiero' : 'Abrir en GitHub'}</a>`}</div></details>`).join('')}</div>`).join('');
$$('.rec button').forEach(b => b.onclick = async () => {
  const pre = b.previousElementSibling;
  try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copiado'; }
  catch { const r = document.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent = 'Seleccionado, copialo'; }
  setTimeout(() => b.textContent = 'Copiar', 2000);
});
// Search and type filter work together
const TIPOS = [['', 'Todo'], ['Skill', 'Skills'], ['Agente', 'Agentes'], ['MCP', 'MCPs'], ['Repositorio', 'Repositorios'], ['Prompt', 'Prompts']]; let tipo = '';
$('#tipos').innerHTML = TIPOS.map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${!k}">${t}</button>`).join('');
$$('#tipos button').forEach(b => b.onclick = () => { tipo = b.dataset.k; $$('#tipos button').forEach(o => o.setAttribute('aria-pressed', o === b)); filtra(); });
function filtra() {
  const ps = sin($('#q').value).split(/\s+/).filter(Boolean); let hay = 0;
  $$('.rec').forEach(r => { const va = (!tipo || r.dataset.k === tipo) && ps.every(p => r.dataset.b.includes(p)); r.hidden = !va; hay += va; });
  $$('.grupo').forEach(g => { const rs = $$('.rec:not([hidden])', g), m = $('.mas', g), larga = !ps.length && rs.length > 3, ab = g.dataset.abierto;
    $$('.rec', g).forEach(r => r.classList.remove('tapa')); rs.forEach((r, i) => r.classList.toggle('tapa', larga && !ab && i > 2));
    m.hidden = !larga; m.textContent = ab ? 'Ver menos' : `Ver ${rs.length - 3} más`; });
  $$('.grupo').forEach(g => g.hidden = !$('.rec:not([hidden])', g)); $('#nada').hidden = hay > 0;
}
$$('.grupo').forEach(g => { const m = document.createElement('button'); m.type = 'button'; m.className = 'b n mas'; m.onclick = () => { if (g.dataset.abierto) { delete g.dataset.abierto; g.scrollIntoView(); } else g.dataset.abierto = 1; filtra(); }; g.append(m); });
$('#q').oninput = filtra; filtra();
if (location.hash) { try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch {} }
