// Instellingen — Fase 0: statische shell met demo-interacties.
// Fase 4 persisteert profiel/doel, genereert echte .ics en back-up import/export.

export function render() {
  return `
    <h2 class="font-headline text-headline-lg-mobile text-on-surface">Instellingen</h2>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h3 class="font-title text-title-md text-on-surface">Persoonlijk profiel</h3>
          <p class="font-body text-body-md text-on-surface-variant">37 jaar · 187 cm · Conditie gemiddeld</p>
        </div>
        <span class="material-symbols-outlined text-primary text-title-md" aria-hidden="true">person</span>
      </header>
      <div class="grid grid-cols-2 gap-gutter-md pt-gutter-xs">
        <div class="bg-surface-container-low rounded-md p-gutter-md border border-outline-variant">
          <span class="font-label text-label-sm text-on-surface-variant">Startgewicht</span>
          <p class="font-mono text-mono-sm text-on-surface tabular-nums">95,0 kg</p>
        </div>
        <div class="bg-surface-container-low rounded-md p-gutter-md border border-outline-variant">
          <span class="font-label text-label-sm text-on-surface-variant">Streefbereik</span>
          <p class="font-mono text-mono-sm text-primary tabular-nums">85 – 90 kg</p>
        </div>
      </div>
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
        <span id="step-goal-value" class="font-mono text-headline-md text-primary tabular-nums">10.000</span>
        <button id="btn-goal-plus" type="button" aria-label="Stappendoel verhogen met 500" class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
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
      </footer>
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
        <button type="button" class="inline-flex items-center justify-center gap-gutter-xs bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest rounded-md px-gutter-md py-gutter-md">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">upload</span>
          <span class="font-label text-label-lg">Exporteer</span>
        </button>
        <button type="button" class="inline-flex items-center justify-center gap-gutter-xs bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest rounded-md px-gutter-md py-gutter-md">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">download</span>
          <span class="font-label text-label-lg">Importeer</span>
        </button>
      </footer>
    </article>

    <div class="pt-gutter-sm">
      <button type="button" class="w-full inline-flex items-center justify-center gap-gutter-sm bg-error-container text-on-error-container rounded-md px-gutter-lg py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">delete_forever</span>
        <span class="font-label text-label-lg">Lokale gegevens wissen</span>
      </button>
    </div>`;
}

export function init(root) {
  let goal = 10000;
  const goalEl = root.querySelector('#step-goal-value');
  const btnMinus = root.querySelector('#btn-goal-minus');
  const btnPlus = root.querySelector('#btn-goal-plus');

  btnMinus?.addEventListener('click', () => {
    goal = Math.max(2000, goal - 500);
    goalEl.textContent = goal.toLocaleString('nl-NL');
  });
  btnPlus?.addEventListener('click', () => {
    goal = Math.min(30000, goal + 500);
    goalEl.textContent = goal.toLocaleString('nl-NL');
  });

  const btnIcs = root.querySelector('#btn-ics');
  const icsLabel = root.querySelector('#ics-label');
  btnIcs?.addEventListener('click', () => {
    icsLabel.textContent = '.ics-bestand klaargezet';
    setTimeout(() => (icsLabel.textContent = 'Agenda-afspraken (.ics) maken'), 2500);
  });
}
