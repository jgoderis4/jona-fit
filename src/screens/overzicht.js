// Overzicht (home) — Fase 1: gekoppeld aan IndexedDB (echte opslag).
import {
  vandaagISO, dagLabel, formatGewicht, formatStappen,
  parseGewicht, parseStappen, cyclusDag,
} from '../data/model.js';
import { patchDag, verwijderDag, setInstelling } from '../data/db.js';
import { sessieMetOverride, sessieFocus, OEFENINGEN, categorieVan, CATEGORIE_LABEL, CATEGORIE_VOLGORDE } from '../data/trainingen.js';

// Welke dag wordt in het formulier bewerkt (null = vandaag).
let bewerkDatum = null;
let kalenderSelectie = null; // gekozen dag in de kalender (null = vandaag)
let samenstellenOpen = false; // compose-paneel open
let samenstellingKeuze = []; // gekozen oefeningen bij zelf samenstellen

function formatDelta(delta) {
  if (delta == null) return null;
  const afgerond = Math.round(delta * 10) / 10;
  const teken = afgerond > 0 ? '+' : afgerond < 0 ? '-' : '';
  const waarde = Math.abs(afgerond).toLocaleString('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const positief = afgerond <= 0; // afvallen = goed
  return {
    tekst: `${teken}${waarde} kg`,
    cls: positief ? 'bg-success-container text-on-success-container' : 'bg-warning-container text-on-warning-container',
  };
}

function doelVoortgang(state) {
  const start = state.instellingen.startgewicht;
  const doel = state.instellingen.streefMax ?? 90;
  const huidig = state.laatsteGewicht ?? start;
  if (start == null || start <= doel) return '';
  const totaal = start - doel;
  const geboekt = Math.max(0, Math.min(totaal, start - huidig));
  const pct = Math.round((geboekt / totaal) * 100);
  const bereikt = huidig <= doel;
  const teGaan = Math.max(0, Math.round((huidig - doel) * 10) / 10).toLocaleString('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return `
    <div class="flex flex-col gap-gutter-xs">
      <div class="flex items-center justify-between">
        <span class="font-label text-label-sm text-on-surface-variant">Doelvoortgang</span>
        <span class="font-mono text-mono-sm text-primary tabular-nums">${bereikt ? 'Doel bereikt 🎉' : pct + '%'}</span>
      </div>
      <div class="w-full h-2.5 bg-surface-container-lowest rounded-full overflow-hidden">
        <div class="h-full bg-primary rounded-full transition-all duration-surface-enter" style="width: ${pct}%;"></div>
      </div>
      ${bereikt ? '' : `<span class="font-label text-label-sm text-outline tabular-nums">Nog ${teGaan} kg tot ${doel} kg</span>`}
    </div>`;
}

const MAAND_KORT2 = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

const MIJLPALEN = [
  { icon: 'local_fire_department', label: '7 dagen streak', check: (s) => s.streak >= 7 },
  { icon: 'local_fire_department', label: '14 dagen streak', check: (s) => s.streak >= 14 },
  { icon: 'local_fire_department', label: '30 dagen streak', check: (s) => s.streak >= 30 },
  { icon: 'fitness_center', label: '10 trainingen', check: (s) => s.aantalVoltooid >= 10 },
  { icon: 'fitness_center', label: '25 trainingen', check: (s) => s.aantalVoltooid >= 25 },
  { icon: 'fitness_center', label: '50 trainingen', check: (s) => s.aantalVoltooid >= 50 },
  { icon: 'monitor_weight', label: '-1 kg', check: (s) => s.verloren >= 1 },
  { icon: 'monitor_weight', label: '-2,5 kg', check: (s) => s.verloren >= 2.5 },
  { icon: 'monitor_weight', label: '-5 kg', check: (s) => s.verloren >= 5 },
  { icon: 'photo_camera', label: '1e foto', check: (s) => s.fotosAantal >= 1 },
];

function mijlpalen(state) {
  const items = MIJLPALEN.map((m) => ({ ...m, behaald: m.check(state) }));
  const behaald = items.filter((m) => m.behaald).length;
  const cellen = items.map((m) => `
    <div class="flex flex-col items-center gap-gutter-xs text-center ${m.behaald ? '' : 'opacity-40'}">
      <span class="inline-flex items-center justify-center w-11 h-11 rounded-full ${m.behaald ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'}">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">${m.icon}</span>
      </span>
      <span class="font-label text-label-sm ${m.behaald ? 'text-on-surface' : 'text-outline'}">${m.label}</span>
    </div>`).join('');
  return `
    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <h2 class="font-title text-title-md text-on-surface">Mijlpalen</h2>
        <span class="font-mono text-mono-sm text-primary tabular-nums">${behaald}/${items.length}</span>
      </header>
      <div class="grid grid-cols-4 gap-gutter-md">${cellen}</div>
    </article>`;
}

function weegTrend(state) {
  const r = state.reeksGewicht;
  if (r.length < 2) return '';
  const eerste = r[0], laatste = r[r.length - 1];
  const dagen = Math.round((new Date(laatste.datum) - new Date(eerste.datum)) / 86400000);
  if (dagen < 3) return '';
  const perWeek = ((laatste.kg - eerste.kg) / dagen) * 7;
  const streefMax = state.instellingen.streefMax ?? 90;
  const fmt = (n) => (Math.round(n * 10) / 10).toLocaleString('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  let tekst;
  if (perWeek <= -0.05) {
    if (laatste.kg > streefMax) {
      const weken = (laatste.kg - streefMax) / -perWeek;
      const doel = new Date(laatste.datum);
      doel.setDate(doel.getDate() + Math.round(weken * 7));
      tekst = `Tempo ${fmt(perWeek)} kg/week · doel rond ${doel.getDate()} ${MAAND_KORT2[doel.getMonth()]} ${doel.getFullYear()}`;
    } else {
      tekst = `Tempo ${fmt(perWeek)} kg/week · doel bereikt 🎉`;
    }
  } else {
    tekst = 'Nog geen daling — hou vol 💪';
  }
  return `<div class="flex items-center gap-gutter-xs"><span class="material-symbols-outlined text-primary text-body-lg" aria-hidden="true">monitor_weight</span><span class="font-label text-label-sm text-on-surface-variant">${tekst}</span></div>`;
}

function stappenGrafiek(state) {
  const doel = state.instellingen.stappendoel ?? 10000;
  const pad = (n) => String(n).padStart(2, '0');
  const basis = new Date(`${state.vandaagISO}T00:00:00`);
  const kaart = new Map(state.dagen.map((d) => [d.datum, d.stappen]));
  const DGN = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
  const rij = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(basis);
    d.setDate(basis.getDate() - i);
    const iso = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const stappen = kaart.get(iso) ?? 0;
    rij.push({
      dag: DGN[d.getDay()], stappen,
      pct: Math.min(100, Math.round((stappen / doel) * 100)),
      gehaald: stappen >= doel, isVandaag: iso === state.vandaagISO,
    });
  }
  const gem = Math.round(rij.reduce((a, r) => a + r.stappen, 0) / 7);
  const bars = rij.map((r) => `
    <div class="flex flex-col items-center gap-gutter-xs flex-1">
      <div class="w-full h-24 flex items-end bg-surface-container-lowest rounded-sm overflow-hidden">
        <div class="w-full ${r.gehaald ? 'bg-primary' : 'bg-surface-variant'}" style="height: ${Math.max(3, r.pct)}%;" title="${formatStappen(r.stappen)} stappen"></div>
      </div>
      <span class="font-label text-label-sm ${r.isVandaag ? 'text-primary' : 'text-on-surface-variant'}">${r.dag}</span>
    </div>`).join('');
  return `
    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h2 class="font-title text-title-md text-on-surface">Stappen (7 dagen)</h2>
          <p class="font-body text-body-md text-on-surface-variant">Gemiddeld ${formatStappen(gem)} · doel ${formatStappen(doel)}</p>
        </div>
        <span class="material-symbols-outlined text-primary" aria-hidden="true">directions_walk</span>
      </header>
      <div class="flex items-end gap-gutter-sm">${bars}</div>
    </article>`;
}

function tailleRegel(state) {
  if (state.laatsteTaille == null) return '';
  const d = state.tailleDelta;
  let deltaTxt = '';
  if (d != null && d !== 0) {
    const v = Math.round(Math.abs(d) * 10) / 10;
    deltaTxt = ` (${d < 0 ? '−' : '+'}${v.toLocaleString('nl-NL')} cm)`;
  }
  const kleur = d != null && d <= 0 ? 'text-success' : 'text-warning';
  return `<div class="flex items-center gap-gutter-xs">
    <span class="material-symbols-outlined text-primary text-body-lg" aria-hidden="true">straighten</span>
    <span class="font-label text-label-sm text-on-surface-variant">Taille: <span class="text-on-surface tabular-nums">${state.laatsteTaille.toLocaleString('nl-NL')} cm</span><span class="${kleur}">${deltaTxt}</span></span>
  </div>`;
}

function weegGrafiek(reeks, instellingen) {
  const punten = reeks.slice(-14);
  if (punten.length < 2) {
    return `<div class="w-full bg-surface-container-lowest rounded-md p-gutter-lg border border-outline-variant text-center">
      <p class="font-body text-body-md text-on-surface-variant">Nog te weinig metingen voor een grafiek.</p>
      <p class="font-label text-label-sm text-outline">Voer een paar avonden je gewicht in.</p>
    </div>`;
  }
  const streefMin = instellingen.streefMin ?? 85;
  const streefMax = instellingen.streefMax ?? 90;
  const start = instellingen.startgewicht ?? 95;
  const gewichten = punten.map((p) => p.kg);
  const hoog = Math.max(start, ...gewichten) + 0.6;
  const laag = Math.min(streefMin, ...gewichten) - 0.6;
  const span = Math.max(0.1, hoog - laag);
  const y = (w) => 10 + ((hoog - w) / span) * 80;
  const x = (i) => 10 + (i * 280) / (punten.length - 1);

  const lijn = punten.map((p, i) => `${x(i).toFixed(1)},${y(p.kg).toFixed(1)}`).join(' ');
  const laatste = punten[punten.length - 1];
  const bandTop = y(streefMax);
  const bandHoogte = Math.max(2, y(streefMin) - y(streefMax));

  return `<div class="w-full bg-surface-container-lowest rounded-md p-gutter-md border border-outline-variant">
    <svg viewBox="0 0 300 100" class="w-full h-28 overflow-visible" role="img" aria-label="Gewichtsgrafiek">
      <rect x="0" y="${bandTop.toFixed(1)}" width="300" height="${bandHoogte.toFixed(1)}" class="fill-success-container opacity-30" rx="4"></rect>
      <line x1="0" y1="${bandTop.toFixed(1)}" x2="300" y2="${bandTop.toFixed(1)}" stroke="#4AE176" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"></line>
      <text x="4" y="${(bandTop + 12).toFixed(1)}" fill="#6BFF8F" font-size="9" font-family="Spline Sans Mono, monospace">Streef ${streefMin}–${streefMax} kg</text>
      <polyline fill="none" stroke="#CCFF80" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${lijn}"></polyline>
      <circle cx="${x(punten.length - 1).toFixed(1)}" cy="${y(laatste.kg).toFixed(1)}" r="4.5" fill="#CCFF80" stroke="#101418" stroke-width="2"></circle>
    </svg>
  </div>`;
}

export function render(state) {
  const doel = state.instellingen.stappendoel ?? 10000;
  const stappenVandaag = state.vandaag?.stappen ?? null;
  const stappenPct = stappenVandaag != null ? Math.min(100, Math.round((stappenVandaag / doel) * 100)) : 0;
  const delta = formatDelta(state.gewichtDelta);
  const streefMin = state.instellingen.streefMin ?? 85;
  const streefMax = state.instellingen.streefMax ?? 90;
  const voltooid = !!state.vandaag?.trainingVoltooid;
  const sessieVandaag = sessieMetOverride(state.cyclusDag, state.instellingen.dagoverrides?.[state.vandaagISO]);

  // Formulier: bewerk-datum of vandaag
  const actieveDatum = bewerkDatum || state.vandaagISO;
  const bron = state.dagen.find((d) => d.datum === actieveDatum);
  const gewichtVeld = bron?.gewichtKg != null ? String(bron.gewichtKg).replace('.', ',') : '';
  const stappenVeld = bron?.stappen != null ? String(bron.stappen) : '';
  const tailleVeld = bron?.taille != null ? String(bron.taille).replace('.', ',') : '';
  const inBewerking = !!bewerkDatum;

  return `
    ${dagQuote(state)}

    <section aria-label="Dagelijkse stand" class="grid grid-cols-2 gap-gutter-md items-stretch">
      <article class="h-full bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col justify-between gap-gutter-sm">
        <header class="flex items-center justify-between gap-gutter-xs">
          <span class="font-label text-label-sm text-on-surface-variant">Huidig gewicht</span>
          <span class="material-symbols-outlined text-title-md text-primary" aria-hidden="true">monitor_weight</span>
        </header>
        <div class="flex flex-col gap-gutter-xs">
          <p class="font-display text-headline-lg-mobile text-on-surface tabular-nums">${formatGewicht(state.laatsteGewicht)}</p>
          <div class="flex items-center gap-gutter-xs flex-wrap">
            ${delta ? `<span class="inline-flex items-center px-gutter-sm py-0.5 rounded-full ${delta.cls} font-mono text-mono-sm tabular-nums">${delta.tekst}</span>` : ''}
            <span class="font-label text-label-sm text-outline tabular-nums">Doel ${streefMin}–${streefMax}</span>
          </div>
        </div>
      </article>

      <article class="h-full bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col justify-between gap-gutter-sm">
        <header class="flex items-center justify-between gap-gutter-xs">
          <span class="font-label text-label-sm text-on-surface-variant">Stappen vandaag</span>
          <span class="material-symbols-outlined text-title-md text-primary" aria-hidden="true">directions_walk</span>
        </header>
        <div class="flex flex-col gap-gutter-xs">
          <p class="font-display text-headline-lg-mobile text-on-surface tabular-nums">${stappenVandaag != null ? formatStappen(stappenVandaag) : '—'}</p>
          <div class="w-full h-2 bg-surface-container-lowest rounded-full overflow-hidden">
            <div class="h-full bg-primary rounded-full transition-all duration-surface-enter" style="width: ${stappenPct}%;"></div>
          </div>
          <span class="font-label text-label-sm text-outline tabular-nums">${stappenPct}% van ${formatStappen(doel)}</span>
        </div>
      </article>
    </section>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-start justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs">
          <span class="font-label text-label-sm text-primary">Training van vandaag</span>
          <h2 class="font-title text-title-md text-on-surface">Dag ${state.cyclusDag}: ${sessieVandaag.titel}</h2>
          <p class="font-body text-body-md text-on-surface-variant">${sessieVandaag.materiaal.join(' · ')} · ± ${sessieVandaag.duurMin} min</p>
        </div>
        <span id="workout-status-badge" class="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm shrink-0 ${voltooid ? 'bg-success-container text-on-success-container' : 'bg-surface-container-high text-on-surface-variant'}">${voltooid ? 'Voltooid' : 'Openstaand'}</span>
      </header>
      <footer class="flex items-center gap-gutter-sm">
        <button id="btn-toggle-workout" type="button" class="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors duration-state-change rounded-md px-gutter-lg py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span>
          <span class="font-label text-label-lg">${voltooid ? 'Markeer als openstaand' : 'Training afvinken'}</span>
        </button>
        <a href="#training" class="inline-flex items-center justify-center gap-gutter-xs bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest rounded-md px-gutter-md py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="font-label text-label-lg">Bekijken</span>
        </a>
      </footer>
    </article>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h2 class="font-title text-title-md text-on-surface">Avondregistratie</h2>
          <p class="font-body text-body-md text-on-surface-variant">${inBewerking ? 'Je bewerkt een eerdere dag' : 'Herinnering dagelijks om 20:00'}</p>
        </div>
        <span class="material-symbols-outlined text-on-surface-variant" aria-hidden="true">nights_stay</span>
      </header>

      ${inBewerking ? `
        <div class="flex items-center justify-between gap-gutter-sm bg-surface-container-high rounded-md px-gutter-md py-gutter-sm border border-outline-variant">
          <span class="font-label text-label-sm text-on-surface">Bewerken: ${dagLabel(bewerkDatum, state.vandaagISO)}</span>
          <div class="flex items-center gap-gutter-xs">
            <button id="btn-delete-dag" type="button" class="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-md bg-error-container text-on-error-container font-label text-label-sm">
              <span class="material-symbols-outlined text-body-lg" aria-hidden="true">delete</span>Verwijderen
            </button>
            <button id="btn-cancel-edit" type="button" class="px-gutter-sm py-gutter-xs rounded-md bg-surface-container-highest text-on-surface font-label text-label-sm">Annuleer</button>
          </div>
        </div>` : ''}

      <form id="evening-checkin-form" class="flex flex-col gap-gutter-md">
        <div class="grid grid-cols-2 gap-gutter-md">
          <label class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-on-surface-variant">Stappen</span>
            <div class="relative flex items-center">
              <span class="material-symbols-outlined absolute left-gutter-md text-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">footprint</span>
              <input id="input-steps" type="text" inputmode="numeric" value="${stappenVeld}" placeholder="${doel}" class="w-full bg-surface-container-lowest text-on-surface placeholder-outline border border-outline-variant rounded-md pl-10 pr-gutter-sm py-gutter-md font-mono text-mono-sm tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
            </div>
          </label>
          <label class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-on-surface-variant">Gewicht (kg)</span>
            <div class="relative flex items-center">
              <span class="material-symbols-outlined absolute left-gutter-md text-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">scale</span>
              <input id="input-weight" type="text" inputmode="decimal" value="${gewichtVeld}" placeholder="93,8" class="w-full bg-surface-container-lowest text-on-surface placeholder-outline border border-outline-variant rounded-md pl-10 pr-gutter-sm py-gutter-md font-mono text-mono-sm tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
            </div>
          </label>
          <label class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-on-surface-variant">Taille (cm)</span>
            <div class="relative flex items-center">
              <span class="material-symbols-outlined absolute left-gutter-md text-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">straighten</span>
              <input id="input-taille" type="text" inputmode="decimal" value="${tailleVeld}" placeholder="optioneel" class="w-full bg-surface-container-lowest text-on-surface placeholder-outline border border-outline-variant rounded-md pl-10 pr-gutter-sm py-gutter-md font-mono text-mono-sm tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
            </div>
          </label>
        </div>
        <footer class="flex items-center justify-between gap-gutter-md">
          <span id="checkin-feedback" class="font-label text-label-sm text-success" hidden>Opgeslagen</span>
          <button id="btn-save-checkin" type="submit" class="ml-auto inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors duration-state-change rounded-md px-gutter-lg py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <span class="font-label text-label-lg">${inBewerking ? 'Wijziging opslaan' : 'Meting opslaan'}</span>
          </button>
        </footer>
      </form>
    </article>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h2 class="font-title text-title-md text-on-surface">Gewichtsverloop</h2>
          <p class="font-body text-body-md text-on-surface-variant text-balance">Start ${formatGewicht(state.instellingen.startgewicht)} → ${streefMin}–${streefMax} kg</p>
        </div>
      </header>
      ${doelVoortgang(state)}
      ${weegTrend(state)}
      ${tailleRegel(state)}
      ${weegGrafiek(state.reeksGewicht, state.instellingen)}
    </article>

    ${stappenGrafiek(state)}

    ${mijlpalen(state)}

    ${trainingskalender(state)}

    <section aria-label="Eerdere registraties" class="flex flex-col gap-gutter-sm">
      <div class="flex items-center justify-between px-gutter-xs">
        <h2 class="font-title text-title-md text-on-surface">Eerdere registraties</h2>
        <span class="font-label text-label-sm text-on-surface-variant">Tik op potlood om te wijzigen</span>
      </div>
      <div class="flex flex-col gap-gutter-sm">
        ${geschiedenis(state, doel)}
      </div>
    </section>`;
}

const MAAND_NAMEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];

const QUOTES = [
  'One body. One mind. One mission.',
  'Discipline vandaag, kracht morgen.',
  'Geen excuses. Gewoon doen.',
  'Elke rep telt.',
  'Sterker dan gisteren.',
  'Consistentie verslaat motivatie.',
  'Train als een soldaat.',
  'Pijn is tijdelijk, trots blijft.',
  'Je enige concurrent is jezelf.',
  'Klein elke dag = groot resultaat.',
  'Begin. De rest volgt.',
  'Rust is deel van de training.',
  'Kracht komt van volhouden.',
  'Winnaars trainen, verliezers klagen.',
];

function dagQuote(state) {
  const [y, m, d] = state.vandaagISO.split('-').map(Number);
  const idx = (y * 372 + m * 31 + d) % QUOTES.length;
  return `
    <article class="bg-surface-container-low rounded-lg px-gutter-lg py-gutter-md border border-outline-variant flex items-center gap-gutter-md">
      <span class="material-symbols-outlined text-primary" aria-hidden="true">format_quote</span>
      <p class="font-headline text-title-md text-on-surface text-balance">${QUOTES[idx]}</p>
    </article>`;
}

const FOCUS_OPTIES = [
  ['', 'App-standaard'],
  ['buik', 'Buik'],
  ['boven', 'Kettlebell'],
  ['cali', 'Calisthenics'],
  ['rust', 'Rust'],
];

function statusBadge(soort) {
  const stijl = {
    voltooid: 'bg-success-container text-on-success-container',
    vandaag: 'bg-surface-container-high text-primary',
    gemist: 'bg-error-container/60 text-on-error-container',
    gepland: 'bg-surface-container-high text-on-surface-variant',
  };
  const tekst = { voltooid: 'Voltooid', vandaag: 'Vandaag', gemist: 'Gemist', gepland: 'Gepland' };
  return `<span class="inline-flex items-center px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${stijl[soort]}">${tekst[soort]}</span>`;
}

function trainingskalender(state) {
  const pad = (n) => String(n).padStart(2, '0');
  const [jaar, maand] = state.vandaagISO.split('-').map(Number); // maand 1-12
  const voltooid = new Set(state.dagen.filter((d) => d.trainingVoltooid).map((d) => d.datum));
  const start = state.instellingen.cyclusStart || state.vandaagISO; // vóór de start: niet als gemist tonen
  const dagenInMaand = new Date(jaar, maand, 0).getDate();

  // Maandstatistiek: getraind / dagen tot nu toe
  const maandPrefix = `${jaar}-${pad(maand)}`;
  const gedaanDezeMaand = state.dagen.filter((d) => d.trainingVoltooid && d.datum.startsWith(maandPrefix)).length;
  const vandaagDag = Number(state.vandaagISO.split('-')[2]);
  const startDag = start.startsWith(maandPrefix) ? Number(start.split('-')[2]) : 1;
  const dagenTotNu = Math.max(1, vandaagDag - startDag + 1);
  // Weekdag van de 1e (ma=0 … zo=6)
  const eersteWeekdag = (new Date(jaar, maand - 1, 1).getDay() + 6) % 7;

  const koppen = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo']
    .map((d) => `<span class="text-center font-label text-label-sm text-on-surface-variant">${d}</span>`).join('');

  const geselecteerd = kalenderSelectie || state.vandaagISO;
  const cellen = [];
  for (let i = 0; i < eersteWeekdag; i++) cellen.push('<span></span>');
  for (let dag = 1; dag <= dagenInMaand; dag++) {
    const datum = `${jaar}-${pad(maand)}-${pad(dag)}`;
    const isVandaag = datum === state.vandaagISO;
    const isVerleden = datum < state.vandaagISO;
    const gedaan = voltooid.has(datum);
    let cls = 'bg-surface-container-low text-on-surface-variant'; // toekomst / vóór start
    if (gedaan) cls = 'bg-success-container text-on-success-container';
    else if (isVerleden && datum >= start) cls = 'bg-error-container/50 text-on-error-container';
    const ring = datum === geselecteerd ? ' ring-2 ring-primary' : isVandaag ? ' ring-1 ring-outline' : '';
    cellen.push(`<button type="button" data-kaldag="${datum}" class="aspect-square flex items-center justify-center rounded-md font-mono text-mono-sm tabular-nums ${cls}${ring}">${dag}</button>`);
  }

  // Detailpaneel voor de gekozen dag
  const overrides = state.instellingen.dagoverrides || {};
  const overrideSel = overrides[geselecteerd] || '';
  const cd = cyclusDag(start, geselecteerd);
  const sessieSel = sessieMetOverride(cd, overrideSel);
  const gedaanSel = voltooid.has(geselecteerd);
  let soort = 'gepland';
  if (gedaanSel) soort = 'voltooid';
  else if (geselecteerd === state.vandaagISO) soort = 'vandaag';
  else if (geselecteerd < state.vandaagISO && geselecteerd >= start) soort = 'gemist';
  const herstelSel = sessieSel.type === 'herstel';
  const detail = `
    <div class="bg-surface-container-low rounded-lg p-gutter-lg border border-outline-variant flex items-start justify-between gap-gutter-md">
      <div class="flex flex-col gap-gutter-xs">
        <span class="font-label text-label-sm text-on-surface-variant">${dagLabel(geselecteerd, state.vandaagISO)} · dag ${cd}</span>
        <span class="font-title text-title-md text-on-surface">${sessieSel.titel}</span>
        <span class="font-label text-label-sm text-primary">${sessieFocus(sessieSel)}</span>
      </div>
      <div class="flex flex-col items-end gap-gutter-xs shrink-0">
        ${statusBadge(soort)}
        <span class="material-symbols-outlined ${herstelSel ? 'text-outline' : 'text-primary'}" aria-hidden="true">${herstelSel ? 'bedtime' : 'fitness_center'}</span>
      </div>
    </div>`;

  const focusChips = FOCUS_OPTIES.map(([val, lbl]) => {
    const actief = overrideSel === val;
    const c = actief ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container-high text-on-surface-variant border-outline-variant';
    return `<button type="button" data-focus="${val}" class="px-gutter-md py-gutter-xs rounded-full border ${c} font-label text-label-sm">${lbl}</button>`;
  }).join('');

  return `
    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h2 class="font-title text-title-md text-on-surface">Trainingskalender</h2>
          <p class="font-body text-body-md text-on-surface-variant">${MAAND_NAMEN[maand - 1]} ${jaar} · <span class="text-primary">${gedaanDezeMaand} van ${dagenTotNu} dagen getraind</span></p>
        </div>
        <span class="material-symbols-outlined text-primary" aria-hidden="true">calendar_month</span>
      </header>
      <div class="grid grid-cols-7 gap-gutter-xs">${koppen}</div>
      <div class="grid grid-cols-7 gap-gutter-xs">${cellen.join('')}</div>
      <div class="flex items-center gap-gutter-md flex-wrap pt-gutter-xs">
        <span class="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant"><span class="w-3 h-3 rounded-sm bg-success-container"></span>Gedaan</span>
        <span class="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant"><span class="w-3 h-3 rounded-sm bg-error-container/50"></span>Gemist</span>
        <span class="font-label text-label-sm text-outline">Tik een dag voor details</span>
      </div>

      ${detail}

      <div class="flex flex-col gap-gutter-sm pt-gutter-xs border-t border-outline-variant">
        <span class="font-label text-label-sm text-on-surface-variant">Focus voor deze dag — overschrijf het schema</span>
        <div class="flex items-center gap-gutter-sm flex-wrap">${focusChips}</div>
        <button id="btn-samenstellen" type="button" class="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-gutter-xs rounded-full border font-label text-label-sm ${overrideSel && typeof overrideSel === 'object' ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container-high text-on-surface-variant border-outline-variant'}">
          <span class="material-symbols-outlined text-body-lg" aria-hidden="true">checklist</span>Zelf samenstellen…
        </button>
        ${samenstellenOpen ? composePaneel() : ''}
      </div>
    </article>`;
}

function composePaneel() {
  const groepen = CATEGORIE_VOLGORDE.map((cat) => {
    const refs = Object.keys(OEFENINGEN).filter((r) => categorieVan(r) === cat);
    const chips = refs.map((ref) => {
      const actief = samenstellingKeuze.includes(ref);
      const c = actief ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container-high text-on-surface-variant border-outline-variant';
      return `<button type="button" data-pick="${ref}" class="px-gutter-sm py-gutter-xs rounded-full border ${c} font-label text-label-sm">${OEFENINGEN[ref].naam}</button>`;
    }).join('');
    return `<div class="flex flex-col gap-gutter-xs">
      <span class="font-label text-label-sm text-on-surface-variant">${CATEGORIE_LABEL[cat]}</span>
      <div class="flex items-center gap-gutter-xs flex-wrap">${chips}</div>
    </div>`;
  }).join('');
  return `
    <div class="bg-surface-container-low rounded-md p-gutter-md border border-primary flex flex-col gap-gutter-md mt-gutter-xs">
      <p class="font-body text-body-md text-on-surface-variant">Kies de oefeningen voor deze dag (${samenstellingKeuze.length} gekozen).</p>
      ${groepen}
      <div class="flex items-center justify-end gap-gutter-sm">
        <button id="btn-samenstellen-annuleer" type="button" class="px-gutter-md py-gutter-sm rounded-md bg-surface-container-highest text-on-surface font-label text-label-lg">Annuleer</button>
        <button id="btn-samenstellen-opslaan" type="button" class="px-gutter-lg py-gutter-sm rounded-md bg-primary text-on-primary font-label text-label-lg">Opslaan</button>
      </div>
    </div>`;
}

function geschiedenis(state, doel) {
  const rijen = [...state.dagen].reverse().slice(0, 10);
  if (rijen.length === 0) {
    return `<div class="bg-surface-container-low rounded-lg px-gutter-lg py-gutter-lg border border-outline-variant text-center">
      <p class="font-body text-body-md text-on-surface-variant">Nog geen registraties. Sla je eerste meting op.</p>
    </div>`;
  }
  return rijen.map((d) => {
    const stappenGoed = d.stappen != null && d.stappen >= doel;
    const trainingIcon = d.trainingVoltooid ? 'check_circle' : 'bedtime';
    const trainingKleur = d.trainingVoltooid ? 'text-success' : 'text-outline';
    return `
      <div class="bg-surface-container-low rounded-lg px-gutter-lg py-gutter-md border border-outline-variant flex items-center justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs">
          <span class="font-label text-label-lg text-on-surface">${dagLabel(d.datum, state.vandaagISO)}</span>
          <div class="flex items-center gap-gutter-md">
            <span class="font-mono text-mono-sm text-on-surface-variant tabular-nums">${d.gewichtKg != null ? formatGewicht(d.gewichtKg) : '— kg'}</span>
            <span class="font-mono text-mono-sm ${stappenGoed ? 'text-success' : 'text-on-surface-variant'} tabular-nums">${d.stappen != null ? formatStappen(d.stappen) + ' stappen' : '— stappen'}</span>
            ${d.taille != null ? `<span class="font-mono text-mono-sm text-on-surface-variant tabular-nums">${d.taille.toLocaleString('nl-NL')} cm</span>` : ''}
          </div>
        </div>
        <div class="flex items-center gap-gutter-sm">
          <span class="material-symbols-outlined ${trainingKleur} text-title-md" aria-hidden="true" title="${d.trainingVoltooid ? 'Training voltooid' : 'Geen training'}">${trainingIcon}</span>
          <button type="button" data-edit="${d.datum}" aria-label="Registratie bewerken" class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
            <span class="material-symbols-outlined text-body-lg" aria-hidden="true">edit</span>
          </button>
        </div>
      </div>`;
  }).join('');
}

export function init(root, { state, rerender }) {
  const form = root.querySelector('#evening-checkin-form');
  const inputSteps = root.querySelector('#input-steps');
  const inputWeight = root.querySelector('#input-weight');
  const inputTaille = root.querySelector('#input-taille');
  const feedback = root.querySelector('#checkin-feedback');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const datum = bewerkDatum || state.vandaagISO;
    const patch = {};
    const g = parseGewicht(inputWeight.value);
    const s = parseStappen(inputSteps.value);
    const t = parseGewicht(inputTaille.value);
    if (g != null) patch.gewichtKg = g;
    if (s != null) patch.stappen = s;
    if (t != null) patch.taille = t;
    if (Object.keys(patch).length === 0) return;
    await patchDag(datum, patch);
    feedback.hidden = false;
    bewerkDatum = null;
    await rerender();
  });

  root.querySelector('#btn-toggle-workout')?.addEventListener('click', async () => {
    const huidig = !!state.vandaag?.trainingVoltooid;
    await patchDag(state.vandaagISO, { trainingVoltooid: !huidig });
    await rerender();
  });

  root.querySelectorAll('[data-edit]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      bewerkDatum = btn.getAttribute('data-edit');
      await rerender();
      document.getElementById('input-weight')?.focus();
    });
  });

  root.querySelector('#btn-cancel-edit')?.addEventListener('click', async () => {
    bewerkDatum = null;
    await rerender();
  });

  root.querySelector('#btn-delete-dag')?.addEventListener('click', async () => {
    if (!bewerkDatum) return;
    if (!confirm('Deze registratie verwijderen?')) return;
    await verwijderDag(bewerkDatum);
    bewerkDatum = null;
    await rerender();
  });

  // Kalender: dag selecteren voor details
  root.querySelectorAll('[data-kaldag]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      kalenderSelectie = btn.getAttribute('data-kaldag');
      await rerender();
    });
  });

  // Per-dag focus overschrijven
  root.querySelectorAll('[data-focus]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const focus = btn.getAttribute('data-focus');
      const datum = kalenderSelectie || state.vandaagISO;
      const overrides = { ...(state.instellingen.dagoverrides || {}) };
      if (focus) overrides[datum] = focus;
      else delete overrides[datum];
      samenstellenOpen = false;
      await setInstelling('dagoverrides', overrides);
      await rerender();
    });
  });

  // Zelf een dag samenstellen
  root.querySelector('#btn-samenstellen')?.addEventListener('click', async () => {
    const datum = kalenderSelectie || state.vandaagISO;
    const huidig = (state.instellingen.dagoverrides || {})[datum];
    samenstellingKeuze = huidig && typeof huidig === 'object' && Array.isArray(huidig.refs) ? [...huidig.refs] : [];
    samenstellenOpen = !samenstellenOpen;
    await rerender();
  });
  root.querySelectorAll('[data-pick]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ref = btn.getAttribute('data-pick');
      if (samenstellingKeuze.includes(ref)) samenstellingKeuze = samenstellingKeuze.filter((r) => r !== ref);
      else samenstellingKeuze.push(ref);
      await rerender();
    });
  });
  root.querySelector('#btn-samenstellen-annuleer')?.addEventListener('click', async () => {
    samenstellenOpen = false;
    await rerender();
  });
  root.querySelector('#btn-samenstellen-opslaan')?.addEventListener('click', async () => {
    const datum = kalenderSelectie || state.vandaagISO;
    const overrides = { ...(state.instellingen.dagoverrides || {}) };
    if (samenstellingKeuze.length) overrides[datum] = { refs: samenstellingKeuze };
    else delete overrides[datum];
    samenstellenOpen = false;
    await setInstelling('dagoverrides', overrides);
    await rerender();
  });
}
