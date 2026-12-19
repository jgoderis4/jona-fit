// Training — Fase 0: statische shell met demo-timer, rondes en lichtere variant.
// Fase 2 vervangt de inhoud door de sessie van vandaag uit trainingen.json.

// Inline demo-animatie die automatisch loopt (SVG/SMIL) — speelt zonder klikken, werkt offline.
// Stand-in voor de echte demo-clip; wordt later per oefening vervangen.
function demoAnimation(variant) {
  if (variant === 'row') {
    // Kettlebell row: bel beweegt op en neer langs het lichaam.
    return `
      <svg viewBox="0 0 220 120" class="w-full h-full" role="img" aria-label="Demo-animatie: kettlebell row">
        <line x1="20" y1="100" x2="200" y2="100" stroke="#424750" stroke-width="2"></line>
        <circle cx="70" cy="55" r="9" fill="none" stroke="#CCFF80" stroke-width="3"></circle>
        <line x1="70" y1="64" x2="110" y2="86" stroke="#CCFF80" stroke-width="3" stroke-linecap="round"></line>
        <g>
          <line x1="110" y1="86" x2="150" y2="70" stroke="#CCFF80" stroke-width="3" stroke-linecap="round"></line>
          <circle cx="150" cy="72" r="7" fill="#A3E635">
            <animate attributeName="cy" values="92;60;92" dur="2.2s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" keyTimes="0;0.5;1"></animate>
          </circle>
          <line x1="150" y1="72" x2="150" y2="92" stroke="#CCFF80" stroke-width="3" stroke-linecap="round">
            <animate attributeName="y1" values="92;60;92" dur="2.2s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" keyTimes="0;0.5;1"></animate>
          </line>
        </g>
      </svg>`;
  }
  // Core / leg raises: benen komen omhoog en zakken gecontroleerd.
  return `
    <svg viewBox="0 0 220 120" class="w-full h-full" role="img" aria-label="Demo-animatie: leg raises">
      <line x1="20" y1="92" x2="200" y2="92" stroke="#424750" stroke-width="2"></line>
      <circle cx="46" cy="82" r="9" fill="none" stroke="#CCFF80" stroke-width="3"></circle>
      <line x1="55" y1="84" x2="120" y2="84" stroke="#CCFF80" stroke-width="3" stroke-linecap="round"></line>
      <g>
        <line x1="120" y1="84" x2="185" y2="84" stroke="#CCFF80" stroke-width="3" stroke-linecap="round"></line>
        <animateTransform attributeName="transform" type="rotate" values="0 120 84; -72 120 84; 0 120 84" dur="2.4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.2 1; 0.4 0 0.2 1" keyTimes="0;0.5;1"></animateTransform>
      </g>
    </svg>`;
}

function exerciseCard({ titel, repsNormaal, repsLicht, techniek, videoUrl, demo = 'core', rondes = 3 }) {
  const ronden = Array.from({ length: rondes }, (_, i) => `
    <button type="button" data-round-btn aria-pressed="false" class="px-gutter-md py-1 rounded-full border border-outline-variant bg-surface-container-high font-mono text-mono-sm text-on-surface-variant">${i + 1}</button>`).join('');
  return `
    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <!-- Inline demo: speelt automatisch, gedempt, in loop -->
      <div class="relative w-full aspect-video rounded-md overflow-hidden bg-surface-container-lowest border border-outline-variant">
        ${demoAnimation(demo)}
        <span class="absolute left-gutter-sm top-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-scrim/70 text-on-surface font-label text-label-sm">
          <span class="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">autoplay</span>
          Demo speelt automatisch
        </span>
        <a href="${videoUrl}" target="_blank" rel="noopener noreferrer" class="absolute right-gutter-sm bottom-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-md bg-surface-container-high/90 border border-outline-variant text-on-surface hover:bg-surface-container-highest">
          <span class="material-symbols-outlined text-body-lg text-primary" aria-hidden="true">play_circle</span>
          <span class="font-label text-label-sm">Volledige video</span>
        </a>
      </div>
      <header class="flex items-start justify-between gap-gutter-sm">
        <div>
          <h3 class="font-title text-title-md text-on-surface">${titel}</h3>
          <p class="font-mono text-mono-sm text-primary tabular-nums" data-rep-target data-normal="${repsNormaal}" data-light="${repsLicht}">${repsNormaal}</p>
        </div>
      </header>
      <p class="font-body text-body-md text-on-surface-variant">${techniek}</p>
      <div class="flex items-center gap-gutter-sm">
        <span class="font-label text-label-sm text-outline">Rondes:</span>
        ${ronden}
      </div>
    </article>`;
}

