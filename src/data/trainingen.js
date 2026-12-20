// Trainingsinhoud voor Jona Fit — 14-daagse cyclus.
// Bovenlichaam = kettlebell 12 kg (dumbbell 8 kg als lichter), buikspieren = military calisthenics.
// Elke oefening toont een stille demo-video (hoe uitvoeren) + welke spieren.
// videoId = YouTube-demo; bij embed-fout valt de kaart automatisch terug op de animatie.

export const OEFENINGEN = {
  // --- Buikspieren (military calisthenics) ---
  beenheffen: {
    naam: 'Beenheffen',
    spieren: 'Onderbuik · heupbuigers',
    techniek: 'Lig op je rug, druk de onderrug in de mat en laat de benen gecontroleerd zakken zonder de grond te raken.',
    repsNormaal: '3 × 12', repsLicht: '3 × 8', demo: 'core',
    videoQuery: 'lying leg raises form', videoId: 'HPXqFqBK728',
  },
  flutterkicks: {
    naam: 'Flutter kicks',
    spieren: 'Onderbuik · heupbuigers',
    techniek: 'Benen gestrekt net boven de grond, wissel ze snel en klein af. Onderrug blijft tegen de mat.',
    repsNormaal: '3 × 20 sec', repsLicht: '3 × 15 sec', demo: 'core',
    videoQuery: 'flutter kicks exercise form', videoId: 'bfMYh_-o8qA',
  },
  bicycle: {
    naam: 'Bicycle crunches',
    spieren: 'Schuine buik · rechte buik',
    techniek: 'Draai vanuit de borstkas elleboog naar tegenovergestelde knie; trek niet aan je nek.',
    repsNormaal: '3 × 16', repsLicht: '3 × 12', demo: 'core',
    videoQuery: 'bicycle crunches form', videoId: 'VaL7XWK3MVE',
  },
  vups: {
    naam: 'V-ups',
    spieren: 'Rechte buik (volledig)',
    techniek: 'Breng handen en voeten tegelijk omhoog tot een V, zak gecontroleerd terug.',
    repsNormaal: '3 × 10', repsLicht: '3 × 6', demo: 'core',
    videoQuery: 'v-ups exercise form', videoId: 'IVT6jzZdxz0',
  },
  hollow: {
    naam: 'Hollow body hold',
    spieren: 'Diepe core (TVA)',
    techniek: 'Onderrug in de mat, schouders en benen licht van de grond, lichaam in een ondiepe boot-vorm.',
    repsNormaal: '3 × 25 sec', repsLicht: '3 × 15 sec', demo: 'hold',
    videoQuery: 'hollow body hold form', videoId: '0yPin8hSc8o',
  },
  plank: {
    naam: 'Plank',
    spieren: 'Core-stabiliteit',
    techniek: 'Onderarmen onder de schouders, bil- en buikspieren aanspannen, lichaam in één rechte lijn.',
    repsNormaal: '3 × 40 sec', repsLicht: '3 × 25 sec', demo: 'hold',
    videoQuery: 'forearm plank form', videoId: '3QZlgJ40LfU',
  },
  sideplank: {
    naam: 'Side plank',
    spieren: 'Schuine buik',
    techniek: 'Op één onderarm, lichaam in een rechte lijn, heup hoog. Wissel van kant.',
    repsNormaal: '2 × 25 sec p/zijde', repsLicht: '2 × 15 sec p/zijde', demo: 'hold',
    videoQuery: 'side plank form', videoId: 'pitOuJxdyI0',
  },
  mountainclimbers: {
    naam: 'Mountain climbers',
    spieren: 'Core · conditie',
    techniek: 'Vanuit een hoge plank knieën afwisselend snel naar de borst trekken; heupen laag.',
    repsNormaal: '3 × 30 sec', repsLicht: '3 × 20 sec', demo: 'core',
    videoQuery: 'mountain climbers form', videoId: 'hq_0YlyfqGM',
  },
  reversecrunch: {
    naam: 'Reverse crunch',
    spieren: 'Onderbuik',
    techniek: 'Knieën gebogen, rol het bekken omhoog richting de ribben, zak gecontroleerd terug.',
    repsNormaal: '3 × 14', repsLicht: '3 × 10', demo: 'core',
    videoQuery: 'reverse crunch form', videoId: '37XhZDLWtJM',
  },
  deadbug: {
    naam: 'Dead bug',
    spieren: 'Diepe core (anti-extensie)',
    techniek: 'Op je rug, strek tegengestelde arm en been uit terwijl de onderrug tegen de mat blijft.',
    repsNormaal: '3 × 10 p/zijde', repsLicht: '3 × 7 p/zijde', demo: 'core',
    videoQuery: 'dead bug exercise form', videoId: 'psOZS-sVDww',
  },
  russiantwist: {
    naam: 'Russian twist',
    spieren: 'Schuine buik',
    techniek: 'Leun iets achterover, draai de romp van links naar rechts; houd de borst open.',
    repsNormaal: '3 × 20', repsLicht: '3 × 14', demo: 'core',
    videoQuery: 'russian twist form', videoId: '_0-9GTnmQZ4',
  },

  // --- Bovenlichaam (kettlebell 12 kg / dumbbell 8 kg) ---
  gorillarow: {
    naam: 'Kettlebell gorilla row',
    spieren: 'Rug (lats, rhomboïden) · biceps',
    techniek: 'Rechte rug, trek de kettlebell naar je heup en knijp het schouderblad kort samen.',
    repsNormaal: '3 × 10 p/arm', repsLicht: '3 × 8 p/arm (8 kg)', demo: 'row',
    videoQuery: 'single arm kettlebell row form', videoId: 'uQZZdGF16KQ',
  },
  floorpress: {
    naam: 'Kettlebell floor press',
    spieren: 'Borst · triceps · voorste schouder',
    techniek: 'Lig op je rug, duw de bel recht omhoog; elleboog licht naar binnen, pols recht.',
    repsNormaal: '3 × 10 p/arm', repsLicht: '3 × 8 p/arm (8 kg)', demo: 'press',
    videoQuery: 'kettlebell floor press form', videoId: 'yXstm050X84',
  },
  overheadpress: {
    naam: 'Kettlebell overhead press',
    spieren: 'Schouders · triceps',
    techniek: 'Vanuit de rack-positie recht omhoog drukken; ribben laag, bil aanspannen.',
    repsNormaal: '3 × 8 p/arm', repsLicht: '3 × 6 p/arm (8 kg)', demo: 'press',
    videoQuery: 'kettlebell strict press form', videoId: 'bqDq1RXrTGg',
  },
  highpull: {
    naam: 'Kettlebell high pull',
    spieren: 'Bovenrug · achterste schouder · traps',
    techniek: 'Explosief vanuit de heup, elleboog hoog en naar achter; bel blijft dicht bij het lichaam.',
    repsNormaal: '3 × 10 p/arm', repsLicht: '3 × 8 p/arm', demo: 'row',
    videoQuery: 'kettlebell high pull form', videoId: 'dE35_WQEfng',
  },
  pullover: {
    naam: 'Kettlebell pullover',
    spieren: 'Lats · borst · serratus',
    techniek: 'Op je rug, armen licht gebogen, breng de bel in een boog achter het hoofd en terug.',
    repsNormaal: '3 × 12', repsLicht: '3 × 10 (8 kg)', demo: 'press',
    videoQuery: 'dumbbell pullover form', videoId: 'xNLbJhrjNcQ',
  },
  renegaderow: {
    naam: 'Renegade row',
    spieren: 'Rug · core (anti-rotatie)',
    techniek: 'Vanuit plank-positie afwisselend roeien; houd de heupen vlak, draai niet mee.',
    repsNormaal: '3 × 8 p/arm', repsLicht: '3 × 6 p/arm', demo: 'row',
    videoQuery: 'renegade row form', videoId: 'iuRRj6_Bqlg',
  },
  halo: {
    naam: 'Kettlebell halo',
    spieren: 'Schouders · bovenrug · core',
    techniek: 'Beweeg de bel rustig in een cirkel rond je hoofd; romp blijft stil.',
    repsNormaal: '3 × 8 p/richting', repsLicht: '3 × 6', demo: 'press',
    videoQuery: 'kettlebell halo form', videoId: 'z8f3M4xImto',
  },
  pushup: {
    naam: 'Push-up',
    spieren: 'Borst · triceps · core',
    techniek: 'Lichaam in één lijn, zak tot de borst net boven de grond, duw krachtig omhoog.',
    repsNormaal: '3 × 12', repsLicht: '3 × 8 (op knieën)', demo: 'press',
    videoQuery: 'push up proper form', videoId: 'mECzqUIDWfU',
  },
  curl: {
    naam: 'Dumbbell bicep curl',
    spieren: 'Biceps',
    techniek: 'Ellebogen langs het lichaam, krul gecontroleerd omhoog, laat langzaam zakken.',
    repsNormaal: '3 × 12', repsLicht: '3 × 10', demo: 'row',
    videoQuery: 'dumbbell bicep curl form', videoId: 'bnMLooFV4yY',
  },
  lateralraise: {
    naam: 'Dumbbell lateral raise',
    spieren: 'Zijkant schouder',
    techniek: 'Armen licht gebogen, hef zijwaarts tot schouderhoogte, zak rustig terug.',
    repsNormaal: '3 × 14', repsLicht: '3 × 10', demo: 'press',
    videoQuery: 'dumbbell lateral raise form', videoId: 'Y29xKcze8Ik',
  },
};

