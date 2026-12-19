// Overzicht (home) — Fase 0: statische shell met demo-interacties.
// Fase 1 vervangt de placeholderwaarden door echte data uit IndexedDB.

export function render() {
  return `
    <!-- Hero KPI's: gewicht & stappen -->
    <section aria-label="Dagelijkse stand" class="grid grid-cols-2 gap-gutter-md items-stretch">
      <article class="h-full bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col justify-between gap-gutter-sm">
        <header class="flex items-center justify-between gap-gutter-xs">
          <span class="font-label text-label-sm text-on-surface-variant">Huidig gewicht</span>
          <span class="material-symbols-outlined text-title-md text-primary" aria-hidden="true">monitor_weight</span>
        </header>
        <div class="flex flex-col gap-gutter-xs">
          <p id="kpi-weight" class="font-display text-headline-lg-mobile text-on-surface tabular-nums">93,8 kg</p>
          <div class="flex items-center gap-gutter-xs">
            <span class="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-success-container text-on-success-container font-mono text-mono-sm tabular-nums">-1,2 kg</span>
            <span class="font-label text-label-sm text-outline tabular-nums">Doel 85–90</span>
          </div>
        </div>
      </article>

      <article class="h-full bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col justify-between gap-gutter-sm">
        <header class="flex items-center justify-between gap-gutter-xs">
          <span class="font-label text-label-sm text-on-surface-variant">Stappen vandaag</span>
          <span class="material-symbols-outlined text-title-md text-primary" aria-hidden="true">directions_walk</span>
        </header>
        <div class="flex flex-col gap-gutter-xs">
          <p id="kpi-steps" class="font-display text-headline-lg-mobile text-on-surface tabular-nums">8.420</p>
          <div class="w-full h-2 bg-surface-container-lowest rounded-full overflow-hidden">
            <div id="steps-progress-bar" class="h-full bg-primary rounded-full transition-all duration-surface-enter" style="width: 84%;"></div>
          </div>
          <span id="steps-goal-label" class="font-label text-label-sm text-outline tabular-nums">84% van 10.000</span>
        </div>
      </article>
    </section>

    <!-- Training van vandaag -->
    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-start justify-between gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs">
          <span class="font-label text-label-sm text-primary">Training van vandaag</span>
          <h2 class="font-title text-title-md text-on-surface">Dag 4: Buikspieren &amp; Kettlebell</h2>
          <p class="font-body text-body-md text-on-surface-variant">Mat + 12 kg kettlebell · 17 min</p>
        </div>
        <span id="workout-status-badge" class="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface-container-high text-on-surface-variant font-label text-label-sm shrink-0">Openstaand</span>
      </header>
      <footer class="flex items-center gap-gutter-sm">
        <button id="btn-toggle-workout" type="button" class="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors duration-state-change rounded-md px-gutter-lg py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span>
          <span id="workout-btn-label" class="font-label text-label-lg">Training afvinken</span>
        </button>
        <a href="#training" class="inline-flex items-center justify-center gap-gutter-xs bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest rounded-md px-gutter-md py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="font-label text-label-lg">Bekijken</span>
        </a>
      </footer>
    </article>

    <!-- Avondregistratie -->
    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h2 class="font-title text-title-md text-on-surface">Avondregistratie</h2>
          <p class="font-body text-body-md text-on-surface-variant">Herinnering dagelijks om 20:00</p>
        </div>
        <span class="material-symbols-outlined text-on-surface-variant" aria-hidden="true">nights_stay</span>
      </header>
      <form id="evening-checkin-form" class="flex flex-col gap-gutter-md">
        <div class="grid grid-cols-2 gap-gutter-md">
          <label class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-on-surface-variant">Stappen</span>
            <div class="relative flex items-center">
              <span class="material-symbols-outlined absolute left-gutter-md text-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">footprint</span>
              <input id="input-steps" type="text" inputmode="numeric" value="8420" placeholder="10000" class="w-full bg-surface-container-lowest text-on-surface placeholder-outline border border-outline-variant rounded-md pl-10 pr-gutter-sm py-gutter-md font-mono text-mono-sm tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
            </div>
          </label>
          <label class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-on-surface-variant">Gewicht (kg)</span>
            <div class="relative flex items-center">
              <span class="material-symbols-outlined absolute left-gutter-md text-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">scale</span>
              <input id="input-weight" type="text" inputmode="decimal" value="93,8" placeholder="93,8" class="w-full bg-surface-container-lowest text-on-surface placeholder-outline border border-outline-variant rounded-md pl-10 pr-gutter-sm py-gutter-md font-mono text-mono-sm tabular-nums focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none" />
            </div>
          </label>
        </div>
        <footer class="flex items-center justify-between gap-gutter-md">
          <span id="checkin-feedback" class="font-label text-label-sm text-success" hidden>Opgeslagen voor vandaag</span>
          <button id="btn-save-checkin" type="submit" class="ml-auto inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors duration-state-change rounded-md px-gutter-lg py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            <span class="font-label text-label-lg">Meting opslaan</span>
          </button>
        </footer>
      </form>
    </article>

    <!-- Gewichtsverloop -->
    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h2 class="font-title text-title-md text-on-surface">Gewichtsverloop</h2>
          <p class="font-body text-body-md text-on-surface-variant text-balance">Start 95,0 → 85–90 kg</p>
        </div>
      </header>
      <div class="w-full bg-surface-container-lowest rounded-md p-gutter-md border border-outline-variant">
        <svg viewBox="0 0 300 100" class="w-full h-28 overflow-visible" role="img" aria-label="Gewichtsgrafiek van 95,0 naar 93,8 kg">
          <rect x="0" y="72" width="300" height="22" class="fill-success-container opacity-30" rx="4"></rect>
          <line x1="0" y1="72" x2="300" y2="72" stroke="#4AE176" stroke-width="1" stroke-dasharray="4 4" opacity="0.6"></line>
          <text x="4" y="86" fill="#6BFF8F" font-size="9" font-family="Spline Sans Mono, monospace">Streef 85–90 kg</text>
          <line x1="0" y1="20" x2="300" y2="20" stroke="#424750" stroke-width="1" stroke-dasharray="2 4"></line>
          <line x1="0" y1="46" x2="300" y2="46" stroke="#424750" stroke-width="1" stroke-dasharray="2 4"></line>
          <polyline fill="none" stroke="#CCFF80" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="10,20 55,24 100,22 145,30 190,34 235,38 285,42"></polyline>
          <circle cx="285" cy="42" r="4.5" fill="#CCFF80" stroke="#101418" stroke-width="2"></circle>
          <text x="266" y="34" fill="#CCFF80" font-size="10" font-weight="600" font-family="Spline Sans Mono, monospace">93,8</text>
        </svg>
      </div>
    </article>

    <!-- Eerdere registraties -->
    <section aria-label="Eerdere registraties" class="flex flex-col gap-gutter-sm">
      <div class="flex items-center justify-between px-gutter-xs">
        <h2 class="font-title text-title-md text-on-surface">Eerdere registraties</h2>
        <span class="font-label text-label-sm text-on-surface-variant">Tik om te wijzigen</span>
      </div>
      <div class="flex flex-col gap-gutter-sm">
        ${historyRow('Gisteren · 18 dec', '94,0 kg', '10.480 stappen', true, 'check_circle', 'text-success')}
        ${historyRow('Woensdag · 17 dec', '94,3 kg', '9.150 stappen', false, 'check_circle', 'text-success')}
        ${historyRow('Dinsdag · 16 dec', '94,6 kg', '11.210 stappen', false, 'bedtime', 'text-outline')}
      </div>
    </section>`;
}

