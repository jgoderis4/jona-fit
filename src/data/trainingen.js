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

  // --- Calisthenics (lichaamsgewicht-kracht) ---
  pushup: {
    naam: 'Push-up',
    spieren: 'Borst · triceps · core',
    techniek: 'Lichaam in één lijn, handen iets buiten de schouders, zak tot de borst net boven de grond en duw krachtig omhoog.',
    repsNormaal: '3 × 12', repsLicht: '3 × 8 (op knieën)', demo: 'press',
    videoQuery: 'push up proper form', videoId: 'mECzqUIDWfU',
  },
  diamondpushup: {
    naam: 'Diamond push-up',
    spieren: 'Triceps · borst',
    techniek: 'Handen vormen een driehoek onder de borst. Zak gecontroleerd, ellebogen dicht bij het lichaam, duw omhoog.',
    repsNormaal: '3 × 10', repsLicht: '3 × 6 (op knieën)', demo: 'press',
    videoQuery: 'diamond push up form', videoId: 'zYvT_ZWPvIg',
  },
  widepushup: {
    naam: 'Wide push-up',
    spieren: 'Borst · schouders',
    techniek: 'Handen breder dan de schouders. Zak tot de borst net boven de grond, houd het lichaam in één lijn.',
    repsNormaal: '3 × 12', repsLicht: '3 × 8 (op knieën)', demo: 'press',
    videoQuery: 'wide push up form', videoId: '8J38Eydh9bo',
  },
  pikepushup: {
    naam: 'Pike push-up',
    spieren: 'Schouders · triceps',
    techniek: 'Heupen hoog (omgekeerde V), zak met het hoofd richting de grond tussen de handen en duw weer omhoog.',
    repsNormaal: '3 × 10', repsLicht: '3 × 6', demo: 'press',
    videoQuery: 'pike push up form', videoId: 'XckEEwa1BPI',
  },
  burpee: {
    naam: 'Burpee',
    spieren: 'Full body · conditie',
    techniek: 'Zak naar de grond, spring de voeten naar achter (push-up), spring terug naar voren en spring omhoog.',
    repsNormaal: '3 × 10', repsLicht: '3 × 6 (zonder sprong)', demo: 'core',
    videoQuery: 'burpee proper form', videoId: 'fZx6nxKMq4E',
  },
  superman: {
    naam: 'Superman',
    spieren: 'Onderrug · bovenrug · bilspieren',
    techniek: 'Lig op je buik, til armen en benen tegelijk op, knijp de rug- en bilspieren en zak gecontroleerd terug.',
    repsNormaal: '3 × 15', repsLicht: '3 × 10', demo: 'row',
    videoQuery: 'superman back exercise form', videoId: 'hhq86gJvrvo',
  },
  inchworm: {
    naam: 'Inchworm',
    spieren: 'Core · schouders · hamstrings',
    techniek: 'Scharnier voorover, loop met je handen naar een plank, loop terug en kom omhoog. Vloeiend en gecontroleerd.',
    repsNormaal: '3 × 8', repsLicht: '3 × 5', demo: 'row',
    videoQuery: 'inchworm exercise form', videoId: 'gk7gh9n10dg',
  },
  commandoplank: {
    naam: 'Commando plank',
    spieren: 'Core · schouders · triceps',
    techniek: 'Wissel van onderarm-plank naar hoge plank en terug, arm voor arm. Houd de heupen stil (niet wiebelen).',
    repsNormaal: '3 × 30 sec', repsLicht: '3 × 20 sec', demo: 'hold',
    videoQuery: 'commando plank up down form', videoId: 'qXrgWjZLh2c',
  },
  jumpsquat: {
    naam: 'Jump squat',
    spieren: 'Quadriceps · bilspieren · conditie',
    techniek: 'Zak in een halve squat en spring explosief omhoog. Land zacht met gebogen knieën en zak meteen door.',
    repsNormaal: '3 × 12', repsLicht: '3 × 8', demo: 'press',
    videoQuery: 'jump squat form', videoId: 'Azl5tkCzDcc',
  },
  splitsquat: {
    naam: 'Split squat',
    spieren: 'Quadriceps · bilspieren',
    techniek: 'Gespreide stand (één voet voor), zak recht naar beneden tot de achterste knie bijna de grond raakt. Wissel van been.',
    repsNormaal: '3 × 10 p/been', repsLicht: '3 × 8 p/been', demo: 'press',
    videoQuery: 'bodyweight split squat form', videoId: 'REflwhg0jNs',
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
  pushup: ['borst', 'triceps', 'buikRecht'],
  diamondpushup: ['triceps', 'borst'],
  widepushup: ['borst', 'schouders'],
  pikepushup: ['schouders', 'triceps'],
  burpee: ['quadriceps', 'borst', 'buikRecht'],
  superman: ['onderrug', 'bovenrug', 'bilspieren'],
  inchworm: ['buikRecht', 'schouders', 'hamstrings'],
  commandoplank: ['buikRecht', 'buikSchuin', 'schouders'],
  jumpsquat: ['quadriceps', 'bilspieren'],
  splitsquat: ['quadriceps', 'bilspieren'],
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
  { dag: 2, type: 'kettlebell', titel: 'Kettlebell & push', duurMin: 20,
    materiaal: ['Kettlebell 12 kg', 'Mat'],
    blokken: [blok('Kettlebell', '11 min', 3, ['swing', 'gobletsquat', 'row']), blok('Calisthenics', '6 min', 3, ['pushup', 'diamondpushup'])] },
  { dag: 3, type: 'core', titel: 'Buikspieren', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['crunch', 'beenheffen', 'obliquecrunch', 'plank'])] },
  { dag: 4, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['flutterkicks', 'bicycle']), blok('Kettlebell', '8 min', 3, ['deadlift', 'row'])] },
  { dag: 5, type: 'herstel', titel: 'Herstel & mobiliteit', duurMin: 12,
    materiaal: ['Mat'],
    blokken: [blok('Rustig bewegen', '10 min', 2, ['inchworm'])] },
  { dag: 6, type: 'kettlebell', titel: 'Kettlebell & push', duurMin: 20,
    materiaal: ['Kettlebell 12 kg', 'Mat'],
    blokken: [blok('Kettlebell', '11 min', 3, ['deadlift', 'reverselunge', 'row']), blok('Calisthenics', '6 min', 3, ['pikepushup', 'superman'])] },
  { dag: 7, type: 'core', titel: 'Buikspieren', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['reversecrunch', 'bicycle', 'sideplank', 'mountainclimbers'])] },
  { dag: 8, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['crunch', 'russiantwist']), blok('Kettlebell', '8 min', 3, ['swing', 'overheadpress'])] },
  { dag: 9, type: 'kettlebell', titel: 'Kettlebell & conditie', duurMin: 20,
    materiaal: ['Kettlebell 12 kg', 'Dumbbell', 'Mat'],
    blokken: [blok('Kettlebell', '11 min', 3, ['gobletsquat', 'sumosquat', 'curl', 'tricepext']), blok('Calisthenics', '6 min', 3, ['burpee', 'jumpsquat', 'splitsquat'])] },
  { dag: 10, type: 'herstel', titel: 'Herstel & mobiliteit', duurMin: 12,
    materiaal: ['Mat'],
    blokken: [blok('Rustig bewegen', '10 min', 1, ['plank'])] },
  { dag: 11, type: 'core', titel: 'Buikspieren', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['beenheffen', 'flutterkicks', 'bicycle', 'plank'])] },
  { dag: 12, type: 'combo', titel: 'Buikspieren & Kettlebell', duurMin: 17,
    materiaal: ['Mat', 'Kettlebell 12 kg'],
    blokken: [blok('Buikspieren', '7 min', 3, ['flutterkicks', 'reversecrunch']), blok('Kettlebell', '8 min', 3, ['swing', 'halo'])] },
  { dag: 13, type: 'kettlebell', titel: 'Kettlebell & push', duurMin: 20,
    materiaal: ['Kettlebell 12 kg', 'Mat'],
    blokken: [blok('Kettlebell', '11 min', 3, ['row', 'overheadpress', 'reverselunge']), blok('Calisthenics', '6 min', 3, ['widepushup', 'commandoplank'])] },
  { dag: 14, type: 'core', titel: 'Buikspieren — afsluiter', duurMin: 16,
    materiaal: ['Mat'],
    blokken: [blok('Core', '12 min', 3, ['crunch', 'bicycle', 'sideplank', 'woodchopper'])] },
].map((s) => ({ ...s, opwarming: OPWARMING, afsluiting: AFSLUITING }));

