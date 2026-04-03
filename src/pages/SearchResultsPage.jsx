import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Seo from '../components/common/Seo';
import ArtisanCard from '../components/artisan/ArtisanCard';
import { getAllArtisans } from '../services/artisanService';
import { filterArtisans } from '../utils/search';

function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const artisans = getAllArtisans();

  const results = useMemo(() => filterArtisans(artisans, query), [artisans, query]);

  return (
    <>
      <Seo
        title={`Trouve ton artisan | Recherche${query ? ` - ${query}` : ''}`}
        description="Résultats de recherche des artisans selon le nom, la spécialité ou la ville."
      />

      <section className="py-5">
        <div className="container">
          <h1 className="mb-4">Résultats de recherche</h1>
          <p className="mb-4">
            Recherche : <strong>{query || 'Aucun mot-clé saisi'}</strong>
          </p>

          {results.length > 0 ? (
            <div className="row g-4">
              {results.map((artisan) => (
                <div className="col-md-6 col-lg-4" key={artisan.id}>
                  <ArtisanCard artisan={artisan} />
                </div>
              ))}
            </div>
          ) : (
            <p>Aucun artisan ne correspond à votre recherche.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default SearchResultsPage;