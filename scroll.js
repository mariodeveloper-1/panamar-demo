const layers = [...document.querySelectorAll('.visual img:not(.bun-front)')];
const names = [
  'American bun',
  'Maionese ai limoni e sedano',
  'Insalata iceberg',
  'Astice canadese e crostacei'
];
const label = document.querySelector('.label');
const layerStep = document.getElementById('layer-step');
const dots = [...document.querySelectorAll('.layer-dots span')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const heroMain = document.querySelector('main.hero-scroll');

let queued = false;

function render() {
  queued = false;
  if (!heroMain) return;

  const rect = heroMain.getBoundingClientRect();
  const max = Math.max(1, heroMain.offsetHeight - innerHeight);
  const p = Math.max(0, Math.min(1, -rect.top / max));
  const current = Math.min(3, Math.floor(p * 4));

  if (label) label.textContent = names[current];
  if (layerStep) layerStep.textContent = `0${current + 1} / 04`;
  dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current));

  layers.forEach((el, i) => {
    const t = reduce.matches || i === 0 ? 1 : Math.max(0, Math.min(1, p * 4 - i + 0.3));
    el.style.setProperty('--y', `${(1 - t) * -120}px`);
    el.style.setProperty('--alpha', t);
  });
}

function update() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(render);
  }
}

addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
render();

/* Selettore Sede (Napoli Vomero / Pomigliano d'Arco) */
const STORES = {
  vomero: {
    shortName: 'Vomero',
    meta: 'Via A. Scarlatti 46/48 · Pranzo e cena tutti i giorni',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Panamar+Via+Alessandro+Scarlatti+46+Napoli',
    glovoUrl: 'https://glovoapp.com/it/it/napoli/stores/panamar-nap'
  },
  pomigliano: {
    shortName: 'Pomigliano',
    meta: 'Via Mauro Leone 30 · Pranzo mer–sab · Cena mar–dom',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Panamar+Via+Mauro+Leone+30+Pomigliano+d+Arco',
    glovoUrl: 'https://glovoapp.com/it/it/napoli/stores/panamar-nap'
  }
};

const storePills = [...document.querySelectorAll('.store-pill')];
const storeMeta = document.getElementById('store-meta');
const dockMaps = document.getElementById('dock-maps');
const dockGlovo = document.getElementById('dock-glovo');
const glovoLinks = [...document.querySelectorAll('[data-glovo-link]')];
const storeCards = [...document.querySelectorAll('[data-store-card]')];

function selectStore(storeKey) {
  const store = STORES[storeKey];
  if (!store) return;

  storePills.forEach((pill) => {
    const active = pill.dataset.store === storeKey;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });

  if (storeMeta) {
    storeMeta.innerHTML = `<span class="status-dot" aria-hidden="true"></span>${store.meta}`;
  }

  if (dockMaps) {
    dockMaps.href = store.mapsUrl;
    dockMaps.textContent = `Indicazioni · ${store.shortName}`;
  }

  if (dockGlovo) {
    dockGlovo.href = store.glovoUrl;
  }

  glovoLinks.forEach((link) => {
    link.href = store.glovoUrl;
  });

  storeCards.forEach((card) => {
    card.classList.toggle('is-selected', card.dataset.storeCard === storeKey);
  });
}

storePills.forEach((pill) => {
  pill.addEventListener('click', () => selectStore(pill.dataset.store));
});

/* Filtro Categorie Menu + titoli originali Panamar */
const CATEGORY_COPY = {
  panini: {
    kicker: 'I PANINI',
    title: "Buoni come il mare l'ha fatti.",
    sub: 'Classici, Easy, Premium e Panamarino. Pane artigianale e pescato fresco.'
  },
  sfizi: {
    kicker: 'GLI SFIZI',
    title: 'E che fai? Non ti prendi qualcosa prima?',
    sub: 'Fritti croccanti, tartare e tataki preparati al momento.'
  },
  piatti: {
    kicker: 'I PIATTI DI MARE · LOW KCAL',
    title: 'Se proprio non hai voglia di un panino.',
    sub: 'Puoi aggiungere le verdure di stagione che vuoi. Pane gratis su richiesta.'
  },
  dolci: {
    kicker: 'I NOSTRI DOLCI',
    title: 'Il mare può essere molto dolce.',
    sub: 'Panasoft e Panacrunch per chiudere in bellezza.'
  },
  all: {
    kicker: 'MENU COMPLETO',
    title: 'Voce del verbo a mare.',
    sub: 'Fresh fish and love since 2017 · Tutti i panini, gli sfizi, i piatti di mare e i dolci.'
  }
};