export function sessieVoorDag(cyclusDag) {
  return CYCLUS[(cyclusDag - 1 + CYCLUS.length) % CYCLUS.length];
}

// Grove spier-focus van een sessie (voor "waar werk je vandaag aan").
const SPIER_NAAR_AREA = {
  buikRecht: 'buik', buikSchuin: 'buik',
  onderrug: 'rug', bovenrug: 'rug', lats: 'rug',
  schouders: 'schouders', borst: 'borst',
  biceps: 'armen', triceps: 'armen',
  quadriceps: 'benen', bilspieren: 'benen', hamstrings: 'benen',
};
const AREA_VOLGORDE = ['buik', 'borst', 'rug', 'schouders', 'armen', 'benen'];

export function sessieFocus(sessie) {
  if (!sessie) return '';
  if (sessie.type === 'herstel') return 'mobiliteit & herstel';
  const areas = new Set();
  for (const b of sessie.blokken) {
    for (const ref of b.refs) {
      const oef = OEFENINGEN[ref];
      (oef && oef.spiergroepen ? oef.spiergroepen : []).forEach((s) => {
        const a = SPIER_NAAR_AREA[s];
        if (a) areas.add(a);
      });
    }
  }
  const lijst = AREA_VOLGORDE.filter((a) => areas.has(a));
  return lijst.length ? lijst.join(' · ') : sessie.titel;
}

