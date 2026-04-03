import { Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
import notFoundImage from '../assets/not-found.webp';

function NotFoundPage() {
  return (
    <>
      <Seo
        title="Trouve ton artisan | 404"
        description="La page demandée est introuvable sur le site Trouve ton artisan."
      />

      <section className="py-5 text-center">
        <div className="container">
          <img
            src={notFoundImage}
            alt="Illustration d’une page non trouvée"
            className="img-fluid mb-4"
            style={{ maxWidth: '320px' }}
          />
          <h1 className="display-1 fw-bold">404</h1>
          <p className="lead mb-4">La page que vous recherchez n’existe pas.</p>
          <Link to="/" className="btn btn-primary">
            Retour à l’accueil
          </Link>
        </div>
      </section>
    </>
  );
}

export default NotFoundPage;