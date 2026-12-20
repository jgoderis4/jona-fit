// Fotodagboek — Fase 3: foto's lokaal in IndexedDB (blobs), vergelijken en verwijderen.
// Privacy: foto's kunnen achter een pincode-slot (lokaal, hash opgeslagen).
import { voegFotoToe, getAlleFotos, verwijderFoto, setInstelling } from '../data/db.js';
import { formatGewicht, datumLang, vandaagISO } from '../data/model.js';

// Selectie voor vergelijken (max 2 id's) en bijgehouden object-URL's.
let selectie = [];
let objectUrls = [];
// Ontgrendeld voor deze sessie (reset bij herladen van de app).
let ontgrendeld = false;
// Inline formulieren zichtbaar?
let pinFormOpen = false;   // pincode instellen
let pinUitOpen = false;    // pincode uitzetten (vraagt huidige code)

function revokeUrls() {
  objectUrls.forEach((u) => URL.revokeObjectURL(u));
  objectUrls = [];
}
function urlVoor(blob) {
  const u = URL.createObjectURL(blob);
  objectUrls.push(u);
  return u;
}

// SHA-256 hash van de pincode — zo staat de code nooit als platte tekst opgeslagen.
async function hashPin(pin) {
  const data = new TextEncoder().encode(String(pin));
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function render() {
  return `<div id="foto-root" class="flex flex-col gap-gutter-lg"></div>`;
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

// --- Pincode-slot schermen -------------------------------------------------
function slotScherm() {
  return `
    <section aria-label="Foto's vergrendeld" class="flex flex-col items-center gap-gutter-md py-gutter-lg text-center">
      <span class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-container-high text-primary">
        <span class="material-symbols-outlined" style="font-size:36px" aria-hidden="true">lock</span>
      </span>
      <div class="flex flex-col gap-gutter-xs">
        <h2 class="font-headline text-headline-lg-mobile text-on-surface">Foto's beveiligd</h2>
        <p class="font-body text-body-md text-on-surface-variant">Voer je pincode in om je foto's te bekijken.</p>
      </div>
      <input id="pin-invoer" type="password" inputmode="numeric" autocomplete="off" maxlength="12"
        class="w-40 text-center tracking-[0.5em] bg-surface-container-high text-on-surface border border-outline-variant rounded-md px-gutter-md py-gutter-sm font-mono text-title-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
      <p id="pin-fout" class="font-label text-label-sm text-error hidden">Onjuiste pincode. Probeer opnieuw.</p>
      <button id="pin-ontgrendel" type="button" class="inline-flex items-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors rounded-md px-gutter-lg py-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">lock_open</span>
        <span class="font-label text-label-lg">Ontgrendelen</span>
      </button>
    </section>`;
}

function normaleUI(heeftPin) {
  const slotKnoppen = heeftPin
    ? `<button id="btn-vergrendel" type="button" class="inline-flex items-center gap-gutter-xs bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest active:scale-95 transition-colors rounded-full px-gutter-md py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
         <span class="material-symbols-outlined text-body-lg" aria-hidden="true">lock</span>
         <span class="font-label text-label-sm">Vergrendelen</span>
       </button>
       <button id="btn-pin-uit" type="button" class="inline-flex items-center gap-gutter-xs text-on-surface-variant hover:text-error active:scale-95 transition-colors rounded-full px-gutter-sm py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
         <span class="material-symbols-outlined text-body-lg" aria-hidden="true">lock_reset</span>
         <span class="font-label text-label-sm">Pincode uitzetten</span>
       </button>`
    : `<button id="btn-pin-aan" type="button" class="inline-flex items-center gap-gutter-xs bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest active:scale-95 transition-colors rounded-full px-gutter-md py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
         <span class="material-symbols-outlined text-body-lg" aria-hidden="true">lock</span>
         <span class="font-label text-label-sm">Beveilig met pincode</span>
       </button>`;

  const pinForm = pinFormOpen ? `
    <div class="bg-surface-container rounded-lg p-gutter-md border border-primary flex flex-col gap-gutter-sm">
      <p class="font-label text-label-lg text-on-surface">Kies een pincode (min. 4 cijfers)</p>
      <div class="grid grid-cols-2 gap-gutter-sm">
        <input id="pin-nieuw" type="password" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="Pincode"
          class="bg-surface-container-high text-on-surface border border-outline-variant rounded-md px-gutter-md py-gutter-sm font-mono text-body-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
        <input id="pin-herhaal" type="password" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="Herhaal"
          class="bg-surface-container-high text-on-surface border border-outline-variant rounded-md px-gutter-md py-gutter-sm font-mono text-body-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
      </div>
      <p id="pin-set-fout" class="font-label text-label-sm text-error hidden"></p>
      <div class="flex items-center gap-gutter-sm justify-end">
        <button id="btn-pin-annuleer" type="button" class="font-label text-label-sm text-on-surface-variant px-gutter-md py-1.5">Annuleren</button>
        <button id="btn-pin-opslaan" type="button" class="inline-flex items-center gap-gutter-xs bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors rounded-md px-gutter-md py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="font-label text-label-sm">Pincode instellen</span>
        </button>
      </div>
    </div>` : '';

  const pinUitForm = pinUitOpen ? `
    <div class="bg-surface-container rounded-lg p-gutter-md border border-outline-variant flex flex-col gap-gutter-sm">
      <p class="font-label text-label-lg text-on-surface">Pincode uitzetten — voer je huidige code in</p>
      <input id="pin-uit-invoer" type="password" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="Huidige pincode"
        class="bg-surface-container-high text-on-surface border border-outline-variant rounded-md px-gutter-md py-gutter-sm font-mono text-body-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" />
      <p id="pin-uit-fout" class="font-label text-label-sm text-error hidden">Onjuiste pincode.</p>
      <div class="flex items-center gap-gutter-sm justify-end">
        <button id="btn-pin-uit-annuleer" type="button" class="font-label text-label-sm text-on-surface-variant px-gutter-md py-1.5">Annuleren</button>
        <button id="btn-pin-uit-bevestig" type="button" class="inline-flex items-center gap-gutter-xs bg-error text-on-error hover:opacity-90 active:scale-95 transition-colors rounded-md px-gutter-md py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="font-label text-label-sm">Beveiliging uitzetten</span>
        </button>
      </div>
    </div>` : '';

  const beveiligdHint = heeftPin && !pinFormOpen && !pinUitOpen
    ? `<p class="flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant"><span class="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">lock</span>Je foto's zijn beveiligd met een pincode.</p>`
    : '';

  return `
    <section aria-label="Progressiefoto toevoegen" class="flex flex-col gap-gutter-md">
      <div class="flex items-start justify-between gap-gutter-sm">
        <div class="flex flex-col gap-gutter-xs">
          <h2 class="font-headline text-headline-lg-mobile text-on-surface">Fotodagboek</h2>
          <p class="font-body text-body-md text-on-surface-variant">Foto's blijven lokaal op je toestel en worden gekoppeld aan je daggewicht.</p>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-gutter-sm">${slotKnoppen}</div>
      ${beveiligdHint}
      ${pinForm}
      ${pinUitForm}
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

export function init(root, { state }) {
  const wortel = root.querySelector('#foto-root');
  // Huidige pincode-hash dynamisch uit de status lezen (verandert bij instellen/uitzetten).
  const huidigePin = () => state.instellingen?.fotoPincode || null;

  // Hertekent het hele scherm op basis van slot-status.
  function toon() {
    if (huidigePin() && !ontgrendeld) {
      wortel.innerHTML = slotScherm();
      wireSlot();
    } else {
      wortel.innerHTML = normaleUI(!!huidigePin());
      wireNormaal();
    }
  }

  // --- Slotscherm (pincode invoeren) ---
  function wireSlot() {
    const invoer = wortel.querySelector('#pin-invoer');
    const fout = wortel.querySelector('#pin-fout');
    const probeer = async () => {
      const ingevoerd = invoer.value.trim();
      if (!ingevoerd) return;
      if ((await hashPin(ingevoerd)) === huidigePin()) {
        ontgrendeld = true;
        toon();
      } else {
        fout.classList.remove('hidden');
        invoer.value = '';
        invoer.focus();
      }
    };
    wortel.querySelector('#pin-ontgrendel')?.addEventListener('click', probeer);
    invoer?.addEventListener('keydown', (e) => { if (e.key === 'Enter') probeer(); });
    invoer?.focus();
  }

  // --- Normaal scherm (foto's + slotbeheer) ---
  function wireNormaal() {
    const inhoud = wortel.querySelector('#foto-inhoud');
    const inputCamera = wortel.querySelector('#input-foto-camera');
    const inputGalerij = wortel.querySelector('#input-foto-galerij');

    wortel.querySelector('#btn-foto-camera')?.addEventListener('click', () => inputCamera.click());
    wortel.querySelector('#btn-foto-galerij')?.addEventListener('click', () => inputGalerij.click());

    // Slotbeheer
    wortel.querySelector('#btn-vergrendel')?.addEventListener('click', () => { ontgrendeld = false; toon(); });
    wortel.querySelector('#btn-pin-aan')?.addEventListener('click', () => { pinFormOpen = true; pinUitOpen = false; toon(); });
    wortel.querySelector('#btn-pin-annuleer')?.addEventListener('click', () => { pinFormOpen = false; toon(); });
    wortel.querySelector('#btn-pin-opslaan')?.addEventListener('click', async () => {
      const a = wortel.querySelector('#pin-nieuw').value.trim();
      const b = wortel.querySelector('#pin-herhaal').value.trim();
      const fout = wortel.querySelector('#pin-set-fout');
      const toonFout = (t) => { fout.textContent = t; fout.classList.remove('hidden'); };
      if (!/^\d{4,}$/.test(a)) return toonFout('Gebruik minstens 4 cijfers.');
      if (a !== b) return toonFout('De twee pincodes zijn niet gelijk.');
      const hash = await hashPin(a);
      await setInstelling('fotoPincode', hash);
      state.instellingen.fotoPincode = hash;
      pinFormOpen = false;
      ontgrendeld = true; // blijf in het fotodagboek; de code wordt pas de volgende keer gevraagd
      toon();
    });

    // Pincode uitzetten — inline (geen prompt, werkt ook in de geïnstalleerde PWA)
    wortel.querySelector('#btn-pin-uit')?.addEventListener('click', () => { pinUitOpen = true; pinFormOpen = false; toon(); });
    wortel.querySelector('#btn-pin-uit-annuleer')?.addEventListener('click', () => { pinUitOpen = false; toon(); });
    {
      const uitInvoer = wortel.querySelector('#pin-uit-invoer');
      const uitFout = wortel.querySelector('#pin-uit-fout');
      const bevestigUit = async () => {
        const ingevoerd = (uitInvoer?.value || '').trim();
        if (!ingevoerd) return;
        if ((await hashPin(ingevoerd)) !== huidigePin()) {
          uitFout?.classList.remove('hidden');
          uitInvoer.value = '';
          uitInvoer.focus();
          return;
        }
        await setInstelling('fotoPincode', null);
        state.instellingen.fotoPincode = null;
        pinUitOpen = false;
        toon();
      };
      wortel.querySelector('#btn-pin-uit-bevestig')?.addEventListener('click', bevestigUit);
      uitInvoer?.addEventListener('keydown', (e) => { if (e.key === 'Enter') bevestigUit(); });
    }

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

  toon();
}