// Categorie per oefening (voor de oefeningenbibliotheek).
const BUIK_OEFENINGEN = new Set([
  'crunch', 'reversecrunch', 'beenheffen', 'bicycle', 'russiantwist',
  'sideplank', 'obliquecrunch', 'flutterkicks', 'plank', 'mountainclimbers', 'woodchopper',
]);
const CALI_OEFENINGEN = new Set([
  'pushup', 'diamondpushup', 'widepushup', 'pikepushup', 'burpee',
  'superman', 'inchworm', 'commandoplank', 'jumpsquat', 'splitsquat',
]);

export function categorieVan(ref) {
  if (BUIK_OEFENINGEN.has(ref)) return 'buik';
  if (CALI_OEFENINGEN.has(ref)) return 'cali';
  return 'boven';
}

export const CATEGORIE_LABEL = {
  buik: 'Buikspieren · abs & obliques',
  cali: 'Calisthenics · lichaamsgewicht',
  boven: 'Kettlebell & dumbbell',
};

// Korte labels voor prioriteit/extra-blok.
export const CATEGORIE_KORT = { buik: 'buikspieren', cali: 'calisthenics', boven: 'kettlebell' };

// Volgorde waarin categorieën getoond worden.
export const CATEGORIE_VOLGORDE = ['buik', 'cali', 'boven'];

export function oefeningenVanCategorie(cat) {
  return Object.keys(OEFENINGEN).filter((ref) => categorieVan(ref) === cat);
}

// Extra-blok op basis van een gekozen prioriteit (2 oefeningen, varieert per cyclusdag).
export function extraBlok(prioriteit, cyclusDag) {
  if (!prioriteit || !CATEGORIE_KORT[prioriteit]) return null;
  const refs = oefeningenVanCategorie(prioriteit);
  if (refs.length === 0) return null;
  const i = ((cyclusDag - 1) * 2) % refs.length;
  const gekozen = [refs[i], refs[(i + 1) % refs.length]];
  return { titel: `Extra: ${CATEGORIE_KORT[prioriteit]}`, duurLabel: '4 min', rondes: 2, refs: gekozen };
}
