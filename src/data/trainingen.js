// Trainingsinhoud voor Jona Fit — 14-daagse cyclus.
// Kettlebell = full-body kettlebell-routine (12 kg), buikspieren = abs & oblique set.
// Elke oefening toont een stille demo-video + welke spieren.
// videoId = YouTube-demo; bij embed-fout valt de kaart terug op de animatie.

export const OEFENINGEN = {
  // --- Buikspieren (abs & obliques) ---
  crunch: {
    naam: 'Crunch',
    spieren: 'Rechte buik (bovenbuik)',
    techniek: 'Lig op je rug, knieën gebogen. Til je schouders van de grond met je buikspieren en zak gecontroleerd terug.',
    repsNormaal: '3 × 20', repsLicht: '3 × 15', demo: 'core',
    videoQuery: 'abdominal crunch form', videoId: 'qZq9bNk1owk',
  },
  reversecrunch: {
    naam: 'Reverse crunch',
    spieren: 'Onderbuik',
    techniek: 'Knieën gebogen, rol het bekken omhoog richting de ribben, zak gecontroleerd terug.',
    repsNormaal: '3 × 14', repsLicht: '3 × 10', demo: 'core',
    videoQuery: 'reverse crunch form', videoId: '37XhZDLWtJM',
  },
  beenheffen: {
    naam: 'Beenheffen (leg raise)',
    spieren: 'Onderbuik · heupbuigers',
    techniek: 'Lig op je rug, benen gestrekt. Til ze omhoog en laat ze langzaam zakken zonder de grond te raken.',
    repsNormaal: '3 × 12', repsLicht: '3 × 8', demo: 'core',
    videoQuery: 'lying leg raises form', videoId: 'HPXqFqBK728',
  },
  bicycle: {
    naam: 'Bicycle crunch',
    spieren: 'Schuine buik · rechte buik',
    techniek: 'Draai vanuit de borstkas elleboog naar tegenovergestelde knie; trek niet aan je nek.',
    repsNormaal: '3 × 16', repsLicht: '3 × 12', demo: 'core',
    videoQuery: 'bicycle crunches form', videoId: 'VaL7XWK3MVE',
  },
  russiantwist: {
    naam: 'Russian twist',
    spieren: 'Schuine buik',
    techniek: 'Leun iets achterover, draai de romp van links naar rechts (optioneel met de kettlebell). Borst open.',
    repsNormaal: '3 × 20', repsLicht: '3 × 14', demo: 'core',
    videoQuery: 'russian twist form', videoId: '_0-9GTnmQZ4',
  },
  sideplank: {
    naam: 'Side plank',
    spieren: 'Schuine buik',
    techniek: 'Op één onderarm, lichaam in een rechte lijn, heup hoog. Wissel van kant.',
    repsNormaal: '2 × 25 sec p/zijde', repsLicht: '2 × 15 sec p/zijde', demo: 'hold',
    videoQuery: 'side plank form', videoId: 'pitOuJxdyI0',
  },
  obliquecrunch: {
    naam: 'Oblique crunch',
    spieren: 'Schuine buik',
    techniek: 'Breng je elleboog naar de knie aan dezelfde kant om de schuine buikspieren aan te spreken. Wissel van kant.',
    repsNormaal: '3 × 16 p/zijde', repsLicht: '3 × 12 p/zijde', demo: 'core',
    videoQuery: 'oblique crunch form', videoId: 'teZDcxypX54',
  },
  flutterkicks: {
    naam: 'Flutter kicks',
    spieren: 'Onderbuik · heupbuigers',
    techniek: 'Benen gestrekt net boven de grond, wissel ze snel en klein af. Onderrug blijft tegen de mat.',
    repsNormaal: '3 × 20 sec', repsLicht: '3 × 15 sec', demo: 'core',
    videoQuery: 'flutter kicks exercise form', videoId: 'bfMYh_-o8qA',
  },
  plank: {
    naam: 'Plank',
    spieren: 'Core-stabiliteit',
    techniek: 'Onderarmen onder de schouders, bil- en buikspieren aanspannen, lichaam in één rechte lijn.',
    repsNormaal: '3 × 40 sec', repsLicht: '3 × 25 sec', demo: 'hold',
    videoQuery: 'forearm plank form', videoId: '3QZlgJ40LfU',
  },
  mountainclimbers: {
    naam: 'Mountain climbers',
    spieren: 'Core · conditie',
    techniek: 'Vanuit een hoge plank knieën afwisselend snel naar de borst trekken; heupen laag.',
    repsNormaal: '3 × 30 sec', repsLicht: '3 × 20 sec', demo: 'core',
    videoQuery: 'mountain climbers form', videoId: 'hq_0YlyfqGM',
  },
  woodchopper: {
    naam: 'Kettlebell woodchopper',
    spieren: 'Schuine buik · core',
    techniek: 'Trek de kettlebell diagonaal van hoog naar laag over je lichaam, draai vanuit de romp. Wissel van kant.',
    repsNormaal: '3 × 12 p/zijde', repsLicht: '3 × 10 p/zijde', demo: 'row',
    videoQuery: 'kettlebell woodchopper form', videoId: 'FbwdU83kkjs',
  },

  // --- Kettlebell (full body, 12 kg) ---
  swing: {
    naam: 'Kettlebell swing',
    spieren: 'Bilspieren · hamstrings · rug · core',
    techniek: 'Scharnier vanuit de heup (geen squat) en laat de bel met heupkracht naar schouderhoogte zwaaien. Rug neutraal.',
    repsNormaal: '3 × 15', repsLicht: '3 × 12', demo: 'row',
    videoQuery: 'kettlebell swing form', videoId: 'B_x0tp3HIbk',
  },
  gobletsquat: {
    naam: 'Kettlebell goblet squat',
    spieren: 'Quadriceps · bilspieren · core',
    techniek: 'Houd de bel tegen je borst, zak diep met de borst omhoog en duw door de hielen omhoog.',
    repsNormaal: '3 × 12', repsLicht: '3 × 10', demo: 'press',
    videoQuery: 'kettlebell goblet squat form', videoId: 'bOSuODsyd6g',
  },
  deadlift: {
    naam: 'Kettlebell deadlift',
    spieren: 'Hamstrings · bilspieren · onderrug',
    techniek: 'Scharnier in de heupen, rug recht, voel de rek in de hamstrings en kom op door de heupen te strekken.',
    repsNormaal: '3 × 12', repsLicht: '3 × 10', demo: 'row',
    videoQuery: 'kettlebell deadlift form', videoId: 'OdCTnBKwVaw',
  },
  row: {
    naam: 'Kettlebell row (één arm)',
    spieren: 'Rug (lats, rhomboïden) · biceps',
    techniek: 'Scharnier voorover met rechte rug, trek de bel naar je heup en knijp het schouderblad kort samen. Wissel van arm.',
    repsNormaal: '3 × 10 p/arm', repsLicht: '3 × 8 p/arm', demo: 'row',
    videoQuery: 'single arm kettlebell row form', videoId: 'uQZZdGF16KQ',
  },
  overheadpress: {
    naam: 'Kettlebell overhead press',
    spieren: 'Schouders · triceps',
    techniek: 'Vanuit de rack-positie recht omhoog drukken tot volledige strekking; ribben laag, bil aanspannen. Zak traag.',
    repsNormaal: '3 × 10 p/arm', repsLicht: '3 × 8 p/arm', demo: 'press',
    videoQuery: 'kettlebell overhead press form', videoId: 'bqDq1RXrTGg',
  },
  reverselunge: {
    naam: 'Kettlebell reverse lunge',
    spieren: 'Quadriceps · bilspieren',
    techniek: 'Bel in goblet-houding, stap gecontroleerd naar achter tot de achterste knie bijna de grond raakt, duw terug omhoog.',
    repsNormaal: '3 × 10 p/been', repsLicht: '3 × 8 p/been', demo: 'press',
    videoQuery: 'kettlebell reverse lunge form', videoId: 'U80X36HHYRs',
  },
  sumosquat: {
    naam: 'Kettlebell sumo squat',
    spieren: 'Binnendij · bilspieren · quadriceps',
    techniek: 'Brede stand, tenen iets naar buiten, bel laag tussen de benen. Zak diep met rechte rug en knijp de bil bovenaan.',
    repsNormaal: '3 × 12', repsLicht: '3 × 10', demo: 'press',
    videoQuery: 'kettlebell sumo squat form', videoId: 'WepILpVDm4Y',
  },
  halo: {
    naam: 'Kettlebell halo',
    spieren: 'Schouders · bovenrug · core',
    techniek: 'Beweeg de bel rustig in een cirkel rond je hoofd, dicht bij het hoofd; romp blijft stil. Wissel van richting.',
    repsNormaal: '3 × 8 p/richting', repsLicht: '3 × 6', demo: 'press',
    videoQuery: 'kettlebell halo form', videoId: 'z8f3M4xImto',
  },
  curl: {
    naam: 'Dumbbell bicep curl',
    spieren: 'Biceps',
    techniek: 'Ellebogen langs het lichaam, krul de dumbbell gecontroleerd omhoog, knijp bovenaan en laat langzaam zakken.',
    repsNormaal: '3 × 12', repsLicht: '3 × 10', demo: 'row',
    videoQuery: 'dumbbell bicep curl form', videoId: 'bnMLooFV4yY',
  },
  tricepext: {
    naam: 'Kettlebell tricep extension',
    spieren: 'Triceps',
    techniek: 'Bel met beide handen overhead, bovenarmen stil, laat de bel achter het hoofd zakken en strek weer omhoog.',
    repsNormaal: '3 × 12', repsLicht: '3 × 10', demo: 'press',
    videoQuery: 'kettlebell overhead tricep extension form', videoId: 'DBiDUQJTo6A',
  },
};

