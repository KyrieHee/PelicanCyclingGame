import React from 'react';

interface StarRatingProps {
  stars: number;
  size?: 'sm' | 'lg';
}

export const StarRating: React.FC<StarRatingProps> = ({ stars, size = 'sm' }) => {
  return (
    <div className={size === 'lg' ? 'big-stars' : 'ln-stars'} aria-label={`${stars} 星评分`}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={i <= stars ? 'star-on' : 'star-off'}>★</span>
      ))}
    </div>
  );
};
