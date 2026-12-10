import React, { useState } from 'react';
import { ListingItem } from '../../data/listings';
import './ListingCard.css';

export interface ListingCardProps {
  listing: ListingItem;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
  onSelect?: (id: string) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  isFavorite = false,
  onToggleFavorite,
  onSelect,
}) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const totalPhotos = listing.images.length;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoIndex((prev) => (prev + 1) % totalPhotos);
  };

  const handleHeart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite?.(listing.id);
  };

  return (
    <article
      className="ab-listing-card"
      onClick={() => onSelect?.(listing.id)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect?.(listing.id);
        }
      }}
      aria-label={`${listing.location}, $${listing.pricePerNight} per night, rated ${listing.rating}`}
    >
      <div className="ab-listing-card__media">
        <img
          src={listing.images[photoIndex]}
          alt={listing.title}
          className="ab-listing-card__img"
          loading="lazy"
        />

        {listing.isGuestFavourite && (
          <span className="ab-listing-card__badge">Guest favourite</span>
        )}

        <button
          type="button"
          className={`ab-listing-card__heart ${isFavorite ? 'ab-listing-card__heart--active' : ''}`}
          onClick={handleHeart}
          aria-label={isFavorite ? 'Remove from saved stays' : 'Save stay'}
          aria-pressed={isFavorite}
        >
          <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true">
            <path
              d="M16 28c7-4.73 14-10 14-17a6.98 6.98 0 0 0-7-7c-1.8 0-3.58.68-4.95 2.05L16 8.1l-2.05-2.05a6.98 6.98 0 0 0-9.9 0A6.98 6.98 0 0 0 2 11c0 7 7 12.27 14 17z"
              fill={isFavorite ? '#FF385C' : 'rgba(0, 0, 0, 0.45)'}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </svg>
        </button>

        {totalPhotos > 1 && (
          <>
            <button
              type="button"
              className="ab-listing-card__nav ab-listing-card__nav--prev"
              onClick={handlePrev}
              aria-label="Previous photo"
            >
              <img src="/assets/icons/Type=Previous.svg" alt="" />
            </button>
            <button
              type="button"
              className="ab-listing-card__nav ab-listing-card__nav--next"
              onClick={handleNext}
              aria-label="Next photo"
            >
              <img src="/assets/icons/Type=Next.svg" alt="" />
            </button>
            <div className="ab-listing-card__dots" aria-hidden="true">
              {listing.images.slice(0, 5).map((_, idx) => (
                <span
                  key={idx}
                  className={`ab-listing-card__dot ${idx === photoIndex ? 'ab-listing-card__dot--active' : ''}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="ab-listing-card__body">
        <div className="ab-listing-card__row">
          <h3 className="ab-listing-card__title">{listing.location}</h3>
          <span className="ab-listing-card__rating">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0.5l2.35 4.76 5.25.76-3.8 3.7.9 5.23L8 12.48l-4.7 2.47.9-5.23-3.8-3.7 5.25-.76L8 0.5z" />
            </svg>
            {listing.rating.toFixed(2)}
          </span>
        </div>
        <p className="ab-listing-card__meta">{listing.subtitle}</p>
        <p className="ab-listing-card__meta">{listing.dates}</p>
        <p className="ab-listing-card__price">
          <strong>${listing.pricePerNight}</strong> <span>night</span>
        </p>
      </div>
    </article>
  );
};
