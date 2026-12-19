// Back-up (export/import incl. foto's) en .ics-herinneringen voor Jona Fit.
import {
  getAlleDagen, getAlleInstellingen, getAlleFotos,
  putDagRuw, setInstelling, voegFotoToe, wisAlles,
} from './db.js';

const BACKUP_VERSIE = 1;

function downloadBestand(naam, inhoud, mime) {
  const blob = inhoud instanceof Blob ? inhoud : new Blob([inhoud], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = naam;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function blobNaarDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}

async function dataUrlNaarBlob(dataUrl) {
  return (await fetch(dataUrl)).blob();
}

function datumStempel() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// --- Export ----------------------------------------------------------------
export async function exporteerBackup() {
  const [dagen, instellingen, fotos] = await Promise.all([
    getAlleDagen(), getAlleInstellingen(), getAlleFotos(),
  ]);
  const fotosGecodeerd = await Promise.all(
    fotos.map(async (f) => ({
      datum: f.datum, gewichtKg: f.gewichtKg ?? null, label: f.label ?? null,
      aangemaakt: f.aangemaakt ?? null, blobDataUrl: await blobNaarDataUrl(f.blob),
    })),
  );
  const payload = {
    app: 'jona-fit', versie: BACKUP_VERSIE, geexporteerd: new Date().toISOString(),
    dagen, instellingen, fotos: fotosGecodeerd,
  };
  downloadBestand(`jona-fit-backup-${datumStempel()}.json`, JSON.stringify(payload, null, 2), 'application/json');
  return { dagen: dagen.length, fotos: fotos.length };
}

// --- Import ----------------------------------------------------------------
export async function importeerBackup(file) {
  const tekst = await file.text();
  const data = JSON.parse(tekst);
  if (data.app !== 'jona-fit' || !Array.isArray(data.dagen)) {
    throw new Error('Dit lijkt geen geldige Jona Fit back-up.');
  }
  await wisAlles();
  for (const dag of data.dagen) await putDagRuw(dag);
  for (const [key, waarde] of Object.entries(data.instellingen || {})) await setInstelling(key, waarde);
  for (const f of data.fotos || []) {
    const blob = await dataUrlNaarBlob(f.blobDataUrl);
    await voegFotoToe({ datum: f.datum, gewichtKg: f.gewichtKg, label: f.label, blob });
  }
  return { dagen: data.dagen.length, fotos: (data.fotos || []).length };
}

// --- .ics-herinneringen ----------------------------------------------------
function icsTijd(date) {
  const p = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}${p(date.getMonth() + 1)}${p(date.getDate())}T${p(date.getHours())}${p(date.getMinutes())}00`;
}

export function maakEnDownloadIcs() {
  const nu = new Date();
  const stamp = icsTijd(nu);
  const uid = (s) => `${s}-${nu.getTime()}@jona-fit`;

  // Dagelijks 20:00 — gewicht & stappen
  const avond = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate(), 20, 0, 0);
  // Maandelijks — progressiefoto (zelfde dag van de maand, 20:00)
  const foto = new Date(nu.getFullYear(), nu.getMonth(), nu.getDate(), 20, 0, 0);

  const lijnen = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Jona Fit//NL',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${uid('dagelijks')}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${icsTijd(avond)}`,
    'RRULE:FREQ=DAILY',
    'SUMMARY:Jona Fit — gewicht & stappen invoeren',
    'DESCRIPTION:Vul je daggewicht en stappen in de Jona Fit app in.',
    'BEGIN:VALARM',
    'TRIGGER:PT0M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Jona Fit — avondregistratie',
    'END:VALARM',
    'END:VEVENT',
    'BEGIN:VEVENT',
    `UID:${uid('maandelijks-foto')}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${icsTijd(foto)}`,
    'RRULE:FREQ=MONTHLY',
    'SUMMARY:Jona Fit — progressiefoto maken',
    'DESCRIPTION:Maak een nieuwe progressiefoto in de Jona Fit app.',
    'BEGIN:VALARM',
    'TRIGGER:PT0M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Jona Fit — progressiefoto',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  downloadBestand('jona-fit-herinneringen.ics', lijnen.join('\r\n'), 'text/calendar');
}
