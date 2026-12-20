export const money = (value) =>
  '$' + Number(value).toFixed(2).replace(/\.00$/, '');

export const averageRating = (reviews) =>
  reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

export const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
