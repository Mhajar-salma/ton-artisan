function RatingStars({ rating }) {
  const fullStars = Math.round(rating);

  return (
    <div className="artisan-rating" aria-label={`Note de ${rating} sur 5`}>
      <span className="me-2 fw-semibold">{rating}/5</span>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} aria-hidden="true">
          {star <= fullStars ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
}

export default RatingStars;