import './style.css';
import { registerSW } from 'virtual:pwa-register';

import * as overzicht from './screens/overzicht.js';
import * as training from './screens/training.js';
import * as fotodagboek from './screens/fotodagboek.js';
import * as instellingen from './screens/instellingen.js';

// Service worker registreren (offline na eerste bezoek)
registerSW({ immediate: true });

// --- Schermenregister ------------------------------------------------------
const SCREENS = {
  overzicht: { mod: overzicht, label: 'Overzicht', icon: 'dashboard' },
  training: { mod: training, label: 'Training', icon: 'fitness_center' },
  fotodagboek: { mod: fotodagboek, label: 'Fotodagboek', icon: 'photo_library' },
  instellingen: { mod: instellingen, label: 'Instellingen', icon: 'settings' },
};
const DEFAULT_SCREEN = 'overzicht';

// Tijdelijke placeholderdata voor de shell (Fase 0 — echte data volgt in Fase 1+)
const APP_STATE = {
  cyclusDag: 4,
  cyclusLengte: 14,
  streakDagen: 6,
};

// --- Shell render ----------------------------------------------------------
function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return SCREENS[hash] ? hash : DEFAULT_SCREEN;
}

function renderHeader() {
  return `
    <header class="sticky top-0 z-20 bg-surface border-b border-outline-variant px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md safe-top">
      <div class="flex items-center gap-gutter-md">
        <div class="w-9 h-9 rounded-md bg-primary flex items-center justify-center text-on-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">bolt</span>
        </div>
        <div>
          <h1 class="font-headline text-headline-md text-on-surface">Jona Fit</h1>
          <p class="font-label text-label-sm text-on-surface-variant">Cyclus dag ${APP_STATE.cyclusDag} van ${APP_STATE.cyclusLengte}</p>
        </div>
      </div>
      <div class="inline-flex items-center gap-gutter-xs bg-surface-container px-gutter-md py-gutter-xs rounded-full border border-outline-variant">
        <span class="material-symbols-outlined text-label-lg text-primary" aria-hidden="true">local_fire_department</span>
        <span class="font-mono text-mono-sm text-on-surface tabular-nums">${APP_STATE.streakDagen} dgn</span>
      </div>
    </header>`;
}

function renderNav(active) {
  const tabs = Object.entries(SCREENS)
    .map(([key, { label, icon }]) => {
      const isActive = key === active;
      const cls = isActive
        ? 'bg-surface-container-high text-primary'
        : 'text-on-surface-variant hover:text-on-surface';
      const fill = isActive ? 'is-filled' : '';
      return `
        <a href="#${key}" role="tab" aria-selected="${isActive}" class="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs rounded-md ${cls} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md ${fill}" aria-hidden="true">${icon}</span>
          <span class="font-label text-label-sm">${label}</span>
        </a>`;
    })
    .join('');

  return `
    <nav aria-label="Hoofdnavigatie" class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-surface-container-low border-t border-outline-variant px-gutter-sm pt-gutter-sm pb-gutter-lg safe-bottom">
      <div role="tablist" aria-label="App-schermen" class="grid grid-cols-4 gap-gutter-xs">${tabs}</div>
    </nav>`;
}

function render() {
  const route = currentRoute();
  const screen = SCREENS[route].mod;
  const app = document.getElementById('app');

  app.innerHTML = `
    <div class="min-h-screen flex flex-col max-w-md mx-auto bg-surface relative pb-28">
      ${renderHeader()}
      <main id="screen" class="flex-1 px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
        ${screen.render(APP_STATE)}
      </main>
      ${renderNav(route)}
    </div>`;

  // Scherm-specifieke interacties koppelen
  if (typeof screen.init === 'function') {
    screen.init(document.getElementById('screen'), APP_STATE);
  }

  // Terug naar boven bij schermwissel
  window.scrollTo(0, 0);
  document.title = `Jona Fit — ${SCREENS[route].label}`;
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
// Fallback als DOMContentLoaded al gepasseerd is (module laadt async)
if (document.readyState !== 'loading') render();
