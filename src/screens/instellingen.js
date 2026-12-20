// Instellingen — Fase 4: profiel bewerken, stappendoel, .ics-herinneringen,
// back-up export/import (incl. foto's) en lokale gegevens wissen.
import { formatGewicht, parseGewicht, toISO, datumLang } from '../data/model.js';
import { setInstelling, wisAlles } from '../data/db.js';
import { exporteerBackup, importeerBackup, maakEnDownloadIcs } from '../data/backup.js';

let profielBewerken = false;

export function render(state) {
  const i = state.instellingen;
  const doel = i.stappendoel ?? 10000;

  const profielKaart = profielBewerken
    ? `
      <form id="profiel-form" class="flex flex-col gap-gutter-md">
        <div class="grid grid-cols-2 gap-gutter-md">
          ${veld('leeftijd', 'Leeftijd', i.leeftijd ?? 37, 'numeric')}
          ${veld('lengteCm', 'Lengte (cm)', i.lengteCm ?? 187, 'numeric')}
          ${veld('startgewicht', 'Startgewicht (kg)', String(i.startgewicht ?? 95).replace('.', ','), 'decimal')}
          ${veld('conditie', 'Conditie', i.conditie ?? 'gemiddeld', 'text')}
          ${veld('streefMin', 'Streef min (kg)', i.streefMin ?? 85, 'numeric')}
          ${veld('streefMax', 'Streef max (kg)', i.streefMax ?? 90, 'numeric')}
        </div>
        <div class="flex items-center justify-end gap-gutter-sm">
          <button id="btn-profiel-annuleer" type="button" class="px-gutter-md py-gutter-sm rounded-md bg-surface-container-highest text-on-surface font-label text-label-lg">Annuleer</button>
          <button type="submit" class="px-gutter-lg py-gutter-sm rounded-md bg-primary text-on-primary font-label text-label-lg">Opslaan</button>
        </div>
      </form>`
    : `
      <div class="grid grid-cols-2 gap-gutter-md pt-gutter-xs">
        <div class="bg-surface-container-low rounded-md p-gutter-md border border-outline-variant">
          <span class="font-label text-label-sm text-on-surface-variant">Startgewicht</span>
          <p class="font-mono text-mono-sm text-on-surface tabular-nums">${formatGewicht(i.startgewicht)}</p>
        </div>
        <div class="bg-surface-container-low rounded-md p-gutter-md border border-outline-variant">
          <span class="font-label text-label-sm text-on-surface-variant">Streefbereik</span>
          <p class="font-mono text-mono-sm text-primary tabular-nums">${i.streefMin ?? 85} – ${i.streefMax ?? 90} kg</p>
        </div>
      </div>`;

  return `
    <h2 class="font-headline text-headline-lg-mobile text-on-surface">Instellingen</h2>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h3 class="font-title text-title-md text-on-surface">Persoonlijk profiel</h3>
          <p class="font-body text-body-md text-on-surface-variant">${i.leeftijd ?? 37} jaar · ${i.lengteCm ?? 187} cm · Conditie ${i.conditie ?? 'gemiddeld'}</p>
        </div>
        ${profielBewerken ? '<span class="material-symbols-outlined text-primary text-title-md" aria-hidden="true">edit</span>' : '<button id="btn-profiel-bewerk" type="button" aria-label="Profiel bewerken" class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest"><span class="material-symbols-outlined text-body-lg" aria-hidden="true">edit</span></button>'}
      </header>
      ${profielKaart}
    </article>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h3 class="font-title text-title-md text-on-surface">Dagdoel stappen</h3>
          <p class="font-body text-body-md text-on-surface-variant">Standaard 10.000 stappen per dag</p>
        </div>
        <span class="material-symbols-outlined text-on-surface-variant" aria-hidden="true">directions_walk</span>
      </header>
      <div class="flex items-center justify-between gap-gutter-md bg-surface-container-lowest rounded-md p-gutter-md border border-outline-variant">
        <button id="btn-goal-minus" type="button" aria-label="Stappendoel verlagen met 500" class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">remove</span>
        </button>
        <span id="step-goal-value" class="font-mono text-headline-md text-primary tabular-nums">${doel.toLocaleString('nl-NL')}</span>
        <button id="btn-goal-plus" type="button" aria-label="Stappendoel verhogen met 500" class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
        </button>
      </div>
    </article>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h3 class="font-title text-title-md text-on-surface">Trainingscyclus</h3>
          <p class="font-body text-body-md text-on-surface-variant">Dag 1 van het 14-daagse schema begint op deze datum.</p>
        </div>
        <span class="material-symbols-outlined text-primary" aria-hidden="true">calendar_month</span>
      </header>
      <label class="flex flex-col gap-gutter-xs">
        <span class="font-label text-label-sm text-on-surface-variant">Startdatum (dag 1)</span>
        <input id="input-cyclus-start" type="date" value="${i.cyclusStart || ''}" class="w-full bg-surface-container-lowest text-on-surface border border-outline-variant rounded-md px-gutter-md py-gutter-sm font-mono text-mono-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
      </label>
      <div class="flex items-center justify-between gap-gutter-sm flex-wrap">
        <span class="font-label text-label-sm text-on-surface-variant">Vandaag: dag ${state.cyclusDag} van ${state.cyclusLengte}${i.cyclusStart ? ` · start ${datumLang(i.cyclusStart)}` : ''}</span>
        <button id="btn-cyclus-morgen" type="button" class="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest active:scale-95 transition-colors font-label text-label-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">calendar_add_on</span>Start morgen
        </button>
      </div>
    </article>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h3 class="font-title text-title-md text-on-surface">Herinneringen (iPhone-agenda)</h3>
          <p class="font-body text-body-md text-on-surface-variant">Dagelijks 20:00 (gewicht &amp; stappen) + maandelijks foto</p>
        </div>
        <span class="material-symbols-outlined text-primary" aria-hidden="true">event</span>
      </header>
      <footer class="flex flex-col gap-gutter-sm">
        <button id="btn-ics" type="button" class="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors duration-state-change rounded-md px-gutter-lg py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">calendar_add_on</span>
          <span id="ics-label" class="font-label text-label-lg">Agenda-afspraken (.ics) maken</span>
        </button>
        <p class="font-label text-label-sm text-outline">Open het .ics-bestand om de afspraken aan je iPhone-agenda toe te voegen.</p>
      </footer>
    </article>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h3 class="font-title text-title-md text-on-surface">Video's automatisch ophalen</h3>
          <p class="font-body text-body-md text-on-surface-variant">Plak een gratis YouTube Data API-sleutel. Daarna haalt de app bij nieuwe oefeningen zelf een demo-video op.</p>
        </div>
        <span class="material-symbols-outlined text-primary" aria-hidden="true">smart_display</span>
      </header>
      <label class="flex flex-col gap-gutter-xs">
        <span class="font-label text-label-sm text-on-surface-variant">YouTube API-sleutel</span>
        <div class="relative flex items-center">
          <input id="input-yt-key" type="password" value="${i.youtubeApiKey ? i.youtubeApiKey : ''}" placeholder="AIza…" autocomplete="off" autocapitalize="off" spellcheck="false" class="w-full bg-surface-container-lowest text-on-surface placeholder-outline border border-outline-variant rounded-md pl-gutter-md pr-11 py-gutter-sm font-mono text-mono-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
          <button id="btn-yt-key-toon" type="button" aria-label="Sleutel tonen" class="absolute right-gutter-sm inline-flex items-center justify-center w-8 h-8 rounded-full text-on-surface-variant hover:text-on-surface">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">visibility</span>
          </button>
        </div>
      </label>
      <div class="flex items-center justify-between gap-gutter-sm">
        <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer" class="font-label text-label-sm text-primary">Sleutel aanmaken ↗</a>
        <div class="flex items-center gap-gutter-sm">
          <span id="yt-key-feedback" class="font-label text-label-sm text-success" hidden>Opgeslagen</span>
          <button id="btn-yt-key" type="button" class="px-gutter-md py-gutter-sm rounded-md bg-primary text-on-primary font-label text-label-lg">Opslaan</button>
        </div>
      </div>
    </article>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h3 class="font-title text-title-md text-on-surface">Back-up &amp; lokale opslag</h3>
          <p class="font-body text-body-md text-on-surface-variant">Alles staat lokaal in IndexedDB. Maak regelmatig een back-up inclusief foto's.</p>
        </div>
        <span class="material-symbols-outlined text-on-surface-variant" aria-hidden="true">storage</span>
      </header>
      <footer class="grid grid-cols-2 gap-gutter-sm">
        <button id="btn-export" type="button" class="inline-flex items-center justify-center gap-gutter-xs bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest rounded-md px-gutter-md py-gutter-md">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">upload</span>
          <span class="font-label text-label-lg">Exporteer</span>
        </button>
        <button id="btn-import" type="button" class="inline-flex items-center justify-center gap-gutter-xs bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest rounded-md px-gutter-md py-gutter-md">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">download</span>
          <span class="font-label text-label-lg">Importeer</span>
        </button>
      </footer>
      <p id="backup-feedback" class="font-label text-label-sm text-success" hidden></p>
      <input id="input-import" type="file" accept="application/json,.json" class="hidden" />
    </article>

    <div class="pt-gutter-sm">
      <button id="btn-wis-data" type="button" class="w-full inline-flex items-center justify-center gap-gutter-sm bg-error-container text-on-error-container rounded-md px-gutter-lg py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">delete_forever</span>
        <span class="font-label text-label-lg">Lokale gegevens wissen</span>
      </button>
    </div>`;
}

