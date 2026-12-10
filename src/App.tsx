import React, { useEffect, useState } from 'react';
import { LISTINGS, ListingItem } from './data/listings';
import { HomePage } from '../my-website/pages/HomePage';
import { ListingDetailPage } from '../my-website/pages/ListingDetailPage';
import { BookingPage } from '../my-website/pages/BookingPage';

type Screen = 'home' | 'detail' | 'booking';

function parseHash(): { screen: Screen; listingId?: string } {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('/booking')) return { screen: 'booking' };
  if (hash.startsWith('/listing/')) {
    return { screen: 'detail', listingId: hash.replace('/listing/', '') };
  }
  return { screen: 'home' };
}

export const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>(() => parseHash().screen);
  const [selectedListing, setSelectedListing] = useState<ListingItem>(() => {
    const { listingId } = parseHash();
    return LISTINGS.find((l) => l.id === listingId) || LISTINGS[0];
  });
  const [favorites, setFavorites] = useState<string[]>(['stay-2572']);
  const [showNavPill, setShowNavPill] = useState(true);
  const [bookingDraft, setBookingDraft] = useState({
    checkIn: '2026-11-13',
    checkOut: '2026-11-18',
    guests: 1,
    nights: 5,
  });

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setScreen(parsed.screen);
      if (parsed.listingId) {
        const found = LISTINGS.find((l) => l.id === parsed.listingId);
        if (found) setSelectedListing(found);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (next: Screen, listing?: ListingItem) => {
    const target = listing || selectedListing;
    if (listing) setSelectedListing(listing);
    setScreen(next);
    if (next === 'home') window.location.hash = '/';
    else if (next === 'detail') window.location.hash = `/listing/${target.id}`;
    else window.location.hash = '/booking';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenListing = (id: string) => {
    const found = LISTINGS.find((l) => l.id === id) || LISTINGS[0];
    navigateTo('detail', found);
  };

  const navPill = showNavPill ? (
    <div
      style={{
        background: '#111827',
        color: '#ffffff',
        padding: '8px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '12px',
        fontFamily: 'var(--font-family-sans)',
      }}
    >
      <span style={{ fontWeight: 600 }}>SD3781 Assignment 2 · 3 Connected Screens</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {(
          [
            ['home', '1. Home'],
            ['detail', '2. Listing Detail'],
            ['booking', '3. Booking Confirmation'],
          ] as [Screen, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => navigateTo(key)}
            style={{
              border: '1px solid rgba(255,255,255,0.22)',
              background: screen === key ? '#ffffff' : 'transparent',
              color: screen === key ? '#111827' : '#e5e7eb',
              padding: '4px 12px',
              borderRadius: '9999px',
              fontWeight: 600,
              fontSize: '12px',
              cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowNavPill(false)}
          aria-label="Hide screen switcher"
          style={{
            border: 'none',
            background: 'transparent',
            color: '#9ca3af',
            cursor: 'pointer',
            fontSize: '14px',
            marginLeft: '4px',
          }}
        >
          ✕
        </button>
      </div>
    </div>
  ) : null;

  return (
    <>
      {navPill}
      {screen === 'booking' && (
        <BookingPage
          listing={selectedListing}
          initialCheckIn={bookingDraft.checkIn}
          initialCheckOut={bookingDraft.checkOut}
          initialGuests={bookingDraft.guests}
          initialNights={bookingDraft.nights}
          onBackToDetail={() => navigateTo('detail')}
          onBackHome={() => navigateTo('home')}
        />
      )}
      {screen === 'detail' && (
        <ListingDetailPage
          listing={selectedListing}
          isFavorite={favorites.includes(selectedListing.id)}
          onToggleFavorite={handleToggleFavorite}
          onBackHome={() => navigateTo('home')}
          onReserve={(draft) => {
            setBookingDraft({
              checkIn: draft.checkIn,
              checkOut: draft.checkOut,
              guests: draft.guests,
              nights: draft.nights,
            });
            navigateTo('booking', draft.listing);
          }}
        />
      )}
      {screen === 'home' && (
        <HomePage
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenListing={handleOpenListing}
        />
      )}
    </>
  );
};
