# PRD — Jona Fit

**Versie:** 0.1 (concept)
**Datum:** 19 december 2026
**Status:** Ter review
**Eigenaar:** Jonathan

---

## 1. Samenvatting

Jona Fit is een persoonlijke, installeerbare iPhone-webapp (PWA) om **gewicht**, **stappen**, **dagelijkse training** en **progressiefoto's** bij te houden. Doel van de gebruiker: afvallen (95 kg → 85–90 kg), zichtbaardere/sterkere buikspieren en algemene krachtopbouw, met korte sessies van maximaal 20 minuten.

Er zijn twee inputs die dit PRD samenbrengt:

1. **Briefing** (`Jona-Fit-briefing.md`) — functionele wensen, profiel, materiaal, privacy.
2. **Stitch-ontwerp** (`stitch_project_visualizer`) — een volledig design system + 4 uitgewerkte schermen (Overzicht, Training, Fotodagboek, Instellingen) als statische HTML-prototypes.

**Belangrijkste conclusie:** het ontwerp is af en consistent, maar de schermen zijn **mockups** — alle interactie is demo-JavaScript zonder opslag. De volgende stap is deze prototypes omzetten naar één werkende PWA met echte persistente opslag (IndexedDB), offline-werking en installatie op de iPhone. Dit PRD beschrijft die stap met een concrete roadmap.

---

## 2. Gebruiker & doelen

| | |
|---|---|
| Gebruiker | 1 persoon (Jonathan), geen accounts of multi-user |
| Leeftijd / lengte | 37 jaar · 187 cm |
| Startgewicht | 95 kg |
| Streefbereik | 85–90 kg |
| Conditie | Gemiddeld, geen blessures |
| Materiaal | Mat + lichaamsgewicht · kettlebell 12 kg · dumbbell 8 kg |
| Trainingsfocus | Buikspieren (lichaamsgewicht) + bovenlichaam (kettlebell, rug/borst) |
| Tijdsbudget | Max. 20 min/dag (huidige cyclus ± 17 min) |
| Taal | Nederlandstalige interface, oefenvideo's in elke taal |

**Succescriteria (product):**
- Elke avond in < 30 sec gewicht + stappen invoeren en training afvinken.
- Gewichtsverloop in één oogopslag zichtbaar t.o.v. het streefbereik.
- Maandelijkse progressiefoto vergelijkbaar naast een eerdere foto.
- App werkt offline na installatie en verliest geen gegevens bij normaal gebruik.

---

## 3. Scope

### In scope (v1)
- 4 schermen conform ontwerp: Overzicht, Training, Fotodagboek, Instellingen.
- Dagelijkse registratie van gewicht + stappen (handmatig), met bewerken/verwijderen.
- Trainingscyclus van 14 dagen met timer, afvinkbare rondes en lichtere variant.
- Progressiefoto's: maken/kiezen, koppelen aan datum + daggewicht, naast elkaar vergelijken, lokaal verwijderen.
- Instellingen: stappendoel, .ics-herinneringen, back-up export/import, lokale data wissen.
- Volledig lokale opslag (IndexedDB), offline-werking, PWA-installatie.

### Uit scope (v1 — bewust later)
- Automatische achtergrond-pushmeldingen (vervangen door .ics-agenda-afspraken).
- Automatisch stappen uit HealthKit/Apple Health importeren (handmatige invoer blijft).
- Account, cloudsync of multi-device.
- Social/deel-functies, voeding/calorieën, coaching-AI.

---

## 4. Ontwerpuitgangspunten (uit het design system)

Deze zijn al vastgelegd en moeten 1-op-1 worden overgenomen in de productie-app:

- **Stijl:** dark-first, sportief, high-contrast + minimalistisch. Geen puur zwart (`#101418` als basis) om halatie te vermijden.
- **Primair accent:** volt-limoen `#CCFF80` (acties, actieve tabs, voortgang). Semantische kleuren alleen voor status (success/warning/error).
- **Typografie:** Red Hat Text (koppen/cijfers), Instrument Sans (interface), Spline Sans Mono (timers, metingen — `tabular-nums`).
- **Layout:** mobiel 390px, veilige marges voor Dynamic Island + onderste tabbalk, 4/8px-schaal.
- **Taal & toon:** Nederlands, tweede persoon of bondige actiewoorden, *sentence case*. Decimale komma (`93,8 kg`), duizendtallen met punt (`10.000`).
- **Iconografie:** Material Symbols Outlined.
- **Navigatie:** vaste onderste tabbalk met 4 bestemmingen.
- **Motion:** direct en mechanisch (100 ms state-change, 200 ms surface-enter); respecteer `prefers-reduced-motion`.

