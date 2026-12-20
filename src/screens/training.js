// Training — Fase 2: toont de sessie van vandaag uit de 14-daagse cyclus.
// Rondes afvinken en afronden worden opgeslagen in IndexedDB.
import { sessieMetOverride, OEFENINGEN, categorieVan, sessieFocus, INTENSITEITEN, INTENSITEIT_LABEL } from '../data/trainingen.js';
import { patchDag } from '../data/db.js';
import { spierMapSvg } from '../data/spieren.js';

// Ephemeer binnen de sessie (resetten bij herladen is prima): 'licht' | 'normaal' | 'zwaar'.
let intensiteit = 'normaal';

// YouTube IFrame-API één keer laden (internet is beschikbaar).
function ensureYT() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (!window.__ytReady) {
    window.__ytReady = new Promise((resolve) => {
      const vorige = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (vorige) vorige(); resolve(window.YT); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    });
  }
  return window.__ytReady;
}

function valTerugNaarAnimatie(domId, demo) {
  const node = document.getElementById(domId);
  if (!node) return;
  const wrap = document.createElement('div');
  wrap.className = 'w-full h-full';
  wrap.innerHTML = demoAnimation(demo);
  node.replaceWith(wrap);
}

// --- Stille demo-animaties (tonen de beweging, geen geluid) ----------------
function demoAnimation(variant) {
  if (variant === 'row') {
    return `<svg viewBox="0 0 220 120" class="w-full h-full" role="img" aria-label="Demo: trekbeweging">
      <line x1="20" y1="100" x2="200" y2="100" stroke="#424750" stroke-width="2"></line>
      <circle cx="70" cy="55" r="9" fill="none" stroke="#CCFF80" stroke-width="3"></circle>
      <line x1="70" y1="64" x2="110" y2="86" stroke="#CCFF80" stroke-width="3" stroke-linecap="round"></line>
      <line x1="110" y1="86" x2="150" y2="72" stroke="#CCFF80" stroke-width="3" stroke-linecap="round">
        <animate attributeName="y2" values="92;60;92" dur="2.2s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" keyTimes="0;0.5;1"></animate>
      </line>
      <circle r="7" fill="#A3E635" cx="150" cy="72">
        <animate attributeName="cy" values="92;60;92" dur="2.2s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" keyTimes="0;0.5;1"></animate>
      </circle>
    </svg>`;
  }
  if (variant === 'press') {
    return `<svg viewBox="0 0 220 120" class="w-full h-full" role="img" aria-label="Demo: drukbeweging">
      <line x1="20" y1="104" x2="200" y2="104" stroke="#424750" stroke-width="2"></line>
      <circle cx="110" cy="92" r="9" fill="none" stroke="#CCFF80" stroke-width="3"></circle>
      <g>
        <line x1="92" y1="72" x2="110" y2="92" stroke="#CCFF80" stroke-width="3" stroke-linecap="round">
          <animate attributeName="y1" values="72;26;72" dur="2s" repeatCount="indefinite" calcMode="spline" keySplines="0.3 0 0.2 1; 0.3 0 0.2 1" keyTimes="0;0.5;1"></animate>
        </line>
        <line x1="128" y1="72" x2="110" y2="92" stroke="#CCFF80" stroke-width="3" stroke-linecap="round">
          <animate attributeName="y1" values="72;26;72" dur="2s" repeatCount="indefinite" calcMode="spline" keySplines="0.3 0 0.2 1; 0.3 0 0.2 1" keyTimes="0;0.5;1"></animate>
        </line>
        <rect x="86" y="66" width="48" height="8" rx="4" fill="#A3E635">
          <animate attributeName="y" values="66;20;66" dur="2s" repeatCount="indefinite" calcMode="spline" keySplines="0.3 0 0.2 1; 0.3 0 0.2 1" keyTimes="0;0.5;1"></animate>
        </rect>
      </g>
    </svg>`;
  }
  if (variant === 'hold') {
    return `<svg viewBox="0 0 220 120" class="w-full h-full" role="img" aria-label="Demo: statische hold">
      <line x1="20" y1="92" x2="200" y2="92" stroke="#424750" stroke-width="2"></line>
      <g>
        <circle cx="50" cy="66" r="9" fill="none" stroke="#CCFF80" stroke-width="3"></circle>
        <line x1="59" y1="70" x2="150" y2="84" stroke="#CCFF80" stroke-width="3" stroke-linecap="round"></line>
        <line x1="150" y1="84" x2="185" y2="90" stroke="#CCFF80" stroke-width="3" stroke-linecap="round"></line>
        <line x1="90" y1="76" x2="90" y2="92" stroke="#CCFF80" stroke-width="3" stroke-linecap="round"></line>
        <animate attributeName="opacity" values="1;0.55;1" dur="2.6s" repeatCount="indefinite"></animate>
      </g>
    </svg>`;
  }
  // core / leg raises
  return `<svg viewBox="0 0 220 120" class="w-full h-full" role="img" aria-label="Demo: core-oefening">
    <line x1="20" y1="92" x2="200" y2="92" stroke="#424750" stroke-width="2"></line>
    <circle cx="46" cy="82" r="9" fill="none" stroke="#CCFF80" stroke-width="3"></circle>
    <line x1="55" y1="84" x2="120" y2="84" stroke="#CCFF80" stroke-width="3" stroke-linecap="round"></line>
    <g>
      <line x1="120" y1="84" x2="185" y2="84" stroke="#CCFF80" stroke-width="3" stroke-linecap="round"></line>
      <animateTransform attributeName="transform" type="rotate" values="0 120 84; -72 120 84; 0 120 84" dur="2.4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" keyTimes="0;0.5;1"></animateTransform>
    </g>
  </svg>`;
}

