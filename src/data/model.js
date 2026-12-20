// Datumhelpers en afgeleide app-status voor Jona Fit.
import { getAlleDagen, getAlleInstellingen, setInstelling, getInstelling, getEigenOefeningen, getFotosAantal } from './db.js';

export const CYCLUS_LENGTE = 14;

// Standaardwaarden uit de briefing (gezaaid bij eerste gebruik).
const STANDAARD = {
  stappendoel: 10000,
  startgewicht: 95.0,
  streefMin: 85,
  streefMax: 90,
  leeftijd: 37,
  lengteCm: 187,
  conditie: 'gemiddeld',
  // cyclusStart wordt bij eerste gebruik op vandaag gezet
};

// --- Datum ----------------------------------------------------------------
export function toISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function vandaagISO() {
  return toISO(new Date());
}

export function parseISO(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function dagenVerschil(isoA, isoB) {
  const ms = parseISO(isoB) - parseISO(isoA);
  return Math.round(ms / 86400000);
}

const WEEKDAGEN = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
const MAANDEN = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];

// "Vandaag · 19 dec" / "Gisteren · 18 dec" / "Woensdag · 17 dec"
export function dagLabel(iso, referentieISO = vandaagISO()) {
  const verschil = dagenVerschil(iso, referentieISO);
  const d = parseISO(iso);
  const datumKort = `${d.getDate()} ${MAANDEN[d.getMonth()]}`;
  let naam;
  if (verschil === 0) naam = 'Vandaag';
  else if (verschil === 1) naam = 'Gisteren';
  else naam = WEEKDAGEN[d.getDay()].charAt(0).toUpperCase() + WEEKDAGEN[d.getDay()].slice(1);
  return `${naam} · ${datumKort}`;
}

export function datumLang(iso) {
  const d = parseISO(iso);
  const maandVol = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  return `${d.getDate()} ${maandVol[d.getMonth()]} ${d.getFullYear()}`;
}

// --- Getalnotatie (nl) ----------------------------------------------------
export function formatGewicht(kg) {
  if (kg == null || isNaN(kg)) return '—';
  return kg.toLocaleString('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' kg';
}

export function formatStappen(n) {
  if (n == null || isNaN(n)) return '—';
  return n.toLocaleString('nl-NL');
}

export function parseGewicht(tekst) {
  if (!tekst) return null;
  const n = parseFloat(String(tekst).replace(',', '.').replace(/[^0-9.]/g, ''));
  return isNaN(n) ? null : n;
}

export function parseStappen(tekst) {
  if (tekst == null) return null;
  const n = parseInt(String(tekst).replace(/\D/g, ''), 10);
  return isNaN(n) ? null : n;
}

// --- Seeding --------------------------------------------------------------
export async function zorgVoorStandaard() {
  const huidig = await getAlleInstellingen();
  for (const [key, waarde] of Object.entries(STANDAARD)) {
    if (huidig[key] === undefined) await setInstelling(key, waarde);
  }
  if ((await getInstelling('cyclusStart')) === undefined) {
    await setInstelling('cyclusStart', vandaagISO());
  }
}

// --- Afgeleide status -----------------------------------------------------
export function cyclusDag(cyclusStartISO, referentieISO = vandaagISO()) {
  const verschil = dagenVerschil(cyclusStartISO, referentieISO);
  return ((verschil % CYCLUS_LENGTE) + CYCLUS_LENGTE) % CYCLUS_LENGTE + 1; // 1..14
}

// Aantal opeenvolgende dagen met voltooide training, eindigend vandaag of gisteren.
export function streak(dagen, referentieISO = vandaagISO()) {
  const voltooid = new Set(dagen.filter((d) => d.trainingVoltooid).map((d) => d.datum));
  let teller = 0;
  // Start bij vandaag; als vandaag nog niet gedaan, mag de reeks bij gisteren eindigen.
  let startOffset = voltooid.has(referentieISO) ? 0 : 1;
  for (let i = startOffset; ; i++) {
    const d = parseISO(referentieISO);
    d.setDate(d.getDate() - i);
    if (voltooid.has(toISO(d))) teller++;
    else break;
  }
  return teller;
}

// Laadt alles en berekent de afgeleide status die de UI nodig heeft.
export async function laadAppStatus() {
  await zorgVoorStandaard();
  const [instellingen, dagen, eigenOefeningen, fotosAantal] = await Promise.all([
    getAlleInstellingen(), getAlleDagen(), getEigenOefeningen(), getFotosAantal(),
  ]);
  const vISO = vandaagISO();
  const vandaag = dagen.find((d) => d.datum === vISO) || null;

  const metGewicht = dagen.filter((d) => typeof d.gewichtKg === 'number');
  const laatste = metGewicht[metGewicht.length - 1] || null;
  const vorige = metGewicht[metGewicht.length - 2] || null;
  const laatsteGewicht = laatste ? laatste.gewichtKg : null;
  const gewichtDelta = laatste && vorige ? laatste.gewichtKg - vorige.gewichtKg : null;

  const metTaille = dagen.filter((d) => typeof d.taille === 'number');
  const laatsteTaille = metTaille.length ? metTaille[metTaille.length - 1].taille : null;
  const vorigeTaille = metTaille.length > 1 ? metTaille[metTaille.length - 2].taille : null;
  const tailleDelta = laatsteTaille != null && vorigeTaille != null ? laatsteTaille - vorigeTaille : null;

  return {
    instellingen,
    dagen,
    vandaagISO: vISO,
    vandaag,
    cyclusDag: cyclusDag(instellingen.cyclusStart, vISO),
    cyclusLengte: CYCLUS_LENGTE,
    streak: streak(dagen, vISO),
    laatsteGewicht,
    gewichtDelta,
    reeksGewicht: metGewicht.map((d) => ({ datum: d.datum, kg: d.gewichtKg })),
    eigenOefeningen,
    laatsteTaille,
    tailleDelta,
    fotosAantal,
    aantalVoltooid: dagen.filter((d) => d.trainingVoltooid).length,
    verloren: laatsteGewicht != null && instellingen.startgewicht != null
      ? Math.max(0, instellingen.startgewicht - laatsteGewicht) : 0,
  };
}
