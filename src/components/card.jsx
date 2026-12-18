const FALLBACK_IMG = "https://placehold.co/240x180/f5f5f5/111111?text=Product";

function StarIcon({ filled }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? "#FFAD33" : "#D4D4D4"}
      aria-hidden="true"
    >
      <path d="M12 2.2l2.95 6.08 6.7.97-4.85 4.72 1.15 6.68L12 17.2l-5.95 3.13 1.14-6.68-4.84-4.72 6.7-.97L12 2.2z" />
    </svg>
  );
}

function Card(props) {
  const hasAksiya = Boolean(props.aksiya);
  const ratingValue = Number(props.reting) || 0;
  const filledStars = Math.min(5, Math.max(0, Math.round(ratingValue)));

  return (
    <div className="card">
      <div className="card-img-box">
        {hasAksiya && <span className="badge">-{props.aksiya}</span>}
        <img
          src={props.img || FALLBACK_IMG}
          alt={props.name}
          className="card-img"
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_IMG) {
              e.currentTarget.src = FALLBACK_IMG;
            }
          }}
        />
        <button type="button" className="cart-btn" onClick={props.onAdd}>
          Add To Cart
        </button>
      </div>

      <h3 className="card-title">{props.name}</h3>

      <div className="card-prices">
        <span className="price">${props.price}</span>
      </div>

      {ratingValue > 0 && (
        <div className="rating">
          <div className="stars" aria-label={`Rating ${ratingValue} out of 5`}>
            {[1, 2, 3, 4, 5].map((num) => (
              <StarIcon key={num} filled={num <= filledStars} />
            ))}
          </div>
          <span className="reviews">({ratingValue})</span>
        </div>
      )}
    </div>
  );
}

export default Card;