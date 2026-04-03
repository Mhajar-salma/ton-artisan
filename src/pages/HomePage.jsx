import { Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
import ArtisanCard from '../components/artisan/ArtisanCard';
import { getTopArtisans } from '../services/artisanService';

function HomePage() {
  const topArtisans = getTopArtisans();

  return (
    <>
      <Seo
        title="Trouve ton artisan | Accueil"
        description="Trouvez facilement un artisan en Auvergne-Rhône-Alpes selon sa catégorie, sa spécialité ou sa ville."
      />

      <section className="hero-section py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <h1 className="display-5 fw-bold mb-3">Trouve ton artisan en Auvergne-Rhône-Alpes</h1>
              <p className="lead mb-4">
                Une plateforme simple, claire et accessible pour trouver un artisan près de chez vous,
                consulter sa fiche et le contacter rapidement.
              </p>
              <Link to="/artisans/batiment" className="btn btn-primary btn-lg">
                Découvrir les artisans
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="mb-4">Comment trouver mon artisan ?</h2>
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <article className="step-card h-100 p-4 bg-white rounded-4 shadow-sm">
                <p className="step-number">1</p>
                <p>Choisir la catégorie d’artisanat dans le menu.</p>
              </article>
            </div>
            <div className="col-md-6 col-lg-3">
              <article className="step-card h-100 p-4 bg-white rounded-4 shadow-sm">
                <p className="step-number">2</p>
                <p>Choisir un artisan.</p>
              </article>
            </div>
            <div className="col-md-6 col-lg-3">
              <article className="step-card h-100 p-4 bg-white rounded-4 shadow-sm">
                <p className="step-number">3</p>
                <p>Le contacter via le formulaire de contact.</p>
              </article>
            </div>
            <div className="col-md-6 col-lg-3">
              <article className="step-card h-100 p-4 bg-white rounded-4 shadow-sm">
                <p className="step-number">4</p>
                <p>Une réponse sera apportée sous 48h.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <h2 className="mb-4">Les artisans du mois</h2>
          <div className="row g-4">
            {topArtisans.map((artisan) => (
              <div className="col-md-6 col-lg-4" key={artisan.id}>
                <ArtisanCard artisan={artisan} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;