function demoVlak(oef, domId) {
  const youtube = oef.videoId
    ? `https://www.youtube.com/watch?v=${oef.videoId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(oef.videoQuery || oef.naam)}`;
  // Prioriteit: bewegende GIF-loop > YouTube-speler (gedempt) > stille animatie.
  let media;
  if (oef.gif) {
    media = `<img src="${oef.gif}" alt="Demo ${oef.naam}" loading="lazy" class="w-full h-full object-contain bg-surface-container-lowest" />`;
  } else if (oef.videoId) {
    media = `<div id="${domId}" data-yt="${oef.videoId}" data-demo="${oef.demo}" class="w-full h-full"></div>`;
  } else {
    media = demoAnimation(oef.demo);
  }
  return `
    <div class="relative w-full aspect-video rounded-md overflow-hidden bg-surface-container-lowest border border-outline-variant">
      ${media}
      <span class="absolute left-gutter-sm top-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-scrim/70 text-on-surface font-label text-label-sm">
        <span class="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">exercise</span>${oef.spieren}
      </span>
      <a href="${youtube}" target="_blank" rel="noopener noreferrer" class="absolute right-gutter-sm bottom-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-md bg-surface-container-high/90 border border-outline-variant text-on-surface hover:bg-surface-container-highest">
        <span class="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">play_circle</span>
        <span class="font-label text-label-sm">Techniek</span>
      </a>
    </div>`;
}

function rondeKnoppen(key, rondes, afgevinkt) {
  return Array.from({ length: rondes }, (_, i) => {
    const id = `${key}-r${i + 1}`;
    const aan = afgevinkt.has(id);
    const cls = aan
      ? 'bg-primary text-on-primary border-primary'
      : 'bg-surface-container-high text-on-surface-variant border-outline-variant';
    return `<button type="button" data-ronde="${id}" aria-pressed="${aan}" class="px-gutter-md py-1 rounded-full border ${cls} font-mono text-mono-sm">${i + 1}</button>`;
  }).join('');
}

function oefeningKaart(oef, key, rondes, afgevinkt, domId, eigen = false) {
  if (!oef) return '';
  const reps = (intensiteit === 'licht' ? oef.repsLicht : oef.repsNormaal) || '';
  return `
    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      ${demoVlak(oef, domId)}
      <div>
        <h3 class="font-title text-title-md text-on-surface">${oef.naam}${eigen ? ' <span class="font-label text-label-sm text-primary align-middle">· Eigen</span>' : ''}</h3>
        <p class="font-mono text-mono-sm text-primary tabular-nums" data-rep-target data-normal="${oef.repsNormaal || ''}" data-light="${oef.repsLicht || ''}">${reps}</p>
      </div>
      ${oef.techniek ? `<p class="font-body text-body-md text-on-surface-variant">${oef.techniek}</p>` : ''}
      ${oef.spiergroepen ? `<div class="flex items-center gap-gutter-md">
        <div class="w-28 shrink-0 bg-surface-container-low rounded-md p-gutter-xs border border-outline-variant">${spierMapSvg(oef.spiergroepen)}</div>
        <span class="font-label text-label-sm text-on-surface-variant">${oef.spieren || ''}</span>
      </div>` : ''}
      <div class="flex items-center gap-gutter-sm flex-wrap">
        <span class="font-label text-label-sm text-outline">Rondes:</span>
        ${rondeKnoppen(key, rondes, afgevinkt)}
      </div>
    </article>`;
}

