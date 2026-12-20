// YouTube-zoekhulp: haalt automatisch een insluitbare demo-video op bij een oefeningnaam.
// Vereist een (gratis) YouTube Data API v3-sleutel, opgeslagen in de instellingen.

export async function zoekVideoId(zoekterm, apiKey) {
  if (!apiKey) throw new Error('GEEN_SLEUTEL');
  const q = encodeURIComponent(`${zoekterm} exercise demonstration form`);
  const url =
    'https://www.googleapis.com/youtube/v3/search' +
    `?part=snippet&type=video&videoEmbeddable=true&safeSearch=none&maxResults=1&q=${q}&key=${apiKey}`;
  let res;
  try {
    res = await fetch(url);
  } catch (_) {
    throw new Error('NETWERK');
  }
  if (res.status === 403 || res.status === 400) throw new Error('SLEUTEL_OF_QUOTA');
  if (!res.ok) throw new Error('ZOEKEN_MISLUKT');
  const data = await res.json();
  const id = data.items && data.items[0] && data.items[0].id && data.items[0].id.videoId;
  if (!id) throw new Error('GEEN_RESULTAAT');
  return id;
}

export function foutTekst(code) {
  switch (code) {
    case 'GEEN_SLEUTEL':
      return 'Geen YouTube-sleutel ingesteld — voeg er een toe in Instellingen om video’s automatisch op te halen.';
    case 'SLEUTEL_OF_QUOTA':
      return 'YouTube-sleutel ongeldig of dagelijkse limiet bereikt.';
    case 'GEEN_RESULTAAT':
      return 'Geen video gevonden voor deze naam.';
    case 'NETWERK':
      return 'Geen internetverbinding om de video op te halen.';
    default:
      return 'Video automatisch ophalen mislukt.';
  }
}