function veld(key, label, waarde, mode) {
  return `
    <label class="flex flex-col gap-gutter-xs">
      <span class="font-label text-label-sm text-on-surface-variant">${label}</span>
      <input name="${key}" type="text" inputmode="${mode}" value="${waarde}" class="w-full bg-surface-container-lowest text-on-surface border border-outline-variant rounded-md px-gutter-md py-gutter-sm font-mono text-mono-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
    </label>`;
}

export function init(root, { state, rerender }) {
  // Profiel bewerken
  root.querySelector('#btn-profiel-bewerk')?.addEventListener('click', async () => {
    profielBewerken = true;
    await rerender();
  });
  root.querySelector('#btn-profiel-annuleer')?.addEventListener('click', async () => {
    profielBewerken = false;
    await rerender();
  });
  root.querySelector('#profiel-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const getal = (v) => { const n = parseInt(String(v).replace(/\D/g, ''), 10); return isNaN(n) ? undefined : n; };
    const updates = {
      leeftijd: getal(f.leeftijd.value),
      lengteCm: getal(f.lengteCm.value),
      startgewicht: parseGewicht(f.startgewicht.value),
      conditie: f.conditie.value.trim() || 'gemiddeld',
      streefMin: getal(f.streefMin.value),
      streefMax: getal(f.streefMax.value),
    };
    for (const [k, v] of Object.entries(updates)) if (v !== undefined && v !== null) await setInstelling(k, v);
    profielBewerken = false;
    await rerender();
  });

  // Stappendoel
  let goal = state.instellingen.stappendoel ?? 10000;
  const goalEl = root.querySelector('#step-goal-value');
  let opslaanTimer = null;
  const toonEnBewaar = () => {
    goalEl.textContent = goal.toLocaleString('nl-NL');
    clearTimeout(opslaanTimer);
    opslaanTimer = setTimeout(async () => { await setInstelling('stappendoel', goal); await rerender(); }, 500);
  };
  root.querySelector('#btn-goal-minus')?.addEventListener('click', () => { goal = Math.max(2000, goal - 500); toonEnBewaar(); });
  root.querySelector('#btn-goal-plus')?.addEventListener('click', () => { goal = Math.min(30000, goal + 500); toonEnBewaar(); });

  // Trainingscyclus — startdatum
  const cyclusInput = root.querySelector('#input-cyclus-start');
  cyclusInput?.addEventListener('change', async () => {
    if (!cyclusInput.value) return;
    await setInstelling('cyclusStart', cyclusInput.value);
    await rerender();
  });
  root.querySelector('#btn-cyclus-morgen')?.addEventListener('click', async () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    await setInstelling('cyclusStart', toISO(d));
    await rerender();
  });

  // .ics
  const icsLabel = root.querySelector('#ics-label');
  root.querySelector('#btn-ics')?.addEventListener('click', () => {
    maakEnDownloadIcs();
    icsLabel.textContent = '.ics gedownload — open om toe te voegen';
    setTimeout(() => (icsLabel.textContent = 'Agenda-afspraken (.ics) maken'), 3000);
  });

  // YouTube API-sleutel
  const ytKeyInput = root.querySelector('#input-yt-key');
  const ytKeyFb = root.querySelector('#yt-key-feedback');
  root.querySelector('#btn-yt-key-toon')?.addEventListener('click', (e) => {
    const toon = ytKeyInput.type === 'password';
    ytKeyInput.type = toon ? 'text' : 'password';
    e.currentTarget.querySelector('.material-symbols-outlined').textContent = toon ? 'visibility_off' : 'visibility';
  });
  root.querySelector('#btn-yt-key')?.addEventListener('click', async () => {
    await setInstelling('youtubeApiKey', ytKeyInput.value.trim());
    ytKeyFb.hidden = false;
    setTimeout(() => (ytKeyFb.hidden = true), 2000);
  });

  // Back-up
  const feedback = root.querySelector('#backup-feedback');
  const toonFeedback = (tekst, fout = false) => {
    feedback.textContent = tekst;
    feedback.className = `font-label text-label-sm ${fout ? 'text-error' : 'text-success'}`;
    feedback.hidden = false;
  };
  root.querySelector('#btn-export')?.addEventListener('click', async () => {
    try {
      const r = await exporteerBackup();
      toonFeedback(`Back-up gemaakt: ${r.dagen} dagen, ${r.fotos} foto's.`);
    } catch (err) {
      toonFeedback('Export mislukt: ' + err.message, true);
    }
  });
  const inputImport = root.querySelector('#input-import');
  root.querySelector('#btn-import')?.addEventListener('click', () => inputImport.click());
  inputImport?.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!confirm('Back-up importeren? Je huidige lokale gegevens worden overschreven.')) return;
    try {
      const r = await importeerBackup(file);
      toonFeedback(`Back-up hersteld: ${r.dagen} dagen, ${r.fotos} foto's.`);
      await rerender();
    } catch (err) {
      toonFeedback('Import mislukt: ' + err.message, true);
    }
  });

  // Data wissen
  root.querySelector('#btn-wis-data')?.addEventListener('click', async () => {
    if (!confirm('Weet je het zeker? Alle lokale gegevens (metingen, instellingen, foto’s) worden gewist. Maak eerst een back-up.')) return;
    await wisAlles();
    profielBewerken = false;
    await rerender();
  });
}
