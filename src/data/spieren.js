// Visueel spierfiguurtje: voor- en achteraanzicht met de getrainde spieren opgelicht.

const rect = (x, y, w, h, fill) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill}"></rect>`;

export function spierMapSvg(groepen = []) {
  const g = new Set(groepen);
  const c = (r) => (g.has(r) ? '#CCFF80' : '#3a4048'); // opgelicht vs. gedempt
  const sil = '#23272d';
  const bx = 72; // horizontale offset voor het achteraanzicht

  const silhouet = (ox) => `
    <circle cx="${ox + 30}" cy="9" r="6" fill="${sil}"></circle>
    <rect x="${ox + 20}" y="16" width="20" height="34" rx="6" fill="${sil}"></rect>
    <rect x="${ox + 11}" y="18" width="6" height="26" rx="3" fill="${sil}"></rect>
    <rect x="${ox + 43}" y="18" width="6" height="26" rx="3" fill="${sil}"></rect>
    <rect x="${ox + 21}" y="50" width="8" height="40" rx="3" fill="${sil}"></rect>
    <rect x="${ox + 31}" y="50" width="8" height="40" rx="3" fill="${sil}"></rect>`;

  return `<svg viewBox="0 0 140 102" class="w-full h-full" role="img" aria-label="Getrainde spieren (voor- en achteraanzicht)">
    ${silhouet(0)}
    <circle cx="18" cy="21" r="3" fill="${c('schouders')}"></circle>
    <circle cx="42" cy="21" r="3" fill="${c('schouders')}"></circle>
    ${rect(21, 25, 18, 7, c('borst'))}
    ${rect(11, 27, 6, 8, c('biceps'))}
    ${rect(43, 27, 6, 8, c('biceps'))}
    ${rect(25, 34, 10, 13, c('buikRecht'))}
    ${rect(21, 35, 3.5, 11, c('buikSchuin'))}
    ${rect(35.5, 35, 3.5, 11, c('buikSchuin'))}
    ${rect(21, 52, 8, 16, c('quadriceps'))}
    ${rect(31, 52, 8, 16, c('quadriceps'))}
    <text x="30" y="100" text-anchor="middle" font-size="7" fill="#8C919C" font-family="Instrument Sans, sans-serif">Voor</text>

    ${silhouet(bx)}
    ${rect(bx + 21, 24, 18, 6, c('bovenrug'))}
    ${rect(bx + 21, 31, 5, 9, c('lats'))}
    ${rect(bx + 34, 31, 5, 9, c('lats'))}
    ${rect(bx + 11, 27, 6, 8, c('triceps'))}
    ${rect(bx + 43, 27, 6, 8, c('triceps'))}
    ${rect(bx + 25, 41, 10, 7, c('onderrug'))}
    ${rect(bx + 22, 51, 7, 7, c('bilspieren'))}
    ${rect(bx + 31, 51, 7, 7, c('bilspieren'))}
    ${rect(bx + 22, 59, 7, 14, c('hamstrings'))}
    ${rect(bx + 31, 59, 7, 14, c('hamstrings'))}
    <text x="${bx + 30}" y="100" text-anchor="middle" font-size="7" fill="#8C919C" font-family="Instrument Sans, sans-serif">Achter</text>
  </svg>`;
}
