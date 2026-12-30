(function initStudioDrawer() {
  const path = window.location.pathname;
  const isSubpage = /\/(autocorte|editefacil)\//.test(path);
  const base = isSubpage ? '../' : './';

  const pages = [
    { id: 'home', label: 'REACT FÁCIL', icon: '🎬', href: `${base}index.html` },
    { id: 'autocorte', label: 'AUTOCORTE', icon: '✂️', href: `${base}autocorte/index.html` },
    { id: 'editefacil', label: 'EDITE FÁCIL', icon: '🎞️', href: `${base}editefacil/index.html` }
  ];

  const currentPage = document.body.dataset.page || 'home';

  const openBtn = document.createElement('button');
  openBtn.type = 'button';
  openBtn.id = 'openDrawerBtn';
  openBtn.setAttribute('aria-label', 'Abrir menu');
  openBtn.className = 'fixed top-4 left-4 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-900/95 text-white text-xs font-bold shadow-lg active:scale-95 transition';
  openBtn.innerHTML = '<span>☰</span><span>Menu</span>';

  const backdrop = document.createElement('div');
  backdrop.id = 'drawerBackdrop';
  backdrop.className = 'fixed inset-0 z-40 bg-slate-950/60 hidden transition-opacity';

  const drawer = document.createElement('aside');
  drawer.id = 'navDrawer';
  drawer.setAttribute('aria-label', 'Navegação do estúdio');
  drawer.className = 'fixed top-0 left-0 z-50 h-full w-72 max-w-[82vw] bg-slate-950 text-slate-100 border-r border-slate-800 shadow-2xl -translate-x-full transition-transform duration-200 flex flex-col';

  const linksHtml = pages.map((p) => {
    const active = p.id === currentPage;
    const cls = active
      ? 'bg-indigo-600 text-white font-bold shadow-sm'
      : 'text-slate-300 hover:bg-slate-900 hover:text-white font-medium';
    return `<a href="${p.href}" class="flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm transition ${cls}">
      <span>${p.icon}</span>
      <span>${p.label}</span>
    </a>`;
  }).join('');

  drawer.innerHTML = `
    <div class="flex items-center justify-between px-5 py-4 border-b border-slate-800">
      <div>
        <p class="text-[11px] font-bold uppercase tracking-wider text-indigo-400">ESTÚDIO</p>
        <p class="text-base font-extrabold text-white">Navegação</p>
      </div>
      <button id="closeDrawerBtn" type="button" aria-label="Fechar menu"
        class="w-9 h-9 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold">✕</button>
    </div>
    <nav class="p-3 space-y-1.5 flex-1 overflow-y-auto">${linksHtml}</nav>
    <div class="p-4 border-t border-slate-800 text-[11px] text-slate-400">
      GitHub Pages • ReactFacil
    </div>
  `;

  document.body.prepend(drawer);
  document.body.prepend(backdrop);
  document.body.prepend(openBtn);

  function openDrawer() {
    backdrop.classList.remove('hidden');
    drawer.classList.remove('-translate-x-full');
  }
  function closeDrawer() {
    drawer.classList.add('-translate-x-full');
    backdrop.classList.add('hidden');
  }

  openBtn.addEventListener('click', openDrawer);
  drawer.querySelector('#closeDrawerBtn').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
})();
