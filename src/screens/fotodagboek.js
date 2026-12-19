// Fotodagboek — Fase 3: foto's lokaal in IndexedDB (blobs), vergelijken en verwijderen.
import { voegFotoToe, getAlleFotos, verwijderFoto } from '../data/db.js';
import { formatGewicht, datumLang, vandaagISO } from '../data/model.js';

// Selectie voor vergelijken (max 2 id's) en bijgehouden object-URL's.
let selectie = [];
let objectUrls = [];

function revokeUrls() {
  objectUrls.forEach((u) => URL.revokeObjectURL(u));
  objectUrls = [];
}
function urlVoor(blob) {
  const u = URL.createObjectURL(blob);
  objectUrls.push(u);
  return u;
}

export function render() {
  return `
    <section aria-label="Progressiefoto toevoegen" class="flex flex-col gap-gutter-md">
      <div class="flex flex-col gap-gutter-xs">
        <h2 class="font-headline text-headline-lg-mobile text-on-surface">Fotodagboek</h2>
        <p class="font-body text-body-md text-on-surface-variant">Foto's blijven lokaal op je toestel en worden gekoppeld aan je daggewicht.</p>
      </div>
      <div class="grid grid-cols-2 gap-gutter-md">
        <button id="btn-foto-camera" type="button" class="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors duration-state-change rounded-md px-gutter-md py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">photo_camera</span>
          <span class="font-label text-label-lg">Foto maken</span>
        </button>
        <button id="btn-foto-galerij" type="button" class="inline-flex items-center justify-center gap-gutter-sm bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest active:scale-95 transition-colors duration-state-change rounded-md px-gutter-md py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">add_photo_alternate</span>
          <span class="font-label text-label-lg">Filmrol</span>
        </button>
      </div>
      <input id="input-foto-camera" type="file" accept="image/*" capture="user" class="hidden" />
      <input id="input-foto-galerij" type="file" accept="image/*" class="hidden" />
    </section>

    <div id="foto-inhoud" class="flex flex-col gap-gutter-lg">
      <div class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant text-center">
        <p class="font-body text-body-md text-on-surface-variant">Foto's laden…</p>
      </div>
    </div>`;
}

function vergelijkBlok(fotos) {
  if (fotos.length < 2) {
    return `<article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant text-center">
      <p class="font-body text-body-md text-on-surface-variant">Voeg minstens 2 foto's toe om te vergelijken.</p>
    </article>`;
  }
  // Gekozen 2, anders standaard oudste + nieuwste.
  let gekozen = selectie.map((id) => fotos.find((f) => f.id === id)).filter(Boolean);
  if (gekozen.length !== 2) gekozen = [fotos[0], fotos[fotos.length - 1]];
  const [a, b] = [...gekozen].sort((x, y) => (x.datum < y.datum ? -1 : 1));
  const delta = a.gewichtKg != null && b.gewichtKg != null ? Math.round((b.gewichtKg - a.gewichtKg) * 10) / 10 : null;
  const deltaTekst = delta != null ? `${delta > 0 ? '+' : delta < 0 ? '-' : ''}${Math.abs(delta).toLocaleString('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kg` : '—';
  const deltaCls = delta != null && delta <= 0 ? 'bg-success-container text-on-success-container' : 'bg-warning-container text-on-warning-container';

  const tegel = (f, highlight) => `
    <div class="flex flex-col gap-gutter-xs">
      <div class="aspect-[3/4] w-full rounded-md overflow-hidden bg-surface-container-lowest border ${highlight ? 'border-primary' : 'border-outline-variant'}">
        <img src="${urlVoor(f.blob)}" alt="Progressiefoto ${datumLang(f.datum)}" class="w-full h-full object-cover" />
      </div>
      <div class="flex items-center justify-between">
        <span class="font-label text-label-sm ${highlight ? 'text-primary' : 'text-on-surface'}">${datumLang(f.datum)}</span>
        <span class="font-mono text-mono-sm ${highlight ? 'text-primary' : 'text-on-surface-variant'} tabular-nums">${f.gewichtKg != null ? formatGewicht(f.gewichtKg) : '—'}</span>
      </div>
    </div>`;

  return `<article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
    <header class="flex items-center justify-between gap-gutter-sm">
      <div>
        <h3 class="font-title text-title-md text-on-surface">Naast elkaar vergelijken</h3>
        <p class="font-body text-body-md text-on-surface-variant">${selectie.length === 2 ? 'Jouw selectie' : 'Oudste vs. nieuwste'}</p>
      </div>
      <span class="inline-flex items-center px-gutter-sm py-0.5 rounded-full ${deltaCls} font-mono text-mono-sm tabular-nums">${deltaTekst}</span>
    </header>
    <div class="grid grid-cols-2 gap-gutter-md">${tegel(a, false)}${tegel(b, true)}</div>
  </article>`;
}