function intensiteitKnop(waarde) {
  const actief = intensiteit === waarde;
  const cls = actief ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface';
  return `<button type="button" data-intensiteit="${waarde}" aria-pressed="${actief}" class="py-gutter-sm rounded-[6px] font-label text-label-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${cls}">${INTENSITEIT_LABEL[waarde]}</button>`;
}

export function render(state) {
  const override = state.instellingen.dagoverrides?.[state.vandaagISO];
  const sessie = sessieMetOverride(state.cyclusDag, override, intensiteit);
  const afgevinkt = new Set(state.vandaag?.rondesAfgevinkt || []);
  const voltooid = !!state.vandaag?.trainingVoltooid;
  const isHerstel = sessie.type === 'herstel';

  // Eigen oefeningen die in de routines mogen, per categorie bij het juiste blok.
  const customs = (state.eigenOefeningen || []).filter((o) => o.inRoutine !== false);

  const blokkenHtml = sessie.blokken.map((b, idx) => {
    const blokCat = categorieVan(b.refs[0]);
    const extra = isHerstel ? [] : customs.filter((c) => (c.categorie || 'boven') === blokCat);
    const items = [
      ...b.refs.map((ref) => ({ oef: OEFENINGEN[ref], key: ref, eigen: false })),
      ...extra.map((c) => ({ oef: c, key: `eigen-${c.id}`, eigen: true })),
    ];
    return `
    <section aria-label="${b.titel}" class="flex flex-col gap-gutter-sm">
      <div class="flex items-center justify-between px-gutter-xs">
        <h2 class="font-title text-title-md text-on-surface">${idx + 2}. ${b.titel}${b.rondes > 1 ? ` (${b.rondes} rondes)` : ''}</h2>
        <span class="font-mono text-mono-sm text-primary tabular-nums">${b.duurLabel}</span>
      </div>
      ${items.map((it, ri) => oefeningKaart(it.oef, it.key, b.rondes, afgevinkt, `ytp-${idx}-${ri}`, it.eigen)).join('')}
    </section>`;
  }).join('');

  return `
    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-start justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs">
          <span class="font-label text-label-sm text-primary">Training dag ${state.cyclusDag} · ${sessie.duurMin} min</span>
          <h2 class="font-headline text-headline-lg-mobile text-on-surface text-balance">${sessie.titel}</h2>
          <p class="font-body text-body-md text-on-surface-variant">${sessie.materiaal.join(' · ')}</p>
        </div>
      </header>
      <div class="flex items-center gap-gutter-sm bg-surface-container-high rounded-md px-gutter-md py-gutter-sm border border-outline-variant">
        <span class="material-symbols-outlined text-primary" aria-hidden="true">exercise</span>
        <span class="font-body text-body-md text-on-surface">Vandaag werk je aan: <span class="font-label text-label-lg text-primary">${sessieFocus(sessie)}</span></span>
      </div>
      <div class="bg-surface-container-lowest rounded-md p-gutter-md border border-outline-variant flex items-center justify-between gap-gutter-md">
        <div class="flex flex-col">
          <span class="font-label text-label-sm text-on-surface-variant">Sessietimer</span>
          <span id="workout-timer" class="font-mono text-display-lg-mobile text-primary tabular-nums">${String(sessie.duurMin).padStart(2, '0')}:00</span>
        </div>
        <div class="flex items-center gap-gutter-sm">
          <button id="btn-timer-toggle" type="button" class="inline-flex items-center justify-center gap-gutter-xs h-10 bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors duration-state-change rounded-md px-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <span id="timer-icon" class="material-symbols-outlined text-title-md" aria-hidden="true">play_arrow</span>
            <span id="timer-label" class="font-label text-label-lg">Start</span>
          </button>
          <button id="btn-timer-reset" type="button" aria-label="Timer resetten" class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">replay</span>
          </button>
        </div>
      </div>
      ${isHerstel ? '' : `<footer class="flex flex-col gap-gutter-xs">
        <div class="flex items-center gap-gutter-xs px-gutter-xs">
          <span class="material-symbols-outlined text-body-lg text-warning" aria-hidden="true">tune</span>
          <span class="font-label text-label-sm text-on-surface-variant">Intensiteit — pas oefeningen, rondes en duur aan</span>
        </div>
        <div role="group" aria-label="Intensiteit" class="grid grid-cols-3 gap-gutter-xs bg-surface-container-high rounded-md p-1 border border-outline-variant">
          ${INTENSITEITEN.map(intensiteitKnop).join('')}
        </div>
      </footer>`}
    </article>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h3 class="font-title text-title-md text-on-surface">Rusttimer</h3>
          <p class="font-body text-body-md text-on-surface-variant">Pauze tussen de rondes (pieptoon op 0)</p>
        </div>
        <span id="rust-display" class="font-mono text-display-lg-mobile text-on-surface-variant tabular-nums">Rust</span>
      </header>
      <div class="grid grid-cols-4 gap-gutter-sm">
        <button type="button" data-rust="30" class="py-gutter-md rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest font-label text-label-lg">30s</button>
        <button type="button" data-rust="45" class="py-gutter-md rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest font-label text-label-lg">45s</button>
        <button type="button" data-rust="60" class="py-gutter-md rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest font-label text-label-lg">60s</button>
        <button type="button" id="rust-stop" aria-label="Rusttimer stoppen" class="py-gutter-md rounded-md bg-surface-container-highest text-on-surface-variant font-label text-label-lg">Stop</button>
      </div>
    </article>

    <section aria-label="Opwarming" class="flex flex-col gap-gutter-sm">
      <div class="flex items-center justify-between px-gutter-xs">
        <h2 class="font-title text-title-md text-on-surface">1. Opwarming</h2>
        <span class="font-mono text-mono-sm text-on-surface-variant tabular-nums">2 min</span>
      </div>
      <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex items-center justify-between gap-gutter-md">
        <p class="font-body text-body-md text-on-surface-variant">${sessie.opwarming}</p>
        <button type="button" data-ronde="opwarming-r1" aria-pressed="${afgevinkt.has('opwarming-r1')}" aria-label="Opwarming afvinken" class="w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-state-change ${afgevinkt.has('opwarming-r1') ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container-high text-on-surface-variant border-outline-variant'}">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">check</span>
        </button>
      </article>
    </section>

    ${blokkenHtml}

    <section aria-label="Afsluiting" class="flex flex-col gap-gutter-md">
      <article class="bg-surface-container-low rounded-lg p-gutter-lg border border-outline-variant flex items-center justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs">
          <h3 class="font-title text-title-md text-on-surface">Rustige afsluiting (2 min)</h3>
          <p class="font-body text-body-md text-on-surface-variant">${sessie.afsluiting}</p>
        </div>
      </article>
      <button id="btn-finish-workout" type="button" class="w-full inline-flex items-center justify-center gap-gutter-sm ${voltooid ? 'bg-success-container text-on-success-container' : 'bg-primary text-on-primary hover:bg-primary-container'} active:scale-95 transition-colors duration-state-change rounded-md px-gutter-lg py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span>
        <span class="font-label text-label-lg">${voltooid ? 'Training afgerond — tik om te heropenen' : 'Training afronden'}</span>
      </button>
    </section>`;
}