// Spiergroepen per oefening (voor het visuele spierfiguurtje).
const SPIERGROEPEN = {
  crunch: ['buikRecht'],
  reversecrunch: ['buikRecht'],
  beenheffen: ['buikRecht'],
  bicycle: ['buikRecht', 'buikSchuin'],
  russiantwist: ['buikSchuin'],
  sideplank: ['buikSchuin'],
  obliquecrunch: ['buikSchuin'],
  flutterkicks: ['buikRecht'],
  plank: ['buikRecht', 'buikSchuin'],
  mountainclimbers: ['buikRecht'],
  woodchopper: ['buikSchuin'],
  swing: ['bilspieren', 'hamstrings', 'onderrug'],
  gobletsquat: ['quadriceps', 'bilspieren'],
  deadlift: ['hamstrings', 'bilspieren', 'onderrug'],
  row: ['lats', 'biceps'],
  overheadpress: ['schouders', 'triceps'],
  reverselunge: ['quadriceps', 'bilspieren'],
  sumosquat: ['quadriceps', 'bilspieren'],
  halo: ['schouders', 'bovenrug'],
  curl: ['biceps'],
  tricepext: ['triceps'],
};
for (const [key, groepen] of Object.entries(SPIERGROEPEN)) {
  if (OEFENINGEN[key]) OEFENINGEN[key].spiergroepen = groepen;
}

