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

## Schermen

Vijf tabs: **Overzicht**, **Training**, **Oefeningen** (bibliotheek + **zelf oefeningen toevoegen**), **Fotodagboek**, **Instellingen**.

**Eigen oefeningen:** toevoegen op naam; met een YouTube Data API-sleutel (in Instellingen) haalt de app de demo-video **automatisch** op (`src/data/youtube.js`), anders plak je zelf een link. Met de optie "opnemen in trainingen" verschijnen ze in het juiste blok (buik/boven) van de routines, inclusief reps en rondes.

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

- **Fase 0 — projectopzet: klaar.** PWA-shell, 4 schermen, design system, lokale fonts, offline service worker, iconen.
- **Fase 1 — data-laag + dagelijkse registratie: klaar.** Echte opslag in IndexedDB (`src/data/`): gewicht/stappen opslaan, bewerken, verwijderen; KPI's, gewichtsdelta, stappen-%, dynamische grafiek, training afvinken + streak, cyclusdag, stappendoel en "data wissen".
- **Fase 2 — trainingsinhoud: klaar.** 14-daagse cyclus als data (`src/data/trainingen.js`): kettlebell-bovenlichaam + military-calisthenics-buikspieren. Training-scherm toont de sessie van vandaag met spierlabels, stille demo, reps (normaal/licht), rondes afvinken + afronden (persistent, telt mee voor streak). Inhoudsvoorstel staat in [TRAINING-PLAN.md](./TRAINING-PLAN.md).
- **Demo per oefening:** echte ingesloten YouTube-demo (gedempt, loop) via de YouTube IFrame-API, met spierlabel erover. Valt automatisch terug op een stille animatie als een video insluiten blokkeert. Alle 21 oefeningen hebben een `videoId`. (Muted auto-play lukt op iOS meestal; soms is één tik nodig.)

- **Fase 3 — Fotodagboek: klaar.** Foto's maken/kiezen → als blob in IndexedDB met datum + daggewicht + label; archief met miniaturen; naast elkaar vergelijken (oudste vs. nieuwste of eigen selectie) met gewichtsdelta; selecteren en verwijderen.

- **Fase 4 — Instellingen, back-up & herinneringen: klaar.** Profiel bewerken (persistent), stappendoel, **.ics-generatie** (dagelijks 20:00 + maandelijkse fotoherinnering, `src/data/backup.js`), **back-up export/import** inclusief foto's (JSON met base64), lokale gegevens wissen.

Volgende: **Fase 5 — PWA-polish & hosting** (installeren op iPhone/iPad via HTTPS, laatste checks). Zie de roadmap in [PRD.md](./PRD.md).

### Data-laag (Fase 1)

```
src/data/
  db.js       IndexedDB-wrapper (stores: dagregistraties, fotos, instellingen)
  model.js    datumhelpers + afgeleide status (cyclusdag, streak, delta, grafiekreeks)
```
Standaardwaarden (profiel, startgewicht 95 kg, streef 85–90, doel 10.000) worden bij eerste gebruik gezaaid.