---

## 5. Functionele requirements per scherm

### 5.1 Overzicht (home)
- **Header:** app-logo + "Cyclus dag X van 14", streak-badge (aantal dagen op rij).
- **KPI-strip:** huidig gewicht (met delta t.o.v. vorige meting en doelbereik) + stappen vandaag (met voortgangsbalk en % van dagdoel).
- **Training van vandaag:** titel + materiaal + duur, status-badge (Openstaand/Voltooid), knop "Training afvinken" en "Bekijken" (→ Training).
- **Avondregistratie:** formulier met stappen + gewicht, knop "Meting opslaan", bevestigingsfeedback. Herinneringstekst "dagelijks om 20:00".
- **Gewichtsverloop:** grafiek met streefband 85–90 kg, periodewissel (14 dgn / Alles).
- **Eerdere registraties:** lijst van recente dagen (gewicht, stappen, trainingsstatus), elk bewerkbaar.

**Van mockup → echt:** waarden komen uit IndexedDB i.p.v. hardcoded; grafiek tekent echte reeks; "afvinken" en "opslaan" persisteren; streak en cyclusdag worden berekend.

### 5.2 Training
- **Sessiekop:** dagnummer + duur, titel, materiaalsamenvatting.
- **Timer:** afteltimer (start/pauze/hervat/reset) in mono-cijfers.
- **Lichtere variant:** toggle die reps/tijd per oefening naar lichtere waarden zet (data-attributen `data-normal`/`data-light` zijn al in het ontwerp aanwezig).
- **Blokken:** Opwarming → Buikspieren (rondes) → Bovenlichaam (rondes) → Rustige afsluiting. Per oefening: naam, richtaantal reps/tijd, techniekbeschrijving, videolink (opent externe zoekopdracht/YouTube), afvinkbare rondeknoppen.
- **Afronden:** knop "Training afronden" die de dag als voltooid markeert (koppelt terug aan Overzicht).

**Van mockup → echt:** trainingsinhoud komt uit een content-datamodel (zie §7), niet uit statische HTML; afgevinkte rondes en voltooiing worden opgeslagen; de getoonde training volgt de 14-daagse cyclus op basis van de datum.

### 5.3 Fotodagboek
- **Vastleggen:** "Foto maken" (camera) en "Filmrol" (`<input type="file" accept="image/*" capture>`).
- **Vergelijken:** twee foto's naast elkaar met datum + daggewicht en gewichtsverschil.
- **Archief:** lijst van opgeslagen foto's (miniatuur, datum, gewicht, label), per foto verwijderen (met bevestiging).
- **Herinnering:** maandelijkse fotoherinnering (via .ics).

**Van mockup → echt:** foto's worden als blob in IndexedDB bewaard (niet als `images/*.png`), gekoppeld aan datum + daggewicht; miniaturen via `URL.createObjectURL`; selectie van 2 foto's voor vergelijking; echte verwijdering met bevestiging.

### 5.4 Instellingen
- **Profiel:** leeftijd, lengte, conditie, startgewicht, streefbereik (bewerkbaar).
- **Dagdoel stappen:** instelbaar in stappen van 500 (ondergrens 2.000, bovengrens 30.000; standaard 10.000).
- **Herinneringen:** genereer `.ics` voor dagelijkse 20:00-herinnering (gewicht & stappen) + maandelijkse fotoherinnering; gebruiker voegt zelf toe aan iPhone-agenda.
- **Back-up:** exporteer/importeer volledige back-up **inclusief foto's** (JSON + blobs).
- **Data wissen:** gescheiden, rood gemarkeerde destructieve actie met bevestiging.

**Van mockup → echt:** instellingen persisteren; .ics wordt echt gegenereerd en gedownload; export/import schrijft/leest de volledige IndexedDB inclusief fotoblobs.

---

## 6. Niet-functionele requirements

