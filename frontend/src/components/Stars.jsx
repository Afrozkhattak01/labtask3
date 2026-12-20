export default function Stars({ rating, className = '', children }) {
  const full = Math.round(rating);
  const label = `${Number(rating.toFixed(1))} out of 5 stars`;

  return (
    <span className={`stars ${className}`}>
      <span role="img" aria-label={label}>
        {'★'.repeat(full) + '☆'.repeat(5 - full)}
      </span>
      {children}
    </span>
  );
}