export function render() {
  return `
    <!-- Sessiekop + lichtere variant -->
    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-start justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs">
          <span class="font-label text-label-sm text-primary">Training dag 4 · 17 min</span>
          <h2 class="font-headline text-headline-lg-mobile text-on-surface text-balance">Buikspieren &amp; Bovenlichaam</h2>
          <p id="equipment-summary" class="font-body text-body-md text-on-surface-variant">Mat · Kettlebell 12 kg · Dumbbell 8 kg</p>
        </div>
      </header>
      <div class="bg-surface-container-lowest rounded-md p-gutter-md border border-outline-variant flex items-center justify-between gap-gutter-md">
        <div class="flex flex-col">
          <span class="font-label text-label-sm text-on-surface-variant">Sessietimer</span>
          <span id="workout-timer" class="font-mono text-display-lg-mobile text-primary tabular-nums">17:00</span>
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
      <footer class="flex items-center justify-between gap-gutter-sm">
        <button id="btn-lighter-mode" type="button" aria-pressed="false" class="flex-1 inline-flex items-center justify-center gap-gutter-xs bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest rounded-md px-gutter-md py-gutter-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md text-warning" aria-hidden="true">tune</span>
          <span id="lighter-label" class="font-label text-label-lg">Lichtere training kiezen</span>
        </button>
      </footer>
    </article>

    <!-- Blok 1: Opwarming -->
    <section aria-label="Opwarming" class="flex flex-col gap-gutter-sm">
      <div class="flex items-center justify-between px-gutter-xs">
        <h2 class="font-title text-title-md text-on-surface">1. Opwarming</h2>
        <span class="font-mono text-mono-sm text-on-surface-variant tabular-nums">2 min</span>
      </div>
      <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex items-center justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs">
          <h3 class="font-label text-label-lg text-on-surface">Schoudercirkels &amp; Cat-Cow</h3>
          <p class="font-body text-body-md text-on-surface-variant">Maak bovenrug en schouders rustig warm op de mat.</p>
        </div>
        <button type="button" data-round-btn aria-pressed="false" aria-label="Opwarming afvinken" class="w-10 h-10 rounded-full border border-outline-variant bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0 transition-colors duration-state-change">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">check</span>
        </button>
      </article>
    </section>

    <!-- Blok 2: Buikspieren -->
    <section aria-label="Buikspieren" class="flex flex-col gap-gutter-sm">
      <div class="flex items-center justify-between px-gutter-xs">
        <h2 class="font-title text-title-md text-on-surface">2. Buikspieren (3 rondes)</h2>
        <span class="font-mono text-mono-sm text-primary tabular-nums">7 min</span>
      </div>
      ${exerciseCard({
        titel: 'Beenheffen &amp; Flutter kicks',
        repsNormaal: '3 × 12 + 20 sec',
        repsLicht: '3 × 8 + 15 sec',
        techniek: 'Druk de onderrug actief in de mat en laat de benen gecontroleerd zakken zonder de grond te raken.',
        videoUrl: 'https://www.youtube.com/results?search_query=lying+leg+raises+flutter+kicks+form',
      })}
      ${exerciseCard({
        titel: 'Bicycle crunches &amp; Plank',
        repsNormaal: '3 × 16 + 35 sec',
        repsLicht: '3 × 12 + 25 sec',
        techniek: 'Draai vanuit de borstkas naar de knie zonder aan je nek te trekken. Sluit af met een strakke plank.',
        videoUrl: 'https://www.youtube.com/results?search_query=bicycle+crunches+plank+technique',
      })}
    </section>

    <!-- Blok 3: Bovenlichaam -->
    <section aria-label="Bovenlichaam" class="flex flex-col gap-gutter-sm">
      <div class="flex items-center justify-between px-gutter-xs">
        <h2 class="font-title text-title-md text-on-surface">3. Bovenlichaam (3 rondes)</h2>
        <span class="font-mono text-mono-sm text-primary tabular-nums">6 min</span>
      </div>
      ${exerciseCard({
        titel: 'Kettlebell Gorilla Row',
        repsNormaal: '3 × 10 per arm (12 kg)',
        repsLicht: '3 × 8 per arm (8 kg)',
        techniek: 'Rechte rug, trek de kettlebell naar je heup en knijp het schouderblad kort samen.',
        videoUrl: 'https://www.youtube.com/results?search_query=single+arm+kettlebell+row+form',
        demo: 'row',
      })}
    </section>

    <!-- Blok 4: Afsluiting + afronden -->
    <section aria-label="Afsluiting" class="flex flex-col gap-gutter-md">
      <article class="bg-surface-container-low rounded-lg p-gutter-lg border border-outline-variant flex items-center justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs">
          <h3 class="font-title text-title-md text-on-surface">4. Rustige afsluiting (2 min)</h3>
          <p class="font-body text-body-md text-on-surface-variant">Cobra stretch voor de buikspieren en rustige neusademhaling.</p>
        </div>
      </article>
      <button id="btn-finish-workout" type="button" class="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors duration-state-change rounded-md px-gutter-lg py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span>
        <span id="finish-workout-label" class="font-label text-label-lg">Training afronden</span>
      </button>
    </section>`;
}

