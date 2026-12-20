// Oefeningen — bibliotheek van alle oefeningen die de app kent.
// Toont per oefening een demo-thumbnail (tik = video), spieren, reps en techniek.
import { OEFENINGEN, categorieVan, CATEGORIE_LABEL } from '../data/trainingen.js';

// Actief filter: 'alles' | 'buik' | 'boven'
let filter = 'alles';

function thumb(oef) {
  if (oef.videoId) {
    const poster = `https://img.youtube.com/vi/${oef.videoId}/mqdefault.jpg`;
    const url = `https://www.youtube.com/watch?v=${oef.videoId}`;
    return `
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="relative block w-full aspect-video rounded-md overflow-hidden bg-surface-container-lowest border border-outline-variant group">
        <img src="${poster}" alt="Demo ${oef.naam}" loading="lazy" class="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
        <span class="absolute inset-0 flex items-center justify-center">
          <span class="inline-flex items-center justify-center w-11 h-11 rounded-full bg-scrim/60 text-primary">
            <span class="material-symbols-outlined" aria-hidden="true">play_arrow</span>
          </span>
        </span>
        <span class="absolute left-gutter-sm top-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-scrim/70 text-on-surface font-label text-label-sm">
          <span class="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">exercise</span>${oef.spieren}
        </span>
      </a>`;
  }
  return `<div class="w-full aspect-video rounded-md bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-outline">
    <span class="material-symbols-outlined" style="font-size:36px" aria-hidden="true">exercise</span>
  </div>`;
}

function kaart(ref, oef) {
  return `
    <article class="bg-surface-container rounded-lg p-gutter-md border border-outline-variant flex flex-col gap-gutter-sm">
      ${thumb(oef)}
      <div class="flex items-start justify-between gap-gutter-sm">
        <h3 class="font-title text-title-md text-on-surface">${oef.naam}</h3>
        <span class="font-mono text-mono-sm text-primary tabular-nums shrink-0">${oef.repsNormaal}</span>
      </div>
      <p class="font-body text-body-md text-on-surface-variant">${oef.techniek}</p>
      <div class="flex items-center gap-gutter-sm flex-wrap">
        <span class="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-surface-container-high font-label text-label-sm text-on-surface-variant">${oef.spieren}</span>
        <span class="font-label text-label-sm text-outline">Lichter: ${oef.repsLicht}</span>
      </div>
    </article>`;
}

function chip(waarde, label, actief) {
  const cls = actief
    ? 'bg-primary text-on-primary border-primary'
    : 'bg-surface-container-high text-on-surface-variant border-outline-variant';
  return `<button type="button" data-filter="${waarde}" class="px-gutter-md py-gutter-xs rounded-full border ${cls} font-label text-label-sm transition-colors duration-state-change">${label}</button>`;
}

export function render() {
  const items = Object.entries(OEFENINGEN).filter(
    ([ref]) => filter === 'alles' || categorieVan(ref) === filter,
  );
  const totaal = Object.keys(OEFENINGEN).length;

  // Groeperen op categorie wanneer "alles"
  let inhoud;
  if (filter === 'alles') {
    const groepen = ['buik', 'boven'].map((cat) => {
      const refs = Object.entries(OEFENINGEN).filter(([ref]) => categorieVan(ref) === cat);
      return `
        <section class="flex flex-col gap-gutter-sm">
          <h2 class="font-title text-title-md text-on-surface px-gutter-xs">${CATEGORIE_LABEL[cat]} <span class="text-on-surface-variant">(${refs.length})</span></h2>
          <div class="flex flex-col gap-gutter-md">${refs.map(([ref, oef]) => kaart(ref, oef)).join('')}</div>
        </section>`;
    }).join('');
    inhoud = groepen;
  } else {
    inhoud = `<div class="flex flex-col gap-gutter-md">${items.map(([ref, oef]) => kaart(ref, oef)).join('')}</div>`;
  }

  return `
    <section class="flex flex-col gap-gutter-xs">
      <h1 class="font-headline text-headline-lg-mobile text-on-surface">Oefeningen</h1>
      <p class="font-body text-body-md text-on-surface-variant">Alle ${totaal} oefeningen die de app kent. Tik op een demo om de video te bekijken.</p>
    </section>

    <div role="tablist" aria-label="Filter" class="flex items-center gap-gutter-sm">
      ${chip('alles', 'Alles', filter === 'alles')}
      ${chip('buik', 'Buikspieren', filter === 'buik')}
      ${chip('boven', 'Bovenlichaam', filter === 'boven')}
    </div>

    ${inhoud}

    <article class="bg-surface-container-low rounded-lg p-gutter-lg border border-outline-variant flex items-center justify-between gap-gutter-md">
      <div class="flex flex-col gap-gutter-xs">
        <h3 class="font-title text-title-md text-on-surface">Zelf een training samenstellen</h3>
        <p class="font-body text-body-md text-on-surface-variant">Binnenkort: kies je eigen oefeningen en maak een losse sessie.</p>
      </div>
      <span class="material-symbols-outlined text-outline" aria-hidden="true">construction</span>
    </article>`;
}

export function init(root, { rerender }) {
  root.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      filter = btn.getAttribute('data-filter');
      await rerender();
    });
  });
}
