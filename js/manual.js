{
  const aviso = document.querySelector('.toast');
  let t;
  const decir = m => { aviso.textContent = m; aviso.hidden = false; clearTimeout(t); t = setTimeout(() => aviso.hidden = true, 1900); };
  const copiar = async (texto, nodo, ok) => {
    try { await navigator.clipboard.writeText(texto); decir(ok); }
    catch { if (nodo) getSelection().selectAllChildren(nodo); decir(nodo ? 'Texto seleccionado. Cópialo con Ctrl+C' : texto); }
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b?.dataset.copy) copiar(b.dataset.copy, null, 'Copiado: ' + b.dataset.copy);
    if (b?.dataset.from) { const n = document.getElementById(b.dataset.from); copiar(n.textContent, n, 'Instrucción copiada'); }
  });
  // Marca en el menú la sección que se está leyendo
  const nav = document.querySelector('.nav nav'), enlaces = [...nav.children];
  const metas = enlaces.map(a => document.querySelector(a.getAttribute('href')));
  let previo;
  const marcar = () => {
    let i = -1;
    metas.forEach((m, k) => { if (m.getBoundingClientRect().top < 140) i = k; });
    if (i === previo) return;
    previo = i;
    enlaces.forEach((a, k) => a.classList.toggle('on', k === i));
    if (i >= 0) nav.scrollTo({ left: enlaces[i].offsetLeft - nav.offsetLeft - 40 });
  };
  addEventListener('scroll', marcar, { passive: true });
  marcar();
}
