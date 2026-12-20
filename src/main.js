import './style.css';
import { registerSW } from 'virtual:pwa-register';

import * as overzicht from './screens/overzicht.js';
import * as training from './screens/training.js';
import * as oefeningen from './screens/oefeningen.js';
import * as fotodagboek from './screens/fotodagboek.js';
import * as instellingen from './screens/instellingen.js';
import { laadAppStatus } from './data/model.js';

registerSW({ immediate: true });

const SCREENS = {
  overzicht: { mod: overzicht, label: 'Overzicht', icon: 'dashboard' },
  training: { mod: training, label: 'Training', icon: 'fitness_center' },
  oefeningen: { mod: oefeningen, label: 'Oefeningen', icon: 'menu_book' },
  fotodagboek: { mod: fotodagboek, label: 'Fotodagboek', icon: 'photo_library' },
  instellingen: { mod: instellingen, label: 'Instellingen', icon: 'settings' },
};
const DEFAULT_SCREEN = 'overzicht';

let appState = null; // gevuld door laadAppStatus()

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return SCREENS[hash] ? hash : DEFAULT_SCREEN;
}

function renderMenuItems(active) {
  return Object.entries(SCREENS)
    .map(([key, { label, icon }]) => {
      const isActive = key === active;
      const cls = isActive ? 'bg-surface-container-high text-primary' : 'text-on-surface hover:bg-surface-container';
      return `
        <a href="#${key}" role="menuitem" class="flex items-center gap-gutter-md px-gutter-md py-gutter-sm rounded-md ${cls} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md ${isActive ? 'is-filled' : ''}" aria-hidden="true">${icon}</span>
          <span class="font-label text-label-lg">${label}</span>
        </a>`;
    })
    .join('');
}

function renderHeader(state, active) {
  return `
    <header class="sticky top-0 z-20 bg-surface border-b border-outline-variant px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md safe-top relative">
      <div class="flex items-center gap-gutter-md">
        <img src="icons/icon-192.png" alt="Jona Fit logo" class="w-9 h-9 rounded-md" />
        <div>
          <h1 class="font-headline text-headline-md text-on-surface">Jona Fit</h1>
          <p class="font-label text-label-sm text-on-surface-variant">Cyclus dag ${state.cyclusDag} van ${state.cyclusLengte}</p>
        </div>
      </div>
      <div class="flex items-center gap-gutter-sm">
        <div class="inline-flex items-center gap-gutter-xs bg-surface-container px-gutter-md py-gutter-xs rounded-full border border-outline-variant">
          <span class="material-symbols-outlined text-label-lg text-primary" aria-hidden="true">local_fire_department</span>
          <span class="font-mono text-mono-sm text-on-surface tabular-nums">${state.streak} dgn</span>
        </div>
        <button id="menu-knop" type="button" aria-label="Menu" aria-haspopup="true" aria-expanded="false" class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high active:scale-95 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">menu</span>
        </button>
      </div>
      <div id="menu-paneel" role="menu" aria-label="Schermen" class="hidden absolute right-page-margin top-full mt-gutter-xs w-56 z-40 bg-surface-container-low border border-outline-variant rounded-lg shadow-lg p-gutter-xs flex flex-col gap-gutter-xs">
        ${renderMenuItems(active)}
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
        <a href="#${key}" role="tab" aria-selected="${isActive}" class="flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs px-0.5 rounded-md ${cls} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span class="material-symbols-outlined text-title-md ${fill}" aria-hidden="true">${icon}</span>
          <span class="font-label text-[10px] leading-tight text-center w-full truncate">${label}</span>
        </a>`;
    })
    .join('');

  return `
    <nav aria-label="Hoofdnavigatie" class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-surface-container-low border-t border-outline-variant px-gutter-sm pt-gutter-sm pb-gutter-lg safe-bottom">
      <div role="tablist" aria-label="App-schermen" class="grid grid-cols-5 gap-gutter-xs">${tabs}</div>
    </nav>`;
}

// Herlaadt de data en tekent het huidige scherm opnieuw (scrollpositie behouden).
async function rerender() {
  appState = await laadAppStatus();
  render({ keepScroll: true });
}

function render({ keepScroll = false } = {}) {
  const route = currentRoute();
  const screen = SCREENS[route].mod;
  const app = document.getElementById('app');
  const vorigeScroll = window.scrollY;

  app.innerHTML = `
    <div class="min-h-screen flex flex-col max-w-md mx-auto bg-surface relative pb-28">
      ${renderHeader(appState, route)}
      <main id="screen" class="flex-1 px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
        ${screen.render(appState)}
      </main>
      ${renderNav(route)}
    </div>`;

  // Dropdown-menu bovenaan (alternatief voor de bottom-nav).
  const menuKnop = document.getElementById('menu-knop');
  const menuPaneel = document.getElementById('menu-paneel');
  menuKnop?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = menuPaneel.classList.toggle('hidden') === false;
    menuKnop.setAttribute('aria-expanded', String(open));
  });

  if (typeof screen.init === 'function') {
    screen.init(document.getElementById('screen'), { state: appState, rerender });
  }

  window.scrollTo(0, keepScroll ? vorigeScroll : 0);
  document.title = `Jona Fit — ${SCREENS[route].label}`;
}

window.addEventListener('hashchange', () => render({ keepScroll: false }));

async function boot() {
  appState = await laadAppStatus();
  render();
  // Dropdown sluiten bij klik ergens buiten (één globale listener).
  document.addEventListener('click', () => {
    const paneel = document.getElementById('menu-paneel');
    if (paneel && !paneel.classList.contains('hidden')) {
      paneel.classList.add('hidden');
      document.getElementById('menu-knop')?.setAttribute('aria-expanded', 'false');
    }
  });
}

boot();