const filterTabs = [...document.querySelectorAll('.filter-tab')];
const menuCards = [...document.querySelectorAll('.menu-card')];
const menuKicker = document.getElementById('menu-kicker');
const menuTitle = document.getElementById('menu-title');
const menuSub = document.getElementById('menu-sub');

function applyFilter(filter) {
  filterTabs.forEach((btn) => {
    const active = btn.dataset.filter === filter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  menuCards.forEach((card) => {
    const visible = filter === 'all' || card.dataset.category === filter;
    card.classList.toggle('is-hidden', !visible);
  });

  const copy = CATEGORY_COPY[filter];
  if (copy) {
    if (menuKicker) menuKicker.textContent = copy.kicker;
    if (menuTitle) menuTitle.textContent = copy.title;
    if (menuSub) menuSub.textContent = copy.sub;
  }
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
});

/* Splash Loader brandizzato (stile app) */
const splash = document.getElementById('panamar-splash');
if (splash) {
  const hideSplash = () => splash.classList.add('is-done');
  if (reduce.matches) {
    hideSplash();
  } else {
    const minDelay = new Promise((r) => setTimeout(r, 650));
    const pageReady = document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((r) => addEventListener('load', r, { once: true }));
    Promise.all([minDelay, pageReady]).then(hideSplash);
  }
}

/* Custom Pull-to-Refresh su mobile (solo Lobster Roll rotante centrato) */
const ptr = document.getElementById('ptr-indicator');
const ptrRoll = document.getElementById('ptr-roll');
const PTR_THRESHOLD = 78;
let ptrStartY = null;
let ptrPull = 0;

if (ptr) {
  addEventListener('touchstart', (e) => {
    if (window.scrollY <= 0 && e.touches.length === 1) {
      ptrStartY = e.touches[0].clientY;
      ptrPull = 0;
    } else {
      ptrStartY = null;
    }
  }, { passive: true });

  addEventListener('touchmove', (e) => {
    if (ptrStartY === null || e.touches.length !== 1) return;
    const dy = e.touches[0].clientY - ptrStartY;
    if (dy <= 0 || window.scrollY > 0) {
      ptrPull = 0;
      ptr.classList.remove('is-dragging');
      ptr.style.transform = 'translateY(-76px)';
      ptr.style.opacity = '0';
      if (ptrRoll) ptrRoll.style.transform = '';
      return;
    }
    if (dy > 8) {
      e.preventDefault();
      ptrPull = Math.min(110, dy * 0.55);
      ptr.classList.add('is-dragging');
      ptr.style.transform = `translateY(${ptrPull - 56}px)`;
      ptr.style.opacity = String(Math.min(1, ptrPull / 45));
      if (ptrRoll) {
        ptrRoll.style.transform = `rotate(${Math.round(ptrPull * 3.2)}deg)`;
      }
    }
  }, { passive: false });

  addEventListener('touchend', () => {
    if (ptrStartY === null) return;
    ptrStartY = null;
    ptr.classList.remove('is-dragging');

    if (ptrPull >= PTR_THRESHOLD) {
      if (ptrRoll) ptrRoll.style.transform = '';
      ptr.classList.add('is-refreshing');
      ptr.style.transform = 'translateY(16px)';
      ptr.style.opacity = '1';
      setTimeout(() => location.reload(), 550);
    } else {
      ptr.style.transform = 'translateY(-76px)';
      ptr.style.opacity = '0';
      if (ptrRoll) ptrRoll.style.transform = '';
    }
    ptrPull = 0;
  }, { passive: true });
}
