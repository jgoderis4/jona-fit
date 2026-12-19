// Fotodagboek — Fase 0: statische shell met placeholders.
// Fase 3 koppelt echte foto's (blobs in IndexedDB) aan datum + daggewicht.

function photoPlaceholder() {
  return `
    <div class="w-full h-full flex items-center justify-center bg-surface-container-lowest text-outline">
      <span class="material-symbols-outlined" style="font-size:40px" aria-hidden="true">person</span>
    </div>`;
}

export function render() {
  return `
    <section aria-label="Progressiefoto toevoegen" class="flex flex-col gap-gutter-md">
      <div class="flex flex-col gap-gutter-xs">
        <h2 class="font-headline text-headline-lg-mobile text-on-surface">Fotodagboek</h2>
        <p class="font-body text-body-md text-on-surface-variant">Foto's blijven lokaal op je toestel en worden gekoppeld aan je daggewicht.</p>
      </div>
      <div class="grid grid-cols-2 gap-gutter-md">
        <button type="button" class="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary hover:bg-primary-container active:scale-95 transition-colors duration-state-change rounded-md px-gutter-md py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">photo_camera</span>
          <span class="font-label text-label-lg">Foto maken</span>
        </button>
        <button type="button" class="inline-flex items-center justify-center gap-gutter-sm bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest active:scale-95 transition-colors duration-state-change rounded-md px-gutter-md py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">add_photo_alternate</span>
          <span class="font-label text-label-lg">Filmrol</span>
        </button>
      </div>
    </section>

    <article class="bg-surface-container rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
      <header class="flex items-center justify-between gap-gutter-sm">
        <div>
          <h3 class="font-title text-title-md text-on-surface">Naast elkaar vergelijken</h3>
          <p class="font-body text-body-md text-on-surface-variant">Verschil: -1,2 kg in 14 dagen</p>
        </div>
        <span class="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-success-container text-on-success-container font-mono text-mono-sm tabular-nums">-1,2 kg</span>
      </header>
      <div class="grid grid-cols-2 gap-gutter-md">
        <div class="flex flex-col gap-gutter-xs">
          <div class="aspect-[3/4] w-full rounded-md overflow-hidden bg-surface-container-lowest border border-outline-variant">${photoPlaceholder()}</div>
          <div class="flex items-center justify-between">
            <span class="font-label text-label-sm text-on-surface">1 dec</span>
            <span class="font-mono text-mono-sm text-on-surface-variant tabular-nums">95,0 kg</span>
          </div>
        </div>
        <div class="flex flex-col gap-gutter-xs">
          <div class="aspect-[3/4] w-full rounded-md overflow-hidden bg-surface-container-lowest border border-primary">${photoPlaceholder()}</div>
          <div class="flex items-center justify-between">
            <span class="font-label text-label-sm text-primary">15 dec</span>
            <span class="font-mono text-mono-sm text-primary tabular-nums">93,8 kg</span>
          </div>
        </div>
      </div>
    </article>

    <section aria-label="Opgeslagen foto's" class="flex flex-col gap-gutter-sm">
      <div class="flex items-center justify-between px-gutter-xs">
        <h3 class="font-title text-title-md text-on-surface">Lokaal archief (2)</h3>
        <span class="font-label text-label-sm text-on-surface-variant">Maandelijkse herinnering aan</span>
      </div>
      <div class="flex flex-col gap-gutter-sm">
        ${archiveRow('15 december 2026', '93,8 kg · Voorzijde', 'text-primary')}
        ${archiveRow('1 december 2026', '95,0 kg · Startmeting', 'text-on-surface-variant')}
      </div>
    </section>`;
}

function archiveRow(datum, meta, metaColor) {
  return `
    <div data-photo-row class="bg-surface-container-low rounded-lg p-gutter-md border border-outline-variant flex items-center justify-between gap-gutter-md">
      <div class="flex items-center gap-gutter-md">
        <div class="w-12 h-16 rounded-sm overflow-hidden bg-surface-container-lowest">${photoPlaceholder()}</div>
        <div class="flex flex-col gap-gutter-xs">
          <span class="font-label text-label-lg text-on-surface">${datum}</span>
          <span class="font-mono text-mono-sm ${metaColor} tabular-nums">${meta}</span>
        </div>
      </div>
      <button data-delete-photo type="button" aria-label="Foto verwijderen" class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high text-on-surface hover:bg-error-container hover:text-on-error-container transition-colors duration-state-change">
        <span class="material-symbols-outlined text-body-lg" aria-hidden="true">delete</span>
      </button>
    </div>`;
}

export function init(root) {
  root.querySelectorAll('[data-delete-photo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('[data-photo-row]')?.remove();
    });
  });
}
