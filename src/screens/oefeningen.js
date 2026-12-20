// Oefeningen — bibliotheek van alle oefeningen (ingebouwd + zelf toegevoegd).
// Toont per oefening een demo-thumbnail (tik = video), spieren, reps en techniek.
import { OEFENINGEN, categorieVan, CATEGORIE_LABEL, CATEGORIE_VOLGORDE, genereerSessie } from '../data/trainingen.js';
import { voegEigenOefeningToe, verwijderEigenOefening } from '../data/db.js';
import { zoekVideoId, foutTekst } from '../data/youtube.js';
import { spierMapSvg } from '../data/spieren.js';

let filter = 'alles'; // 'alles' | 'buik' | 'boven' | 'cali'
let toevoegenOpen = false;
let zoekterm = '';
let combiOpen = false;

// YouTube-video-id uit URL of losse id halen.
function parseYtId(invoer) {
  if (!invoer) return '';
  const t = invoer.trim();
  const m = t.match(/(?:v=|\/shorts\/|\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  if (/^[A-Za-z0-9_-]{11}$/.test(t)) return t;
  return '';
}

function thumb(oef) {
  if (oef.gif) {
    const url = oef.videoId ? `https://www.youtube.com/watch?v=${oef.videoId}` : `https://www.youtube.com/results?search_query=${encodeURIComponent(oef.videoQuery || oef.naam)}`;
    return `
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="relative block w-full aspect-video rounded-md overflow-hidden bg-surface-container-lowest border border-outline-variant">
        <img src="${oef.gif}" alt="Demo ${oef.naam}" loading="lazy" class="w-full h-full object-contain" />
        ${oef.spieren ? `<span class="absolute left-gutter-sm top-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-scrim/70 text-on-surface font-label text-label-sm"><span class="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">exercise</span>${oef.spieren}</span>` : ''}
      </a>`;
  }
  if (oef.videoId) {
    const poster = `https://img.youtube.com/vi/${oef.videoId}/mqdefault.jpg`;
    const url = `https://www.youtube.com/watch?v=${oef.videoId}`;
    return `
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="relative block w-full aspect-video rounded-md overflow-hidden bg-surface-container-lowest border border-outline-variant group">
        <img src="${poster}" alt="Demo ${oef.naam}" loading="lazy" class="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
        <span class="absolute inset-0 flex items-center justify-center">
          <span class="inline-flex items-center justify-center w-11 h-11 rounded-full bg-scrim/60 text-primary"><span class="material-symbols-outlined" aria-hidden="true">play_arrow</span></span>
        </span>
        ${oef.spieren ? `<span class="absolute left-gutter-sm top-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-scrim/70 text-on-surface font-label text-label-sm"><span class="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">exercise</span>${oef.spieren}</span>` : ''}
      </a>`;
  }
  return `<div class="w-full aspect-video rounded-md bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-outline"><span class="material-symbols-outlined" style="font-size:36px" aria-hidden="true">exercise</span></div>`;
}

function kaart(item) {
  const { oef, eigen, id } = item;
  const zoek = `${oef.naam} ${oef.spieren || ''}`.toLowerCase();
  return `
    <article data-oef-card data-zoek="${zoek}" class="bg-surface-container rounded-lg p-gutter-md border border-outline-variant flex flex-col gap-gutter-sm">
      ${thumb(oef)}
      <div class="flex items-start justify-between gap-gutter-sm">
        <h3 class="font-title text-title-md text-on-surface">${oef.naam}${eigen ? ' <span class="font-label text-label-sm text-primary align-middle">· Eigen</span>' : ''}</h3>
        <span class="font-mono text-mono-sm text-primary tabular-nums shrink-0">${oef.repsNormaal || ''}</span>
      </div>
      ${oef.techniek ? `<p class="font-body text-body-md text-on-surface-variant">${oef.techniek}</p>` : ''}
      <div class="flex items-center gap-gutter-md">
        ${oef.spiergroepen ? `<div class="w-28 shrink-0 bg-surface-container-low rounded-md p-gutter-xs border border-outline-variant">${spierMapSvg(oef.spiergroepen)}</div>` : ''}
        <div class="flex flex-col gap-gutter-xs">
          ${oef.spieren ? `<span class="inline-flex items-center self-start px-gutter-sm py-0.5 rounded-full bg-surface-container-high font-label text-label-sm text-on-surface-variant">${oef.spieren}</span>` : ''}
          ${oef.repsLicht ? `<span class="font-label text-label-sm text-outline">Lichter: ${oef.repsLicht}</span>` : ''}
        </div>
        ${eigen ? `<button type="button" data-delete-oef="${id}" aria-label="Eigen oefening verwijderen" class="ml-auto inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high text-on-surface hover:bg-error-container hover:text-on-error-container transition-colors duration-state-change"><span class="material-symbols-outlined text-body-lg" aria-hidden="true">delete</span></button>` : ''}
      </div>
    </article>`;
}

function chip(waarde, label, actief) {
  const cls = actief ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container-high text-on-surface-variant border-outline-variant';
  return `<button type="button" data-filter="${waarde}" class="px-gutter-md py-gutter-xs rounded-full border ${cls} font-label text-label-sm transition-colors duration-state-change">${label}</button>`;
}

function veld(naam, label, mode = 'text', placeholder = '') {
  return `
    <label class="flex flex-col gap-gutter-xs">
      <span class="font-label text-label-sm text-on-surface-variant">${label}</span>
      <input name="${naam}" type="text" inputmode="${mode}" placeholder="${placeholder}" class="w-full bg-surface-container-lowest text-on-surface placeholder-outline border border-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
    </label>`;
}

function toevoegForm() {
  return `
    <form id="oef-form" class="bg-surface-container rounded-lg p-gutter-lg border border-primary flex flex-col gap-gutter-md">
      <h3 class="font-title text-title-md text-on-surface">Nieuwe oefening</h3>
      ${veld('naam', 'Naam', 'text', 'bv. Kettlebell swing')}
      <label class="flex flex-col gap-gutter-xs">
        <span class="font-label text-label-sm text-on-surface-variant">Categorie</span>
        <select name="categorie" class="w-full bg-surface-container-lowest text-on-surface border border-outline-variant rounded-md px-gutter-md py-gutter-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none">
          <option value="boven">Kettlebell &amp; dumbbell</option>
          <option value="cali">Calisthenics · lichaamsgewicht</option>
          <option value="buik">Buikspieren · abs &amp; obliques</option>
        </select>
      </label>
      ${veld('spieren', 'Spieren', 'text', 'bv. Rug · schouders')}
      <div class="grid grid-cols-2 gap-gutter-md">
        ${veld('repsNormaal', 'Reps (normaal)', 'text', 'bv. 3 × 12')}
        ${veld('repsLicht', 'Reps (lichter)', 'text', 'bv. 3 × 8')}
      </div>
      ${veld('techniek', 'Techniek', 'text', 'Korte uitleg van de uitvoering')}
      ${veld('video', 'YouTube-link of id — leeg laten = automatisch zoeken op naam', 'url', 'Leeg = app zoekt zelf')}
      <label class="flex items-center gap-gutter-sm">
        <input id="oef-inroutine" name="inRoutine" type="checkbox" checked class="w-5 h-5 rounded border-outline-variant bg-surface-container-lowest text-primary focus:ring-primary" />
        <span class="font-body text-body-md text-on-surface">Opnemen in mijn trainingen (${CATEGORIE_LABEL.boven.split(' · ')[0]}/${CATEGORIE_LABEL.buik.split(' · ')[0]}-blok)</span>
      </label>
      <p id="oef-form-feedback" class="font-label text-label-sm text-on-surface-variant" hidden></p>
      <div class="flex items-center justify-end gap-gutter-sm">
        <button id="oef-annuleer" type="button" class="px-gutter-md py-gutter-sm rounded-md bg-surface-container-highest text-on-surface font-label text-label-lg">Annuleer</button>
        <button id="oef-opslaan" type="submit" class="px-gutter-lg py-gutter-sm rounded-md bg-primary text-on-primary font-label text-label-lg">Toevoegen</button>
      </div>
    </form>`;
}

// Dag-combinaties: hoe de app per focus-dag een sessie samenstelt (voorbeeld + rotatie-uitleg).
function dagCombinaties() {
  const focussen = [
    { focus: 'buik', naam: 'Buikdag' },
    { focus: 'cali', naam: 'Calisthenics-dag' },
    { focus: 'boven', naam: 'Kettlebell-dag' },
  ];
  const kaarten = focussen.map(({ focus, naam }) => {
    const s = genereerSessie(focus, 1, 'normaal');
    const b = s.blokken[0];
    const chips = b.refs
      .map((r) => OEFENINGEN[r]?.naam)
      .filter(Boolean)
      .map((n) => `<span class="inline-flex px-gutter-sm py-0.5 rounded-full bg-surface-container-high font-label text-label-sm text-on-surface-variant">${n}</span>`)
      .join('');
    return `
      <div class="bg-surface-container-low rounded-md p-gutter-md border border-outline-variant flex flex-col gap-gutter-sm">
        <div class="flex items-center justify-between gap-gutter-sm">
          <h3 class="font-title text-title-md text-on-surface">${naam}</h3>
          <span class="font-mono text-mono-sm text-primary tabular-nums shrink-0">${s.duurMin} min · ${b.rondes} rondes</span>
        </div>
        <p class="font-label text-label-sm text-on-surface-variant">${s.materiaal.join(' · ')}</p>
        <div class="flex flex-wrap gap-gutter-xs">${chips}</div>
      </div>`;
  }).join('');

  return `
    <section class="flex flex-col gap-gutter-sm">
      <button id="btn-combi" type="button" aria-expanded="${combiOpen}" class="flex items-center justify-between gap-gutter-sm w-full bg-surface-container rounded-lg px-gutter-lg py-gutter-md border border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <span class="flex items-center gap-gutter-sm">
          <span class="material-symbols-outlined text-title-md text-primary" aria-hidden="true">checklist</span>
          <span class="font-title text-title-md text-on-surface">Dag-combinaties</span>
        </span>
        <span class="material-symbols-outlined text-title-md text-on-surface-variant" aria-hidden="true">${combiOpen ? 'expand_less' : 'expand_more'}</span>
      </button>
      ${combiOpen ? `
        <div class="flex flex-col gap-gutter-sm">
          ${kaarten}
          <p class="font-body text-body-md text-on-surface-variant px-gutter-xs">Zo bouwt de app een trainingsdag op. De oefeningen <strong>roteren per dag</strong> binnen de categorie; met de knop <em>Zwaarder</em> in Training krijg je meer oefeningen en rondes. Rust-dagen zijn licht herstel.</p>
        </div>` : ''}
    </section>`;
}

function alleItems(state) {
  const ingebouwd = Object.entries(OEFENINGEN).map(([ref, oef]) => ({ key: ref, oef, categorie: categorieVan(ref), eigen: false }));
  const eigen = (state.eigenOefeningen || []).map((o) => ({ key: `eigen-${o.id}`, oef: o, categorie: o.categorie || 'boven', eigen: true, id: o.id }));
  return [...ingebouwd, ...eigen];
}

export function render(state) {
  const items = alleItems(state);
  const totaal = items.length;
  const zichtbaar = items.filter((it) => filter === 'alles' || it.categorie === filter);

  let inhoud;
  if (filter === 'alles') {
    inhoud = CATEGORIE_VOLGORDE.map((cat) => {
      const groep = items.filter((it) => it.categorie === cat);
      return `
        <section data-cat-section class="flex flex-col gap-gutter-sm">
          <h2 class="font-title text-title-md text-on-surface px-gutter-xs">${CATEGORIE_LABEL[cat]} <span class="text-on-surface-variant">(${groep.length})</span></h2>
          <div class="flex flex-col gap-gutter-md">${groep.map(kaart).join('')}</div>
        </section>`;
    }).join('');
  } else {
    inhoud = `<div class="flex flex-col gap-gutter-md">${zichtbaar.map(kaart).join('')}</div>`;
  }

  return `
    <section class="flex flex-col gap-gutter-md">
      <div class="flex flex-col gap-gutter-xs">
        <h1 class="font-headline text-headline-lg-mobile text-on-surface">Oefeningen</h1>
        <p class="font-body text-body-md text-on-surface-variant">Alle ${totaal} oefeningen die de app kent. Tik op een demo om de video te bekijken.</p>
      </div>
      <label class="relative flex items-center">
        <span class="material-symbols-outlined absolute left-gutter-md text-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">search</span>
        <input id="oef-zoek" type="search" value="${zoekterm}" placeholder="Zoek oefening of spier…" class="w-full bg-surface-container-lowest text-on-surface placeholder-outline border border-outline-variant rounded-md pl-10 pr-gutter-md py-gutter-sm font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
      </label>
      <p id="oef-geen-resultaat" class="font-body text-body-md text-on-surface-variant text-center" hidden>Geen oefening gevonden.</p>
    </section>

    <div class="flex items-center justify-between gap-gutter-sm flex-wrap">
      <div role="tablist" aria-label="Filter" class="flex items-center gap-gutter-sm flex-wrap">
        ${chip('alles', 'Alles', filter === 'alles')}
        ${chip('buik', 'Buik', filter === 'buik')}
        ${chip('cali', 'Cali', filter === 'cali')}
        ${chip('boven', 'KB', filter === 'boven')}
      </div>
      <button id="btn-oef-toevoegen" type="button" class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-sm shrink-0">
        <span class="material-symbols-outlined text-body-lg" aria-hidden="true">add</span>Toevoegen
      </button>
    </div>

    ${dagCombinaties()}

    ${toevoegenOpen ? toevoegForm() : ''}

    ${inhoud}`;
}

export function init(root, { state, rerender }) {
  root.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', async () => { filter = btn.getAttribute('data-filter'); await rerender(); });
  });

  // Zoeken — live filteren zonder her-render (behoudt focus).
  const zoekInput = root.querySelector('#oef-zoek');
  const geenResultaat = root.querySelector('#oef-geen-resultaat');
  const pasZoekToe = () => {
    const term = (zoekInput?.value || '').trim().toLowerCase();
    zoekterm = term;
    let zichtbaarCount = 0;
    root.querySelectorAll('[data-oef-card]').forEach((c) => {
      const match = !term || c.getAttribute('data-zoek').includes(term);
      c.hidden = !match;
      if (match) zichtbaarCount++;
    });
    root.querySelectorAll('[data-cat-section]').forEach((sec) => {
      const any = [...sec.querySelectorAll('[data-oef-card]')].some((c) => !c.hidden);
      sec.hidden = !any;
    });
    if (geenResultaat) geenResultaat.hidden = zichtbaarCount > 0;
  };
  zoekInput?.addEventListener('input', pasZoekToe);
  if (zoekterm) pasZoekToe();

  root.querySelector('#btn-combi')?.addEventListener('click', async () => {
    combiOpen = !combiOpen;
    await rerender();
  });

  root.querySelector('#btn-oef-toevoegen')?.addEventListener('click', async () => {
    toevoegenOpen = !toevoegenOpen;
    await rerender();
  });
  root.querySelector('#oef-annuleer')?.addEventListener('click', async () => {
    toevoegenOpen = false;
    await rerender();
  });

  root.querySelector('#oef-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const naam = f.naam.value.trim();
    if (!naam) { f.naam.focus(); return; }

    let videoId = parseYtId(f.video.value);
    const feedback = f.querySelector('#oef-form-feedback');
    const knop = f.querySelector('#oef-opslaan');

    // Geen handmatige link? Probeer automatisch te zoeken met de API-sleutel.
    if (!videoId) {
      const apiKey = state.instellingen?.youtubeApiKey;
      if (apiKey) {
        knop.disabled = true;
        knop.textContent = 'Video zoeken…';
        try {
          videoId = await zoekVideoId(naam, apiKey);
        } catch (err) {
          feedback.hidden = false;
          feedback.className = 'font-label text-label-sm text-warning';
          feedback.textContent = foutTekst(err.message) + ' Oefening wordt zonder video opgeslagen.';
        }
        knop.disabled = false;
        knop.textContent = 'Toevoegen';
      }
    }

    await voegEigenOefeningToe({
      naam,
      categorie: f.categorie.value,
      spieren: f.spieren.value.trim(),
      repsNormaal: f.repsNormaal.value.trim(),
      repsLicht: f.repsLicht.value.trim(),
      techniek: f.techniek.value.trim(),
      videoId,
      demo: 'core',
      inRoutine: f.inRoutine.checked,
    });
    toevoegenOpen = false;
    await rerender();
  });

  root.querySelectorAll('[data-delete-oef]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm('Deze eigen oefening verwijderen?')) return;
      await verwijderEigenOefening(Number(btn.getAttribute('data-delete-oef')));
      await rerender();
    });
  });
}
