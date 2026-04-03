import { Link } from 'react-router-dom';
import RatingStars from '../common/RatingStars';

function ArtisanCard({ artisan }) {
  return (
    <article className="card artisan-card h-100 shadow-sm border-0">
      <div className="card-body d-flex flex-column">
        <h2 className="h5 card-title">{artisan.name}</h2>
        <RatingStars rating={artisan.rating} />
        <p className="mb-2">
          <strong>Spécialité :</strong> {artisan.specialty}
        </p>
        <p className="mb-4">
          <strong>Localisation :</strong> {artisan.location}
        </p>
        <Link className="btn btn-primary mt-auto align-self-start" to={`/artisan/${artisan.id}`}>
          Voir la fiche
        </Link>
      </div>
    </article>
  );
}

export default ArtisanCard;