- **PWA:** `manifest.json` (naam "Jona Fit", icoon, dark theme-color, `display: standalone`), service worker voor offline caching van de app-shell.
- **Offline:** volledig bruikbaar zonder internet na eerste installatie; alleen externe oefenvideo's vragen verbinding.
- **Opslag:** alle data en foto's lokaal in **IndexedDB**. Geen data verlaat het toestel.
- **Privacy:** geen tracking, geen externe calls behalve fonts/CDN (bij voorkeur zelf hosten) en video-links. Waarschuw dat iOS lokale sitegegevens kan wissen → back-up aanraden.
- **Performance:** eerste render < 1 s op iPhone; interacties < 100 ms.
- **Toegankelijkheid:** semantische HTML, `aria`-labels (al aanwezig in ontwerp), focus-states, `prefers-reduced-motion`, voldoende contrast (dark palette is hierop ontworpen).
- **iOS-specifiek:** `viewport-fit=cover` + safe-area insets; "Zet op beginscherm" via Safari.

---

## 7. Datamodel (IndexedDB)

Voorstel voor object stores:

| Store | Sleutel | Velden |
|---|---|---|
| `dagregistraties` | `datum` (YYYY-MM-DD) | `gewichtKg`, `stappen`, `trainingVoltooid`, `trainingId`, `rondesAfgevinkt[]`, `aangemaakt`, `gewijzigd` |
| `fotos` | `id` (auto) | `datum`, `blob`, `gewichtKg`, `label` (bv. Voorzijde/Start), `aangemaakt` |
| `instellingen` | `key` | `stappendoel`, `profiel{…}`, `startgewicht`, `streefMin`, `streefMax`, `cyclusStartdatum` |
| `trainingen` (content) | `id` | `dag`, `titel`, `duurMin`, `materiaal[]`, `blokken[]` (oefeningen met `naam`, `repsNormaal`, `repsLicht`, `techniek`, `videoUrl`, `rondes`) |

De trainingscyclus (14 dagen) staat als **statische content** in de app (JSON), zodat hij offline beschikbaar is en los van de gebruikersdata kan worden bijgewerkt.

---

## 8. Trainingscontent — model & inspiratie

- **Cyclus:** 14 trainingen van ± 17 min, afwisselend buikspieren + bovenlichaam, met rustige/herstel-accenten. Welke training "vandaag" is, volgt uit `(vandaag − cyclusStartdatum) mod 14`.
- **Structuur per sessie:** opwarming (± 2 min) → 1–2 werkblokken met rondes → rustige afsluiting (± 2 min).
- **Lichtere variant:** elke oefening heeft een normale en een lichtere set reps/tijd; de toggle schakelt alles tegelijk (ontwerp ondersteunt dit al).
- **Veiligheid:** een gewicht/beweging is alleen geschikt als de techniek beheerst wordt; videolink per oefening voor techniek.
- **Inspiratiebron — BetterMe (men):** bruikbaar als referentie voor opbouw en oefenkeuze, niet om 1-op-1 te kopiëren:
  - A/B-structuur voor full-body met beperkt materiaal (bv. goblet squats, rows, overhead press in A; Romanian deadlift, push-ups, lateral raises in B).
  - Strength- vs. hypertrophy-accent, aanpasbaar naar bodyweight-only.
  - Bodyweight-routines zijn effectief voor dit niveau; kettlebell/dumbbell als progressie.
  - *Let op:* de exacte in-app-programma's van BetterMe zijn niet publiek; gebruik de blog-structuren als richtlijn en stem reps/gewichten af op 12 kg kettlebell / 8 kg dumbbell.

**Actie:** de 14 sessies concreet uitschrijven (oefening, reps normaal/licht, techniek, videolink) als `trainingen.json`. Dit is content-werk dat los van de bouw kan lopen.

---

## 9. Technische architectuur

**Aanbevolen aanpak:** behoud de bestaande Stitch-HTML/Tailwind als visuele basis en bouw er één single-page PWA omheen.

- **Frontend:** vanilla HTML/CSS/JS of een lichte opzet (Vite). Geen zwaar framework nodig voor deze omvang.
- **Styling:** Tailwind-config uit het ontwerp hergebruiken. **Let op:** de mockups laden Tailwind via `cdn.tailwindcss.com` — voor productie/offline overstappen naar een gebouwde CSS-bundel (geen CDN). Idem fonts lokaal hosten voor offline.
- **Routing:** 4 schermen als tabs binnen één pagina (hash-routing, zoals de `#overzicht`/`#training`/… links in het ontwerp).
- **Data-laag:** dunne IndexedDB-wrapper (bv. `idb`) met de stores uit §7.
- **State:** één centrale datastore-module; schermen renderen uit opgeslagen data.
- **Service worker:** cache app-shell + content; network-only voor externe video's.
- **.ics-generatie:** client-side string-opbouw + download-blob.

