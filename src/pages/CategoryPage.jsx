import { useParams } from 'react-router-dom';
import Seo from '../components/common/Seo';
import ArtisanCard from '../components/artisan/ArtisanCard';
import { getArtisansByCategory } from '../services/artisanService';

const categoryLabels = {
  batiment: 'Bâtiment',
  services: 'Services',
  fabrication: 'Fabrication',
  alimentation: 'Alimentation'
};

function CategoryPage() {
  const { category } = useParams();
  const artisans = getArtisansByCategory(category);
  const categoryLabel = categoryLabels[category] || 'Catégorie';

  return (
    <>
      <Seo
        title={`Trouve ton artisan | ${categoryLabel}`}
        description={`Découvrez les artisans de la catégorie ${categoryLabel} en Auvergne-Rhône-Alpes.`}
      />

      <section className="py-5">
        <div className="container">
          <h1 className="mb-4">Artisans — {categoryLabel}</h1>

          {artisans.length > 0 ? (
            <div className="row g-4">
              {artisans.map((artisan) => (
                <div className="col-md-6 col-lg-4" key={artisan.id}>
                  <ArtisanCard artisan={artisan} />
                </div>
              ))}
            </div>
          ) : (
            <p>Aucun artisan n’est disponible pour cette catégorie.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default CategoryPage;