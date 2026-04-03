export function normalizeString(value = '') {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function filterArtisans(artisans, query) {
  const normalizedQuery = normalizeString(query);

  if (!normalizedQuery) {
    return artisans;
  }

  return artisans.filter((artisan) => {
    const fields = [artisan.name, artisan.specialty, artisan.location]
      .map(normalizeString)
      .join(' ');

    return fields.includes(normalizedQuery);
  });
}