export function init(root, { state, rerender }) {
  const sessie = sessieMetOverride(state.cyclusDag, state.instellingen.dagoverrides?.[state.vandaagISO], intensiteit);
  const datum = state.vandaagISO;
  const afgevinkt = new Set(state.vandaag?.rondesAfgevinkt || []);

  // Timer
  let seconds = sessie.duurMin * 60;
  let timerId = null;
  const timerEl = root.querySelector('#workout-timer');
  const btnToggle = root.querySelector('#btn-timer-toggle');
  const timerIcon = root.querySelector('#timer-icon');
  const timerLabel = root.querySelector('#timer-label');
  const renderTimer = () => {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    timerEl.textContent = `${m}:${s}`;
  };
  btnToggle?.addEventListener('click', () => {
    if (timerId) {
      clearInterval(timerId); timerId = null;
      timerIcon.textContent = 'play_arrow'; timerLabel.textContent = 'Hervat';
    } else {
      timerIcon.textContent = 'pause'; timerLabel.textContent = 'Pauze';
      timerId = setInterval(() => {
        if (seconds > 0) { seconds -= 1; renderTimer(); }
        else { clearInterval(timerId); timerId = null; }
      }, 1000);
    }
  });
  root.querySelector('#btn-timer-reset')?.addEventListener('click', () => {
    if (timerId) { clearInterval(timerId); timerId = null; }
    seconds = sessie.duurMin * 60; renderTimer();
    timerIcon.textContent = 'play_arrow'; timerLabel.textContent = 'Start';
  });

  // Rusttimer tussen de rondes (met pieptoon)
  let rustId = null;
  const rustDisplay = root.querySelector('#rust-display');
  const piep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const maakToon = (start) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = 880;
        o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.exponentialRampToValueAtTime(0.3, start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
        o.start(start); o.stop(start + 0.2);
      };
      maakToon(ctx.currentTime);
      maakToon(ctx.currentTime + 0.25);
      setTimeout(() => ctx.close(), 800);
    } catch (_) { /* geen audio beschikbaar */ }
  };
  const toonRust = (s) => { rustDisplay.textContent = `0:${String(s).padStart(2, '0')}`; };
  const startRust = (sec) => {
    if (rustId) clearInterval(rustId);
    let s = sec;
    rustDisplay.classList.remove('text-on-surface-variant');
    rustDisplay.classList.add('text-primary');
    toonRust(s);
    rustId = setInterval(() => {
      s -= 1;
      if (s <= 0) {
        clearInterval(rustId); rustId = null;
        rustDisplay.textContent = 'Klaar!';
        piep();
        setTimeout(() => {
          rustDisplay.textContent = 'Rust';
          rustDisplay.classList.add('text-on-surface-variant');
          rustDisplay.classList.remove('text-primary');
        }, 1500);
      } else toonRust(s);
    }, 1000);
  };
  root.querySelectorAll('[data-rust]').forEach((b) =>
    b.addEventListener('click', () => startRust(Number(b.getAttribute('data-rust')))));
  root.querySelector('#rust-stop')?.addEventListener('click', () => {
    if (rustId) { clearInterval(rustId); rustId = null; }
    rustDisplay.textContent = 'Rust';
    rustDisplay.classList.add('text-on-surface-variant');
    rustDisplay.classList.remove('text-primary');
  });

  // Rondes afvinken — opslaan zonder volledige rerender (timer/lichtmodus blijven staan)
  root.querySelectorAll('[data-ronde]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-ronde');
      const aan = !afgevinkt.has(id);
      if (aan) afgevinkt.add(id); else afgevinkt.delete(id);
      btn.setAttribute('aria-pressed', String(aan));
      const rond = btn.hasAttribute('aria-label'); // opwarming-knop is rond met check-icoon
      if (aan) {
        btn.classList.add('bg-primary', 'text-on-primary', 'border-primary');
        btn.classList.remove('bg-surface-container-high', 'text-on-surface-variant', 'border-outline-variant');
      } else {
        btn.classList.remove('bg-primary', 'text-on-primary', 'border-primary');
        btn.classList.add('bg-surface-container-high', 'text-on-surface-variant', 'border-outline-variant');
      }
      void rond;
      const rec = await patchDag(datum, { rondesAfgevinkt: [...afgevinkt] });
      state.vandaag = rec; // in-memory status bijwerken
    });
  });

  // Intensiteit wisselen — hergenereert de sessie (oefeningen/rondes/duur) en tekent opnieuw.
  root.querySelectorAll('[data-intensiteit]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const v = btn.getAttribute('data-intensiteit');
      if (v === intensiteit) return;
      intensiteit = v;
      await rerender();
    });
  });

  // Afronden — zet training op voltooid (telt mee voor streak) en ververst
  root.querySelector('#btn-finish-workout')?.addEventListener('click', async () => {
    const huidig = !!state.vandaag?.trainingVoltooid;
    await patchDag(datum, { trainingVoltooid: !huidig });
    await rerender();
  });

  // Echte demo-video's: YouTube-speler met automatische terugval naar animatie.
  const jobs = [...root.querySelectorAll('[data-yt]')].map((el) => ({
    id: el.id, vid: el.getAttribute('data-yt'), demo: el.getAttribute('data-demo'),
  }));
  if (jobs.length) {
    ensureYT().then((YT) => {
      jobs.forEach(({ id, vid, demo }) => {
        if (!document.getElementById(id)) return;
        try {
          new YT.Player(id, {
            width: '100%', height: '100%', videoId: vid,
            playerVars: {
              autoplay: 1, mute: 1, controls: 0, loop: 1, playlist: vid,
              playsinline: 1, modestbranding: 1, rel: 0, fs: 0, disablekb: 1, iv_load_policy: 3,
            },
            events: {
              onReady: (e) => { try { e.target.mute(); e.target.playVideo(); } catch (_) { /* noop */ } },
              onError: () => valTerugNaarAnimatie(id, demo),
            },
          });
        } catch (_) {
          valTerugNaarAnimatie(id, demo);
        }
      });
    }).catch(() => jobs.forEach(({ id, demo }) => valTerugNaarAnimatie(id, demo)));
  }
}
