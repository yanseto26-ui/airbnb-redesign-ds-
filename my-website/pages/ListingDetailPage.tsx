import React, { useState } from 'react';
import { Header } from '../../src/components/Header/Header';
import { PriceCard } from '../../src/components/PriceCard/PriceCard';
import { Button } from '../../src/components/Button/Button';
import { Footer } from '../../src/components/Footer/Footer';
import { ListingItem } from '../../src/data/listings';
import './ListingDetailPage.css';

export interface ListingDetailPageProps {
  listing: ListingItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBackHome: () => void;
  onReserve: (bookingDraft: {
    listing: ListingItem;
    checkIn: string;
    checkOut: string;
    guests: number;
    nights: number;
  }) => void;
}

export const ListingDetailPage: React.FC<ListingDetailPageProps> = ({
  listing,
  isFavorite,
  onToggleFavorite,
  onBackHome,
  onReserve,
}) => {
  const [checkIn, setCheckIn] = useState('2026-11-13');
  const [checkOut, setCheckOut] = useState('2026-11-18');
  const [guests, setGuests] = useState(1);
  const [showOriginal, setShowOriginal] = useState(false);
  const [showMoreDesc, setShowMoreDesc] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const nights = Math.max(
    1,
    Math.round(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)
    ) || 5
  );

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="ab-page">
      <Header variant="compact" onLogoClick={onBackHome} onCompactSearchClick={onBackHome} />

      <main className="ab-detail-main">
        <div className="ab-detail-titlebar">
          <h1 className="ab-detail-titlebar__heading">{listing.title}</h1>
          <div className="ab-detail-titlebar__actions">
            <button
              type="button"
              className="ab-detail-action-link"
              onClick={() => showNotice('Listing link copied to clipboard')}
            >
              Share
            </button>
            <button
              type="button"
              className="ab-detail-action-link"
              onClick={() => onToggleFavorite(listing.id)}
            >
              {isFavorite ? '♥ Saved' : '♡ Save'}
            </button>
          </div>
        </div>

        <section className="ab-bento-gallery" aria-label="Listing photos">
          <div className="ab-bento-gallery__hero">
            <img src={listing.images[0]} alt={listing.title} />
          </div>
          <div className="ab-bento-gallery__grid">
            {listing.images.slice(1, 5).map((img, i) => (
              <div key={i} className="ab-bento-gallery__cell">
                <img src={img} alt={`${listing.title} view ${i + 2}`} />
              </div>
            ))}
          </div>
          <button
            type="button"
            className="ab-bento-gallery__all-btn"
            onClick={() => setShowAllPhotos(true)}
          >
            Show all photos
          </button>
        </section>

        <div className="ab-detail-columns">
          <div className="ab-detail-left">
            <section className="ab-detail-summary">
              <h2 className="ab-detail-summary__title">Entire home in {listing.location}</h2>
              <p className="ab-detail-summary__specs">
                {listing.maxGuests} guests · {listing.bedrooms} bedrooms · {listing.beds} beds · {listing.bathrooms} bathrooms
              </p>
            </section>

            {listing.isGuestFavourite && (
              <section className="ab-guest-fav-card" aria-label="Guest favourite badge">
                <div className="ab-guest-fav-card__badge">
                  <span className="ab-guest-fav-card__wreath">Guest favourite</span>
                </div>
                <p className="ab-guest-fav-card__desc">
                  One of the most loved homes on Airbnb, according to guests
                </p>
                <div className="ab-guest-fav-card__stats">
                  <div>
                    <strong>{listing.rating.toFixed(2)}</strong>
                    <span>★★★★★</span>
                  </div>
                  <div className="ab-guest-fav-card__divider" />
                  <div>
                    <strong>{listing.reviewsCount}</strong>
                    <span>Reviews</span>
                  </div>
                </div>
              </section>
            )}

            <section className="ab-highlights" aria-label="Listing highlights">
              {listing.highlights.map((h, idx) => (
                <div key={idx} className="ab-highlight-row">
                  <img src={h.icon} alt="" className="ab-highlight-row__icon" />
                  <div>
                    <div className="ab-highlight-row__title">{h.title}</div>
                    <div className="ab-highlight-row__sub">{h.subtitle}</div>
                  </div>
                </div>
              ))}
            </section>

            <section className="ab-translation-banner">
              <span>Some info has been automatically translated. </span>
              <button
                type="button"
                className="ab-inline-link"
                onClick={() => setShowOriginal((prev) => !prev)}
              >
                {showOriginal ? 'Show English translation' : 'Show original'}
              </button>
            </section>

            <section className="ab-description">
              <p>{showOriginal ? listing.koreanOriginal : listing.description}</p>
              {showMoreDesc && (
                <p>
                  Guests enjoy private check-in, dedicated high-speed Wi-Fi, curated architectural lighting, and complimentary coffee & tea essentials for morning coastal walks.
                </p>
              )}
              <Button
                variant="tertiary"
                size="sm"
                onClick={() => setShowMoreDesc((prev) => !prev)}
              >
                {showMoreDesc ? 'Show less' : 'Show more'}
              </Button>
            </section>

            <section className="ab-sleep-section">
              <h2 className="ab-section-heading">Where you&apos;ll sleep</h2>
              <div className="ab-sleep-grid">
                {listing.bedroomCards.map((room, i) => (
                  <div key={i} className="ab-sleep-card">
                    <img src={room.image} alt={room.name} className="ab-sleep-card__img" />
                    <div className="ab-sleep-card__name">{room.name}</div>
                    <div className="ab-sleep-card__bed">{room.bedInfo}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="ab-detail-right">
            <PriceCard
              pricePerNight={listing.pricePerNight}
              originalPricePerNight={listing.originalPricePerNight}
              rating={listing.rating}
              reviewsCount={listing.reviewsCount}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
              maxGuests={listing.maxGuests}
              nights={nights}
              cleaningFee={listing.cleaningFee}
              longStayDiscount={listing.longStayDiscount}
              onCheckInChange={setCheckIn}
              onCheckOutChange={setCheckOut}
              onGuestsChange={setGuests}
              onReserve={() => onReserve({ listing, checkIn, checkOut, guests, nights })}
              onReport={() => showNotice('Report dialog opened (demo mode)')}
            />
          </div>
        </div>
      </main>

      {showAllPhotos && (
        <div className="ab-modal" role="dialog" aria-modal="true" aria-label="All photos">
          <div className="ab-modal__box">
            <div className="ab-modal__top">
              <strong>{listing.title} — Photo Gallery</strong>
              <Button variant="tertiary" size="sm" onClick={() => setShowAllPhotos(false)}>
                Close
              </Button>
            </div>
            <div className="ab-modal__gallery">
              {listing.images.map((src, idx) => (
                <img key={idx} src={src} alt={`${listing.title} ${idx + 1}`} />
              ))}
            </div>
          </div>
        </div>
      )}

      {toast && <div className="ab-toast" role="status">{toast}</div>}

      <Footer />
    </div>
  );
};
