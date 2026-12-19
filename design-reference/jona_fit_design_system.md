---
name: "Jona Fit"
description: "Donker, sportief en doelgericht iOS-ontwerpsysteem voor persoonlijke kracht-, gewichts- en stappentracking."
---

## Overview

**Jona Fit** is een persoonlijke, sportieve iPhone-webapp (PWA) gebouwd voor focus en consistentie in de avonduren en tijdens korte, krachtige trainingen van maximaal 20 minuten. De interface straalt discipline, rust en directe duidelijkheid uit: diepe antraciet- en leisteentinten vormen een rustig canvas waarop volt-limoen accenten en strakke cijferhiërarchie meteen de aandacht trekken naar wat vandaag telt — stappen, gewicht en de dagelijkse kettlebell- of core-sessie.

De stijl combineert **High-Contrast / Bold** sportieve datavisualisatie met **Minimalism**: geen overbodige decoratie, royale marges voor veilige iPhone-schermranden en een duidelijke scheiding tussen dagelijkse invoer en voortgangsstatistieken.

## Colors

Het palet is volledig ontworpen voor donkere weergave (dark-first). Diepe leisteengrijze oppervlakken (`surface` tot `surface-container-highest`) voorkomen verblinding bij avondgebruik en vermijden puur `#000000` om halatie rondom lichte tekst tegen te gaan.

- **Primary (`#CCFF80`) & Primary Container (`#A3E635`):** Energieke volt-limoen tinten voor primaire acties, actieve tabbladen en voortgangsringen.
- **Surfaces (`#101418` t/m `#32353A`):** Gelaagde antraciet-containers die hiërarchie aanbrengen zonder harde randen.
- **Status (`success`, `warning`, `error`):** Uitsluitend semantisch gebruikt voor behaalde doelen (10.000 stappen, voltooide training), lichtere trainingsopties en waarschuwingen.

```yaml
colors:
  primary: "#CCFF80"
  on-primary: "#213600"
  primary-container: "#A3E635"
  on-primary-container: "#416400"
  secondary: "#AED278"
  on-secondary: "#213600"
  secondary-container: "#355102"
  on-secondary-container: "#A1C46B"
  tertiary: "#FEE7FF"
  on-tertiary: "#462153"
  tertiary-container: "#F3C1FF"
  on-tertiary-container: "#734B80"
  error: "#FFB4AB"
  on-error: "#690005"
  error-container: "#93000A"
  on-error-container: "#FFDAD6"
  background: "#101418"
  on-background: "#E1E2E9"
  surface: "#101418"
  surface-dim: "#101418"
  surface-bright: "#36393F"
  surface-container-lowest: "#0B0E13"
  surface-container-low: "#191C21"
  surface-container: "#1D2025"
  surface-container-high: "#272A2F"
  surface-container-highest: "#32353A"
  on-surface: "#E1E2E9"
  surface-variant: "#424750"
  on-surface-variant: "#C2C6D2"
  outline: "#8C919C"
  outline-variant: "#424750"
  inverse-surface: "#E1E2E9"
  inverse-on-surface: "#2E3036"
  inverse-primary: "#446900"
  shadow: "#000000"
  scrim: "#000000"
  warning: "#FFB95F"
  on-warning: "#472A00"
  warning-container: "#653E00"
  on-warning-container: "#FFDDB8"
  success: "#4AE176"
  on-success: "#003915"
  success-container: "#005321"
  on-success-container: "#6BFF8F"
```

## Typography

De typografie koppelt **Red Hat Text** voor krachtige koppen en kerncijfers aan **Instrument Sans** voor heldere Nederlandse interface-teksten en **Spline Sans Mono** voor timers, herhalingen en exacte meetwaarden (`tabular-nums`). Alle schalen zijn afgestemd op leesbaarheid op een iPhone-scherm.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.3px
  headline-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Red Hat Text"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-lg:
    fontFamily: "Spline Sans Mono"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Ontworpen voor mobiel (390px iPhone-breedte) met een vloeiend 4-koloms raster en ruime veilige marges (`16px` tot `20px` horizontaal, extra ruimte boven- en onderaan voor Dynamic Island en de onderste tabbalk). Een strikte 4px/8px-schaal houdt kaarten, invoervelden en knoppen strak uitgelijnd.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 28px
  page-margin: 16px
```

## Elevation & Depth

Hiërarchie wordt opgebouwd met **Tonal layers** (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`) en subtiele **Low-contrast outlines** (`outline-variant` bij kaarten die interactief zijn of invoer bevatten). Schaduwen blijven minimaal; diepte komt uit contrast tussen containerlagen.

## Shapes

Sportieve maar toegankelijke afrondingen: kaarten gebruiken `lg` (`16px`) of `xl` (`20px`), knoppen en invoervelden `md` (`12px`), en compacte chips of voortgangsbalken `full` (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Beweging is direct en mechanisch zonder decoratieve animaties. Knopdrukken en afvinkacties reageren binnen 100ms; tabwisselingen en schuifpanelen landen vloeiend binnen 200ms. Respecteer altijd `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Toon:** Direct, nuchter en motiverend zonder loze kreten. Nederlands in de tweede persoon of bondige actiewoorden ("Stappen opslaan", "Training afronden", "Lichtere variant").
- **Hoofdletters:** Zinsbegin-hoofdletters (*sentence case*) voor koppen, knoppen en labels.
- **Terminologie:** Gebruik consequent "Training" (niet workout), "Stappen" (niet activiteit), "Fotodagboek" en "Instellingen".
- **Getallen en eenheden:** Gebruik Nederlandse decimale komma's of consistente notatie (`94,2 kg`, `10.000 stappen`, `17 min`) met `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