**Hosting:** installatie vereist HTTPS. Kies een statische host (bv. GitHub Pages, Netlify, Cloudflare Pages). Lokaal testen kan met `python3 -m http.server 8080`.

---

## 10. Volgende stappen — roadmap

### Fase 0 — Projectopzet (0,5 dag)
- [ ] Projectstructuur opzetten in `/Users/Jona/dev/Jona fit` (map `app/`, build-config, git init).
- [ ] Tailwind lokaal bouwen i.p.v. CDN; fonts lokaal hosten.
- [ ] App-shell samenvoegen: 4 schermen in één PWA met tab-navigatie.

### Fase 1 — Data-laag & dagelijkse registratie (1–2 dagen)
- [ ] IndexedDB-wrapper + stores (§7).
- [ ] Avondregistratie opslaan/bewerken/verwijderen; Overzicht rendert echte data.
- [ ] Gewichtsgrafiek uit echte reeks; streak + cyclusdag berekenen.

### Fase 2 — Training (1–2 dagen)
- [ ] `trainingen.json` met de 14 sessies (content, zie §8).
- [ ] Training-scherm rendert de sessie van vandaag; timer, rondes afvinken, lichtere variant, afronden → persisteren.

### Fase 3 — Fotodagboek (1 dag)
- [ ] Foto maken/kiezen → blob in IndexedDB, gekoppeld aan datum + daggewicht.
- [ ] Vergelijken (2 selecteren), archief, verwijderen met bevestiging.

### Fase 4 — Instellingen, back-up & herinneringen (1 dag)
- [ ] Profiel + stappendoel persisteren.
- [ ] Export/import volledige back-up inclusief foto's.
- [ ] .ics-generatie (dagelijks 20:00 + maandelijks foto); "data wissen" met bevestiging.

### Fase 5 — PWA & oplevering (0,5–1 dag)
- [ ] `manifest.json` + service worker + app-icoon; offline-test.
- [ ] HTTPS-host kiezen en publiceren.
- [ ] Installeren en testen op de eigen iPhone (Safari → Zet op beginscherm).

---

## 11. Open vragen / beslissingen

1. **Stack:** vanilla + Vite, of liever een mini-framework? (Advies: vanilla + `idb`.)
2. **Hosting:** voorkeur voor GitHub Pages / Netlify / Cloudflare Pages?
3. **Trainingsinhoud:** de 14 sessies zelf aanleveren, of laten we ze (op basis van briefing + BetterMe-inspiratie) voorstellen ter controle?
4. **Videolinks:** vaste YouTube-video's per oefening, of blijven we zoekopdrachten openen (huidige ontwerp)?
5. **Meldingen:** blijft .ics voldoende, of willen we later alsnog echte PWA-pushmeldingen onderzoeken?
6. **Bestaande code:** is er al een `Jona-Fit`-appmap (briefing noemt die) die we als basis nemen, of starten we vanaf de Stitch-mockups?

## 12. Risico's

| Risico | Impact | Mitigatie |
|---|---|---|
| iOS wist lokale sitegegevens bij opslagtekort | Dataverlies | Prominente back-up-flow + periodieke herinnering |
| CDN-afhankelijkheden (Tailwind/fonts) breken offline | App onbruikbaar offline | Alles lokaal bundelen vóór oplevering |
| Trainingsbelasting te zwaar met 12 kg kettlebell | Blessure/afhaken | Lichtere variant + techniekvideo's; reps conservatief instellen |
| Geen sync tussen toestellen | Beperking | Bewust uit scope; back-up/import als brug |

---

### Bronnen (inspiratie training)
- [BetterMe — Workout app for men](https://betterme.world/articles/workout-app-for-men/)
- [BetterMe — At-home dumbbell workout plan](https://betterme.world/articles/at-home-dumbbell-workout-plan/amp/)
- [BetterMe — 30-day full-body workout plan](https://betterme.world/articles/30-day-full-body-workout-plan/)
- [BetterMe — At-home bodyweight workout](https://betterme.world/articles/at-home-bodyweight-workout/)
