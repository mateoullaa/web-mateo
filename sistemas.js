// One group at a time; the address keeps it, so sistemas#proyectos opens there
const G = $$('.sec'), ver = id => { G.forEach(g => g.hidden = g.id !== 's-' + id); $$('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.ir === id)); $$('video').forEach(v => v.pause()); };
const deUrl = () => ver(G.some(g => g.id === 's-' + location.hash.slice(1)) ? location.hash.slice(1) : 'contenido');
$$('.tabs button').forEach(b => b.onclick = () => { history.replaceState(null, '', '#' + b.dataset.ir); ver(b.dataset.ir); });
addEventListener('hashchange', deUrl); deUrl();
