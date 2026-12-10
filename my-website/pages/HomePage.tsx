import React, { useMemo, useState } from 'react';
import { Header } from '../../src/components/Header/Header';
import { SearchBar } from '../../src/components/SearchBar/SearchBar';
import { ServiceTab } from '../../src/components/ServiceTab/ServiceTab';
import { ReservationCard } from '../../src/components/ReservationCard/ReservationCard';
import { Chip } from '../../src/components/Chip/Chip';
import { ListingCard } from '../../src/components/ListingCard/ListingCard';
import { Footer } from '../../src/components/Footer/Footer';
import { Button } from '../../src/components/Button/Button';
import {
  LISTINGS,
  RESERVATIONS,
  ServiceTabType,
  StayCategory,
} from '../../src/data/listings';
import './HomePage.css';

export interface HomePageProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenListing: (id: string) => void;
}

const SERVICE_TABS: { id: ServiceTabType; label: string; iconSrc: string }[] = [
  { id: 'All', label: 'All', iconSrc: '/assets/icons/Type=All.png' },
  { id: 'Homes', label: 'Homes', iconSrc: '/assets/icons/Type=Homes.png' },
  { id: 'Hotels', label: 'Hotels', iconSrc: '/assets/icons/Type=Hotels.png' },
  { id: 'Experiences', label: 'Experiences', iconSrc: '/assets/icons/Type=Experiences.png' },
  { id: 'Services', label: 'Services', iconSrc: '/assets/icons/Type=Services.png' },
];

const CATEGORIES: ('All' | StayCategory)[] = ['All', 'Hotels', 'Motel', 'Guesthouse', 'Resort'];

export const HomePage: React.FC<HomePageProps> = ({
  favorites,
  onToggleFavorite,
  onOpenListing,
}) => {
  const [activeService, setActiveService] = useState<ServiceTabType>('All');
  const [activeCategory, setActiveCategory] = useState<'All' | StayCategory>('All');
  const [whereQuery, setWhereQuery] = useState('');
  const [appliedWhere, setAppliedWhere] = useState('');
  const [checkIn, setCheckIn] = useState('2026-11-13');
  const [checkOut, setCheckOut] = useState('2026-11-18');
  const [guests, setGuests] = useState(0);

  const filteredListings = useMemo(() => {
    return LISTINGS.filter((item) => {
      if (activeService !== 'All' && item.serviceType !== activeService) return false;
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (guests > 0 && item.maxGuests < guests) return false;
      if (appliedWhere.trim()) {
        const q = appliedWhere.trim().toLowerCase();
        const hay = `${item.location} ${item.title} ${item.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeService, activeCategory, guests, appliedWhere]);

  const handleReset = () => {
    setActiveService('All');
    setActiveCategory('All');
    setWhereQuery('');
    setAppliedWhere('');
    setGuests(0);
  };

  return (
    <div className="ab-page" id="top">
      <Header variant="default" onLogoClick={handleReset} />

      <section className="ab-hero" aria-label="Start your trip">
        <div className="ab-hero__scrim" />
        <div className="ab-hero__inner">
          <h1 className="ab-hero__title">Start Your Trip with Airbnb</h1>

          <div className="ab-hero__tabs" role="tablist" aria-label="Stay categories">
            {SERVICE_TABS.map((tab) => (
              <ServiceTab
                key={tab.id}
                id={tab.id}
                label={tab.label}
                iconSrc={tab.iconSrc}
                active={activeService === tab.id}
                onSelect={(id) => {
                  setActiveService(id);
                  setActiveCategory('All');
                }}
              />
            ))}
          </div>

          <SearchBar
            where={whereQuery}
            checkIn={checkIn}
            checkOut={checkOut}
            guests={guests}
            onWhereChange={setWhereQuery}
            onCheckInChange={setCheckIn}
            onCheckOutChange={setCheckOut}
            onGuestsChange={setGuests}
            onSearch={() => setAppliedWhere(whereQuery)}
          />
        </div>
      </section>

      <main className="ab-home-main">
        <section className="ab-reservations-strip" aria-label="Your reservations">
          {RESERVATIONS.map((res) => (
            <ReservationCard
              key={res.id}
              reservation={res}
              onSelect={onOpenListing}
            />
          ))}
        </section>

        <section className="ab-stays-section" aria-label="Browse stays">
          <div className="ab-stays-section__header">
            <h2 className="ab-stays-section__title">
              {appliedWhere.trim() ? `Stays matching "${appliedWhere.trim()}"` : 'Stay in South Korea'}
            </h2>
            <div className="ab-stays-section__chips">
              {CATEGORIES.map((cat) => (
                <Chip
                  key={cat}
                  label={cat}
                  selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                />
              ))}
            </div>
          </div>

          {filteredListings.length === 0 ? (
            <div className="ab-empty-state">
              <p className="ab-empty-state__title">No stays found</p>
              <p className="ab-empty-state__desc">
                Try clearing your destination filter or selecting a different stay category.
              </p>
              <Button variant="tertiary" size="sm" onClick={handleReset}>
                Reset filters
              </Button>
            </div>
          ) : (
            <div className="ab-stays-grid">
              {filteredListings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  isFavorite={favorites.includes(listing.id)}
                  onToggleFavorite={onToggleFavorite}
                  onSelect={onOpenListing}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};
