import artisans from '../data/artisans.json';

export function getAllArtisans() {
  return artisans;
}

export function getTopArtisans() {
  return artisans.filter((artisan) => artisan.top).slice(0, 3);
}

export function getArtisansByCategory(category) {
  return artisans.filter((artisan) => artisan.category === category);
}

export function getArtisanById(id) {
  return artisans.find((artisan) => artisan.id === Number(id));
}