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

  const style = document.createElement('style');
  style.id = 'rf-drawer-styles';
  style.textContent = `
    #openDrawerBtn.rf-open-btn {
      position: fixed;
      top: 16px;
      left: 16px;
      z-index: 99990;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 14px;
      border-radius: 12px;
      border: 1px solid rgba(148, 163, 184, 0.35);
      background: #0f172a;
      color: #f8fafc;
      font-size: 14px;
      font-weight: 700;
      line-height: 1;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(15, 23, 42, 0.22);
    }
    #openDrawerBtn.rf-open-btn:hover {
      background: #1e293b;
    }
    body.drawer-open #openDrawerBtn.rf-open-btn,
#drawerBackdrop.rf-backdrop.is-open ~ #openDrawerBtn.rf-open-btn,
#drawerBackdrop.rf-backdrop.open ~ #openDrawerBtn.rf-open-btn {
  display: none !important;
}
    #drawerBackdrop.rf-backdrop {
      position: fixed;
      inset: 0;
      z-index: 99995;
      background: rgba(2, 6, 23, 0.65);
      opacity: 0;
      transition: opacity 0.2s ease;
    }
    #drawerBackdrop.rf-backdrop.is-open {
      opacity: 1;
    }
    #drawerBackdrop.rf-backdrop.hidden {
      display: none;
    }
    #navDrawer.rf-drawer {
      position: fixed;
      top: 0;
      left: 0;
      z-index: 99999;
      width: 288px;
      max-width: 82vw;
      height: 100vh;
      background: #0f172a;
      color: #f8fafc;
      display: flex;
      flex-direction: column;
      box-shadow: 8px 0 28px rgba(2, 6, 23, 0.45);
      transform: translateX(-100%);
      transition: transform 0.22s ease;
    }
    #navDrawer.rf-drawer.is-open {
      transform: translateX(0);
    }
    .rf-drawer-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 18px 20px;
      border-bottom: 1px solid #1e293b;
    }
    .rf-drawer-eyebrow {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #818cf8;
    }
    .rf-drawer-title {
      font-size: 16px;
      font-weight: 700;
      color: #ffffff;
      margin-top: 2px;
    }
    #closeDrawerBtn.rf-close-btn {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      border: 1px solid #334155;
      background: #1e293b;
      color: #cbd5e1;
      font-size: 16px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    #closeDrawerBtn.rf-close-btn:hover {
      background: #334155;
      color: #ffffff;
    }
    .rf-drawer-nav {
      flex: 1;
      overflow-y: auto;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .rf-drawer-link {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 12px;
      text-decoration: none;
      font-size: 14px;
      font-weight: 600;
      color: #cbd5e1;
    }
    .rf-drawer-link:hover {
      background: #1e293b;
      color: #ffffff;
    }
    .rf-drawer-link.is-active {
      background: #4f46e5;
      color: #ffffff;
      font-weight: 700;
    }
    .rf-drawer-foot {
      padding: 14px 20px;
      border-top: 1px solid #1e293b;
      font-size: 11px;
      color: #94a3b8;
    }
@media (max-width: 768px) {
  body {
    padding-top: 65px !important;
    margin-top: 0 !important;
  }
  body > *:first-child {
    margin-top: 0 !important;
  }
}
  `;
  document.head.appendChild(style);

  const openBtn = document.createElement('button');
  openBtn.type = 'button';
  openBtn.id = 'openDrawerBtn';
  openBtn.className = 'rf-open-btn';
  openBtn.setAttribute('aria-label', 'Abrir menu');
  openBtn.innerHTML = '<span>☰</span>';

  const backdrop = document.createElement('div');
  backdrop.id = 'drawerBackdrop';
  backdrop.className = 'rf-backdrop hidden';

  const drawer = document.createElement('aside');
  drawer.id = 'navDrawer';
  drawer.className = 'rf-drawer';
  drawer.setAttribute('aria-label', 'Navegação do estúdio');

  const linksHtml = pages
    .map((p) => {
      const activeClass = p.id === currentPage ? ' is-active' : '';
      return `<a href="${p.href}" class="rf-drawer-link${activeClass}"><span>${p.icon}</span><span>${p.label}</span></a>`;
    })
    .join('');

  drawer.innerHTML = `
    <div class="rf-drawer-head">
      <div>
        <p class="rf-drawer-eyebrow">ESTÚDIO</p>
        <div class="rf-drawer-title">Navegação</div>
      </div>
      <button id="closeDrawerBtn" class="rf-close-btn" type="button" aria-label="Fechar menu">✕</button>
    </div>
    <nav class="rf-drawer-nav">${linksHtml}</nav>
    <div class="rf-drawer-foot">GitHub Pages • ReactFacil</div>
  `;

  document.body.prepend(openBtn);
  document.body.prepend(backdrop);
  document.body.prepend(drawer);

  function openDrawer() {
    backdrop.classList.remove('hidden');
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
    });
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    setTimeout(() => {
      if (!drawer.classList.contains('is-open')) {
        backdrop.classList.add('hidden');
      }
    }, 220);
  }

  openBtn.addEventListener('click', openDrawer);
  drawer.querySelector('#closeDrawerBtn').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
})();
