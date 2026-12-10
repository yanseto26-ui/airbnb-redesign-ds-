import React, { useState } from 'react';
import { LISTINGS, ListingItem } from './data/listings';
import { HomePage } from '../my-website/pages/HomePage';
import { ListingDetailPage } from '../my-website/pages/ListingDetailPage';
import { BookingPage } from '../my-website/pages/BookingPage';

type Screen = 'home' | 'detail' | 'booking';

export const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedListing, setSelectedListing] = useState<ListingItem>(LISTINGS[0]);
  const [favorites, setFavorites] = useState<string[]>(['stay-2572']);
  const [bookingDraft, setBookingDraft] = useState({
    checkIn: '2026-11-13',
    checkOut: '2026-11-18',
    guests: 1,
    nights: 5,
  });

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenListing = (id: string) => {
    const found = LISTINGS.find((l) => l.id === id) || LISTINGS[0];
    setSelectedListing(found);
    setScreen('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (screen === 'booking') {
    return (
      <BookingPage
        listing={selectedListing}
        initialCheckIn={bookingDraft.checkIn}
        initialCheckOut={bookingDraft.checkOut}
        initialGuests={bookingDraft.guests}
        initialNights={bookingDraft.nights}
        onBackToDetail={() => setScreen('detail')}
        onBackHome={() => setScreen('home')}
      />
    );
  }

  if (screen === 'detail') {
    return (
      <ListingDetailPage
        listing={selectedListing}
        isFavorite={favorites.includes(selectedListing.id)}
        onToggleFavorite={handleToggleFavorite}
        onBackHome={() => setScreen('home')}
        onReserve={(draft) => {
          setSelectedListing(draft.listing);
          setBookingDraft({
            checkIn: draft.checkIn,
            checkOut: draft.checkOut,
            guests: draft.guests,
            nights: draft.nights,
          });
          setScreen('booking');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <HomePage
      favorites={favorites}
      onToggleFavorite={handleToggleFavorite}
      onOpenListing={handleOpenListing}
    />
  );
};
