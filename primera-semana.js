// A "Copiar" button under each text to paste in Claude
$$('.dia pre').forEach(pre => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'b'; b.textContent = 'Copiar'; pre.after(b);
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copiado'; }
    catch { const r = document.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent = 'Seleccionado, copialo'; }
    setTimeout(() => b.textContent = 'Copiar', 2000);
  };
});