export function init(root) {
  let seconds = 17 * 60;
  let timerId = null;
  const timerEl = root.querySelector('#workout-timer');
  const btnToggle = root.querySelector('#btn-timer-toggle');
  const timerIcon = root.querySelector('#timer-icon');
  const timerLabel = root.querySelector('#timer-label');
  const btnReset = root.querySelector('#btn-timer-reset');

  const renderTimer = () => {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    timerEl.textContent = `${m}:${s}`;
  };

  btnToggle?.addEventListener('click', () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
      timerIcon.textContent = 'play_arrow';
      timerLabel.textContent = 'Hervat';
    } else {
      timerIcon.textContent = 'pause';
      timerLabel.textContent = 'Pauze';
      timerId = setInterval(() => {
        if (seconds > 0) {
          seconds -= 1;
          renderTimer();
        } else {
          clearInterval(timerId);
          timerId = null;
        }
      }, 1000);
    }
  });

  btnReset?.addEventListener('click', () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    seconds = 17 * 60;
    renderTimer();
    timerIcon.textContent = 'play_arrow';
    timerLabel.textContent = 'Start';
  });

  root.querySelectorAll('[data-round-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const active = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', String(!active));
      if (!active) {
        btn.classList.remove('bg-surface-container-high', 'text-on-surface-variant', 'border-outline-variant');
        btn.classList.add('bg-primary', 'text-on-primary', 'border-primary');
      } else {
        btn.classList.add('bg-surface-container-high', 'text-on-surface-variant', 'border-outline-variant');
        btn.classList.remove('bg-primary', 'text-on-primary', 'border-primary');
      }
    });
  });

  const btnLighter = root.querySelector('#btn-lighter-mode');
  const lighterLabel = root.querySelector('#lighter-label');
  const equipSummary = root.querySelector('#equipment-summary');
  btnLighter?.addEventListener('click', () => {
    const next = btnLighter.getAttribute('aria-pressed') !== 'true';
    btnLighter.setAttribute('aria-pressed', String(next));
    lighterLabel.textContent = next ? 'Lichtere variant actief' : 'Lichtere training kiezen';
    equipSummary.textContent = next
      ? 'Mat · Dumbbell 8 kg (lichter tempo)'
      : 'Mat · Kettlebell 12 kg · Dumbbell 8 kg';
    root.querySelectorAll('[data-rep-target]').forEach((el) => {
      el.textContent = next ? el.getAttribute('data-light') : el.getAttribute('data-normal');
    });
  });

  const btnFinish = root.querySelector('#btn-finish-workout');
  const finishLabel = root.querySelector('#finish-workout-label');
  btnFinish?.addEventListener('click', () => {
    finishLabel.textContent = 'Training afgerond';
    btnFinish.classList.remove('bg-primary', 'text-on-primary');
    btnFinish.classList.add('bg-success-container', 'text-on-success-container');
  });
}