const OPWARMING = 'Schoudercirkels & cat-cow — maak bovenrug en schouders rustig warm op de mat.';
const AFSLUITING = 'Cobra stretch voor de buikspieren en rustige neusademhaling.';

function blok(titel, duurLabel, rondes, refs) {
  return { titel, duurLabel, rondes, refs };
}

export const CYCLUS = [
  { dag: 1, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['beenheffen', 'bicycle']), blok('Bovenlichaam', '6 min', 3, ['gorillarow', 'floorpress'])] },
  { dag: 2, type: 'kettlebell', titel: 'Bovenlichaam — kettlebell', duurMin: 18,
    materiaal: ['Kettlebell 12 kg', 'Dumbbell 8 kg'],
    blokken: [blok('Druk & trek', '13 min', 3, ['overheadpress', 'highpull', 'pullover', 'curl'])] },
  { dag: 3, type: 'core', titel: 'Buikspieren', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['beenheffen', 'vups', 'hollow', 'plank'])] },
  { dag: 4, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg', 'Dumbbell 8 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['flutterkicks', 'bicycle']), blok('Bovenlichaam', '6 min', 3, ['gorillarow', 'floorpress'])] },
  { dag: 5, type: 'herstel', titel: 'Herstel & mobiliteit', duurMin: 12,
    materiaal: ['Mat'],
    blokken: [blok('Rustig bewegen', '10 min', 1, ['plank'])] },
  { dag: 6, type: 'kettlebell', titel: 'Bovenlichaam — kettlebell', duurMin: 18,
    materiaal: ['Kettlebell 12 kg', 'Mat'],
    blokken: [blok('Rug & schouders', '14 min', 3, ['gorillarow', 'overheadpress', 'halo', 'pushup'])] },
  { dag: 7, type: 'core', titel: 'Buikspieren', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['reversecrunch', 'bicycle', 'sideplank', 'mountainclimbers'])] },
  { dag: 8, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['vups', 'russiantwist']), blok('Bovenlichaam', '6 min', 3, ['highpull', 'floorpress'])] },
  { dag: 9, type: 'kettlebell', titel: 'Bovenlichaam — kettlebell', duurMin: 18,
    materiaal: ['Kettlebell 12 kg', 'Dumbbell 8 kg', 'Mat'],
    blokken: [blok('Volledig bovenlichaam', '14 min', 3, ['renegaderow', 'pullover', 'overheadpress', 'lateralraise'])] },
  { dag: 10, type: 'herstel', titel: 'Herstel & mobiliteit', duurMin: 12,
    materiaal: ['Mat'],
    blokken: [blok('Rustig bewegen', '10 min', 1, ['deadbug'])] },
  { dag: 11, type: 'core', titel: 'Buikspieren', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['beenheffen', 'hollow', 'bicycle', 'plank'])] },
  { dag: 12, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['flutterkicks', 'reversecrunch']), blok('Bovenlichaam', '6 min', 3, ['gorillarow', 'halo'])] },
  { dag: 13, type: 'kettlebell', titel: 'Bovenlichaam — kettlebell', duurMin: 18,
    materiaal: ['Kettlebell 12 kg', 'Dumbbell 8 kg'],
    blokken: [blok('Druk & trek', '13 min', 3, ['floorpress', 'highpull', 'pullover', 'curl'])] },
  { dag: 14, type: 'core', titel: 'Buikspieren — afsluiter', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['vups', 'bicycle', 'sideplank', 'deadbug'])] },
].map((s) => ({ ...s, opwarming: OPWARMING, afsluiting: AFSLUITING }));

export function sessieVoorDag(cyclusDag) {
  return CYCLUS[(cyclusDag - 1 + CYCLUS.length) % CYCLUS.length];
}

// Categorie per oefening (voor de oefeningenbibliotheek).
const BUIK_OEFENINGEN = new Set([
  'beenheffen', 'flutterkicks', 'bicycle', 'vups', 'hollow', 'plank',
  'sideplank', 'mountainclimbers', 'reversecrunch', 'deadbug', 'russiantwist',
]);

export function categorieVan(ref) {
  return BUIK_OEFENINGEN.has(ref) ? 'buik' : 'boven';
}

export const CATEGORIE_LABEL = {
  buik: 'Buikspieren · calisthenics',
  boven: 'Bovenlichaam · kettlebell',
};