function historyRow(dag, gewicht, stappen, stappenGoalGehaald, icon, iconColor) {
  const stappenCls = stappenGoalGehaald ? 'text-success' : 'text-on-surface-variant';
  return `
    <div class="bg-surface-container-low rounded-lg px-gutter-lg py-gutter-md border border-outline-variant flex items-center justify-between gap-gutter-md">
      <div class="flex flex-col gap-gutter-xs">
        <span class="font-label text-label-lg text-on-surface">${dag}</span>
        <div class="flex items-center gap-gutter-md">
          <span class="font-mono text-mono-sm text-on-surface-variant tabular-nums">${gewicht}</span>
          <span class="font-mono text-mono-sm ${stappenCls} tabular-nums">${stappen}</span>
        </div>
      </div>
      <div class="flex items-center gap-gutter-sm">
        <span class="material-symbols-outlined ${iconColor} text-title-md" aria-hidden="true">${icon}</span>
        <button type="button" aria-label="Registratie bewerken" class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change">
          <span class="material-symbols-outlined text-body-lg" aria-hidden="true">edit</span>
        </button>
      </div>
    </div>`;
}

export function init(root) {
  const form = root.querySelector('#evening-checkin-form');
  const inputSteps = root.querySelector('#input-steps');
  const inputWeight = root.querySelector('#input-weight');
  const kpiSteps = root.querySelector('#kpi-steps');
  const kpiWeight = root.querySelector('#kpi-weight');
  const stepsBar = root.querySelector('#steps-progress-bar');
  const stepsLabel = root.querySelector('#steps-goal-label');
  const feedback = root.querySelector('#checkin-feedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const rawSteps = parseInt((inputSteps.value || '').replace(/\D/g, ''), 10);
      if (!isNaN(rawSteps)) {
        kpiSteps.textContent = rawSteps.toLocaleString('nl-NL');
        const pct = Math.min(100, Math.round((rawSteps / 10000) * 100));
        stepsBar.style.width = pct + '%';
        stepsLabel.textContent = pct + '% van 10.000';
      }
      const rawWeight = (inputWeight.value || '').trim();
      if (rawWeight) kpiWeight.textContent = rawWeight.replace('.', ',') + ' kg';
      feedback.hidden = false;
      setTimeout(() => (feedback.hidden = true), 2500);
    });
  }

  const btnWorkout = root.querySelector('#btn-toggle-workout');
  const badge = root.querySelector('#workout-status-badge');
  const label = root.querySelector('#workout-btn-label');
  let done = false;
  if (btnWorkout) {
    btnWorkout.addEventListener('click', () => {
      done = !done;
      if (done) {
        badge.textContent = 'Voltooid';
        badge.className = 'inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0';
        label.textContent = 'Training voltooid';
      } else {
        badge.textContent = 'Openstaand';
        badge.className = 'inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface-container-high text-on-surface-variant font-label text-label-sm shrink-0';
        label.textContent = 'Training afvinken';
      }
    });
  }
}