const OPWARMING = 'Schoudercirkels & cat-cow — maak bovenrug, schouders en heupen rustig warm.';
const AFSLUITING = 'Rustige stretch (hamstrings + cobra) en diepe neusademhaling.';

function blok(titel, duurLabel, rondes, refs) {
  return { titel, duurLabel, rondes, refs };
}

export const CYCLUS = [
  { dag: 1, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['crunch', 'bicycle']), blok('Kettlebell', '8 min', 3, ['swing', 'gobletsquat'])] },
  { dag: 2, type: 'kettlebell', titel: 'Kettlebell — full body', duurMin: 18,
    materiaal: ['Kettlebell 12 kg'],
    blokken: [blok('Kettlebell-circuit', '14 min', 3, ['swing', 'gobletsquat', 'row', 'overheadpress'])] },
  { dag: 3, type: 'core', titel: 'Buikspieren', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['crunch', 'beenheffen', 'obliquecrunch', 'plank'])] },
  { dag: 4, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['flutterkicks', 'bicycle']), blok('Kettlebell', '8 min', 3, ['deadlift', 'row'])] },
  { dag: 5, type: 'herstel', titel: 'Herstel & mobiliteit', duurMin: 12,
    materiaal: ['Mat'],
    blokken: [blok('Rustig bewegen', '10 min', 1, ['plank'])] },
  { dag: 6, type: 'kettlebell', titel: 'Kettlebell — full body', duurMin: 18,
    materiaal: ['Kettlebell 12 kg'],
    blokken: [blok('Kettlebell-circuit', '14 min', 3, ['deadlift', 'reverselunge', 'row', 'halo'])] },
  { dag: 7, type: 'core', titel: 'Buikspieren', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['reversecrunch', 'bicycle', 'sideplank', 'mountainclimbers'])] },
  { dag: 8, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['crunch', 'russiantwist']), blok('Kettlebell', '8 min', 3, ['swing', 'overheadpress'])] },
  { dag: 9, type: 'kettlebell', titel: 'Kettlebell — benen & armen', duurMin: 18,
    materiaal: ['Kettlebell 12 kg', 'Dumbbell'],
    blokken: [blok('Kettlebell-circuit', '14 min', 3, ['gobletsquat', 'sumosquat', 'curl', 'tricepext'])] },
  { dag: 10, type: 'herstel', titel: 'Herstel & mobiliteit', duurMin: 12,
    materiaal: ['Mat'],
    blokken: [blok('Rustig bewegen', '10 min', 1, ['plank'])] },
  { dag: 11, type: 'core', titel: 'Buikspieren', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['beenheffen', 'flutterkicks', 'bicycle', 'plank'])] },
  { dag: 12, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['flutterkicks', 'reversecrunch']), blok('Kettlebell', '8 min', 3, ['swing', 'halo'])] },
  { dag: 13, type: 'kettlebell', titel: 'Kettlebell — full body', duurMin: 18,
    materiaal: ['Kettlebell 12 kg'],
    blokken: [blok('Kettlebell-circuit', '14 min', 3, ['row', 'overheadpress', 'reverselunge', 'tricepext'])] },
  { dag: 14, type: 'core', titel: 'Buikspieren — afsluiter', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['crunch', 'bicycle', 'sideplank', 'woodchopper'])] },
].map((s) => ({ ...s, opwarming: OPWARMING, afsluiting: AFSLUITING }));

export function sessieVoorDag(cyclusDag) {
  return CYCLUS[(cyclusDag - 1 + CYCLUS.length) % CYCLUS.length];
}

// Categorie per oefening (voor de oefeningenbibliotheek).
const BUIK_OEFENINGEN = new Set([
  'crunch', 'reversecrunch', 'beenheffen', 'bicycle', 'russiantwist',
  'sideplank', 'obliquecrunch', 'flutterkicks', 'plank', 'mountainclimbers', 'woodchopper',
]);

export function categorieVan(ref) {
  return BUIK_OEFENINGEN.has(ref) ? 'buik' : 'boven';
}

export const CATEGORIE_LABEL = {
  buik: 'Buikspieren · abs & obliques',
  boven: 'Kettlebell & dumbbell',
};
