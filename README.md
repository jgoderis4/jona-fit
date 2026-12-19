# Jona Fit

Persoonlijke, installeerbare iPhone/iPad-webapp (PWA) voor gewicht, stappen, dagelijkse training en progressiefoto's. Alles lokaal, offline bruikbaar.

Zie [PRD.md](./PRD.md) voor product- en planningsdetails.

## Stack

- **Vite** (build + dev server)
- **Vanilla JS** (geen framework) met hash-routing voor 4 schermen
- **Tailwind CSS** — design tokens uit het Stitch design system (`tailwind.config.js`)
- **Lokale fonts** via `@fontsource` (Red Hat Text, Instrument Sans, Spline Sans Mono) + Material Symbols — werkt offline
- **vite-plugin-pwa** — service worker + manifest voor installatie en offline
- **idb** — (vanaf Fase 1) IndexedDB-opslag

## Commando's

```bash
npm install        # dependencies installeren
npm run dev        # dev-server met hot reload
npm run build      # productie-build naar dist/
npm run preview    # gebouwde app lokaal bekijken
```

Lokaal op iPhone/iPad testen: host `dist/` via HTTPS, open in Safari → Deel → **Zet op beginscherm**.

## Projectstructuur

```
index.html              App-shell entry
src/
  main.js               Router + shell (header, tab-navigatie)
  style.css             Fonts, Tailwind, basis-stijl, safe-areas
  screens/              Eén module per scherm (render + init)
    overzicht.js
    training.js
    fotodagboek.js
    instellingen.js
scripts/gen-icons.mjs   Genereert PWA-iconen (geen externe deps)
public/icons/           Gegenereerde app-iconen
design-reference/       Originele Stitch-mockups + design system
```

## Status

**Fase 0 — projectopzet: klaar.** Werkende PWA-shell met alle 4 schermen, design system, lokale fonts, offline service worker en iconen. Interacties zijn nog demo (geen opslag).

Volgende: **Fase 1 — data-laag (IndexedDB) + echte dagelijkse registratie.** Zie de roadmap in [PRD.md](./PRD.md).
