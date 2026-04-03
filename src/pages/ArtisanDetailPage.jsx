import { useParams } from 'react-router-dom';
import Seo from '../components/common/Seo';
import RatingStars from '../components/common/RatingStars';
import ContactForm from '../components/artisan/ContactForm';
import { getArtisanById } from '../services/artisanService';
import NotFoundPage from './NotFoundPage';

function ArtisanDetailPage() {
  const { id } = useParams();
  const artisan = getArtisanById(id);

  if (!artisan) {
    return <NotFoundPage />;
  }

  return (
    <>
      <Seo
        title={`Trouve ton artisan | ${artisan.name}`}
        description={`Consultez la fiche de ${artisan.name}, ${artisan.specialty} à ${artisan.location}.`}
      />

      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <h1 className="mb-3">{artisan.name}</h1>
              <RatingStars rating={artisan.rating} />

              <p className="mt-3 mb-2">
                <strong>Spécialité :</strong> {artisan.specialty}
              </p>

              <p className="mb-4">
                <strong>Localisation :</strong> {artisan.location}
              </p>

              <section className="mb-4">
                <h2 className="h3 mb-3">À propos</h2>
                <p>{artisan.about}</p>
              </section>

              {artisan.website && (
                <p>
                  <strong>Site web :</strong>{' '}
                  <a href={artisan.website} target="_blank" rel="noreferrer noopener">
                    Visiter le site de l’artisan
                  </a>
                </p>
              )}
            </div>

            <div className="col-lg-6">
              <ContactForm artisan={artisan} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ArtisanDetailPage;