function archiefBlok(fotos) {
  const nieuwsteEerst = [...fotos].reverse();
  const rijen = nieuwsteEerst.map((f) => {
    const gekozen = selectie.includes(f.id);
    return `
      <div class="bg-surface-container-low rounded-lg p-gutter-md border ${gekozen ? 'border-primary' : 'border-outline-variant'} flex items-center justify-between gap-gutter-md">
        <button type="button" data-select="${f.id}" class="flex items-center gap-gutter-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md" aria-pressed="${gekozen}">
          <img src="${urlVoor(f.blob)}" alt="Miniatuur ${datumLang(f.datum)}" class="w-12 h-16 rounded-sm object-cover bg-surface-container-lowest" />
          <div class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-lg text-on-surface">${datumLang(f.datum)}</span>
            <span class="font-mono text-mono-sm ${gekozen ? 'text-primary' : 'text-on-surface-variant'} tabular-nums">${f.gewichtKg != null ? formatGewicht(f.gewichtKg) : '—'}${f.label ? ' · ' + f.label : ''}</span>
          </div>
        </button>
        <div class="flex items-center gap-gutter-xs">
          ${gekozen ? '<span class="font-label text-label-sm text-primary">In vergelijk</span>' : ''}
          <button data-delete="${f.id}" type="button" aria-label="Foto verwijderen" class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high text-on-surface hover:bg-error-container hover:text-on-error-container transition-colors duration-state-change">
            <span class="material-symbols-outlined text-body-lg" aria-hidden="true">delete</span>
          </button>
        </div>
      </div>`;
  }).join('');

  return `<section aria-label="Opgeslagen foto's" class="flex flex-col gap-gutter-sm">
    <div class="flex items-center justify-between px-gutter-xs">
      <h3 class="font-title text-title-md text-on-surface">Lokaal archief (${fotos.length})</h3>
      <span class="font-label text-label-sm text-on-surface-variant">Tik op een foto om te vergelijken</span>
    </div>
    <div class="flex flex-col gap-gutter-sm">${rijen}</div>
  </section>`;
}

export function init(root, { state }) {
  const inhoud = root.querySelector('#foto-inhoud');
  const inputCamera = root.querySelector('#input-foto-camera');
  const inputGalerij = root.querySelector('#input-foto-galerij');

  root.querySelector('#btn-foto-camera')?.addEventListener('click', () => inputCamera.click());
  root.querySelector('#btn-foto-galerij')?.addEventListener('click', () => inputGalerij.click());

  const opslaan = async (file) => {
    if (!file) return;
    const fotos = await getAlleFotos();
    const label = fotos.length === 0 ? 'Startmeting' : 'Voorzijde';
    const gewichtKg = state.vandaag?.gewichtKg ?? state.laatsteGewicht ?? null;
    await voegFotoToe({ datum: vandaagISO(), blob: file, gewichtKg, label });
    await laadFotos();
  };
  inputCamera?.addEventListener('change', (e) => opslaan(e.target.files[0]));
  inputGalerij?.addEventListener('change', (e) => opslaan(e.target.files[0]));

  async function laadFotos() {
    const fotos = await getAlleFotos();
    revokeUrls();
    if (fotos.length === 0) {
      inhoud.innerHTML = `<article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant text-center flex flex-col gap-gutter-xs">
        <span class="material-symbols-outlined text-primary" style="font-size:40px" aria-hidden="true">add_a_photo</span>
        <p class="font-body text-body-md text-on-surface-variant">Nog geen foto's. Maak je eerste progressiefoto.</p>
      </article>`;
      return;
    }
    // Ongeldige selectie-id's opruimen
    selectie = selectie.filter((id) => fotos.some((f) => f.id === id));
    inhoud.innerHTML = vergelijkBlok(fotos) + archiefBlok(fotos);

    inhoud.querySelectorAll('[data-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-select'));
        if (selectie.includes(id)) selectie = selectie.filter((x) => x !== id);
        else { selectie.push(id); if (selectie.length > 2) selectie.shift(); }
        laadFotos();
      });
    });
    inhoud.querySelectorAll('[data-delete]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!confirm('Deze foto verwijderen?')) return;
        await verwijderFoto(Number(btn.getAttribute('data-delete')));
        await laadFotos();
      });
    });
  }

  laadFotos();
}
