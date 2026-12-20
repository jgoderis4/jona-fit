// IndexedDB-laag voor Jona Fit (via idb). Alles blijft lokaal op het toestel.
import { openDB } from 'idb';

const DB_NAME = 'jona-fit';
const DB_VERSION = 2;

export const STORES = {
  DAGEN: 'dagregistraties', // key: datum (YYYY-MM-DD)
  FOTOS: 'fotos', // key: id (auto) — gebruikt vanaf Fase 3
  INSTELLINGEN: 'instellingen', // key: key
  EIGEN: 'eigenOefeningen', // key: id (auto) — zelf toegevoegde oefeningen
};

let dbPromise = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORES.DAGEN)) {
          db.createObjectStore(STORES.DAGEN, { keyPath: 'datum' });
        }
        if (!db.objectStoreNames.contains(STORES.FOTOS)) {
          db.createObjectStore(STORES.FOTOS, { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains(STORES.INSTELLINGEN)) {
          db.createObjectStore(STORES.INSTELLINGEN, { keyPath: 'key' });
        }
        if (!db.objectStoreNames.contains(STORES.EIGEN)) {
          db.createObjectStore(STORES.EIGEN, { keyPath: 'id', autoIncrement: true });
        }
      },
    });
  }
  return dbPromise;
}

// --- Dagregistraties -------------------------------------------------------
export async function getDag(datum) {
  return (await getDB()).get(STORES.DAGEN, datum);
}

export async function getAlleDagen() {
  const all = await (await getDB()).getAll(STORES.DAGEN);
  // Oplopend op datum (oud → nieuw)
  return all.sort((a, b) => (a.datum < b.datum ? -1 : a.datum > b.datum ? 1 : 0));
}

// Voegt samen met bestaande registratie van die dag (merge) en schrijft weg.
export async function patchDag(datum, patch) {
  const db = await getDB();
  const bestaand = (await db.get(STORES.DAGEN, datum)) || { datum, aangemaakt: datum };
  const nieuw = { ...bestaand, ...patch, datum, gewijzigd: new Date().toISOString() };
  await db.put(STORES.DAGEN, nieuw);
  return nieuw;
}

export async function verwijderDag(datum) {
  await (await getDB()).delete(STORES.DAGEN, datum);
}

// Schrijft een volledige dagregistratie weg zoals-is (voor back-up import).
export async function putDagRuw(dag) {
  await (await getDB()).put(STORES.DAGEN, dag);
}

// --- Foto's ----------------------------------------------------------------
export async function voegFotoToe(foto) {
  const db = await getDB();
  return db.add(STORES.FOTOS, { ...foto, aangemaakt: new Date().toISOString() });
}

export async function getAlleFotos() {
  const all = await (await getDB()).getAll(STORES.FOTOS);
  // Oplopend op datum (oud → nieuw), dan op id.
  return all.sort((a, b) => (a.datum < b.datum ? -1 : a.datum > b.datum ? 1 : a.id - b.id));
}

export async function verwijderFoto(id) {
  await (await getDB()).delete(STORES.FOTOS, id);
}

export async function getFotosAantal() {
  return (await getDB()).count(STORES.FOTOS);
}

// --- Instellingen ----------------------------------------------------------
export async function getInstelling(key, standaard = undefined) {
  const rec = await (await getDB()).get(STORES.INSTELLINGEN, key);
  return rec ? rec.waarde : standaard;
}

export async function setInstelling(key, waarde) {
  await (await getDB()).put(STORES.INSTELLINGEN, { key, waarde });
  return waarde;
}

export async function getAlleInstellingen() {
  const all = await (await getDB()).getAll(STORES.INSTELLINGEN);
  const obj = {};
  for (const { key, waarde } of all) obj[key] = waarde;
  return obj;
}

// --- Eigen oefeningen ------------------------------------------------------
export async function voegEigenOefeningToe(oef) {
  const db = await getDB();
  return db.add(STORES.EIGEN, { ...oef, aangemaakt: new Date().toISOString() });
}

export async function getEigenOefeningen() {
  return (await getDB()).getAll(STORES.EIGEN);
}

export async function verwijderEigenOefening(id) {
  await (await getDB()).delete(STORES.EIGEN, id);
}

// --- Beheer ----------------------------------------------------------------
export async function wisAlles() {
  const db = await getDB();
  await Promise.all([
    db.clear(STORES.DAGEN),
    db.clear(STORES.FOTOS),
    db.clear(STORES.INSTELLINGEN),
    db.clear(STORES.EIGEN),
  ]);
}
