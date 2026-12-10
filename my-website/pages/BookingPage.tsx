import React, { useState } from 'react';
import { Header } from '../../src/components/Header/Header';
import { Button } from '../../src/components/Button/Button';
import { Footer } from '../../src/components/Footer/Footer';
import { ListingItem } from '../../src/data/listings';
import './BookingPage.css';

export interface BookingPageProps {
  listing: ListingItem;
  initialCheckIn: string;
  initialCheckOut: string;
  initialGuests: number;
  initialNights: number;
  onBackToDetail: () => void;
  onBackHome: () => void;
}

export const BookingPage: React.FC<BookingPageProps> = ({
  listing,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  initialNights,
  onBackToDetail,
  onBackHome,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [payOption, setPayOption] = useState<'now' | 'later' | 'klarna'>('now');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'google'>('card');
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [editingDates, setEditingDates] = useState(false);
  const [editingGuests, setEditingGuests] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const nights = Math.max(
    1,
    Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000) || initialNights
  );
  const base = (listing.originalPricePerNight || listing.pricePerNight) * nights;
  const discount = nights >= 5 ? listing.longStayDiscount : 0;
  const total = Math.max(0, base - discount + listing.cleaningFee);
  const split3 = (total / 3).toFixed(2);

  return (
    <div className="ab-page">
      <Header variant="default" onLogoClick={onBackHome} />

      <main className="ab-booking-main">
        <div className="ab-booking-heading">
          <button
            type="button"
            className="ab-booking-back"
            onClick={onBackToDetail}
            aria-label="Back to listing detail"
          >
            <img src="/assets/icons/Type=Previous.svg" alt="" />
          </button>
          <h1>Confirm and pay</h1>
        </div>

        {confirmed ? (
          <section className="ab-confirmed-card" aria-live="polite">
            <span className="ab-confirmed-card__badge">Reservation Confirmed (Demo)</span>
            <h2>You&apos;re going to {listing.location}</h2>
            <p>
              Thanks! This is a demo — no real booking or payment was made. Your reservation code for <strong>{listing.title}</strong> is <code>HMK8429XP</code>.
            </p>
            <div className="ab-confirmed-card__actions">
              <Button variant="primary" size="md" onClick={onBackHome}>
                Back to Home
              </Button>
              <Button variant="tertiary" size="md" onClick={onBackToDetail}>
                View Listing
              </Button>
            </div>
          </section>
        ) : (
          <div className="ab-booking-grid">
            <div className="ab-booking-steps">
              <section className={`ab-step-card ${step === 1 ? 'ab-step-card--active' : ''}`}>
                <div className="ab-step-card__head">
                  <h2>1. Choose when to pay</h2>
                  {step > 1 && (
                    <button type="button" className="ab-inline-link" onClick={() => setStep(1)}>
                      Edit
                    </button>
                  )}
                </div>
                {step === 1 && (
                  <div className="ab-step-card__body">
                    <label className="ab-radio-row">
                      <div>
                        <div className="ab-radio-row__title">Pay ${total.toLocaleString()}.00 now</div>
                      </div>
                      <input
                        type="radio"
                        name="payWhen"
                        checked={payOption === 'now'}
                        onChange={() => setPayOption('now')}
                      />
                    </label>
                    <label className="ab-radio-row">
                      <div>
                        <div className="ab-radio-row__title">Pay $0 now</div>
                        <div className="ab-radio-row__sub">
                          ${total.toLocaleString()}.00 charged before check-in. No extra fees.
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="payWhen"
                        checked={payOption === 'later'}
                        onChange={() => setPayOption('later')}
                      />
                    </label>
                    <label className="ab-radio-row">
                      <div>
                        <div className="ab-radio-row__title">Pay in 3 payments with Klarna</div>
                        <div className="ab-radio-row__sub">
                          3 interest-free payments of ${split3} each.
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="payWhen"
                        checked={payOption === 'klarna'}
                        onChange={() => setPayOption('klarna')}
                      />
                    </label>
                    <div className="ab-step-card__footer">
                      <Button variant="secondary" size="md" onClick={() => setStep(2)}>
                        Next
                      </Button>
                    </div>
                  </div>
                )}
              </section>

              <section className={`ab-step-card ${step === 2 ? 'ab-step-card--active' : ''}`}>
                <div className="ab-step-card__head">
                  <h2>2. Add a payment method</h2>
                  {step > 2 && (
                    <button type="button" className="ab-inline-link" onClick={() => setStep(2)}>
                      Edit
                    </button>
                  )}
                </div>
                {step === 2 && (
                  <div className="ab-step-card__body">
                    <div className="ab-pay-methods">
                      {(['card', 'apple', 'google'] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          className={`ab-pay-pill ${paymentMethod === m ? 'ab-pay-pill--active' : ''}`}
                          onClick={() => setPaymentMethod(m)}
                        >
                          {m === 'card' ? 'Credit or debit card' : m === 'apple' ? 'Apple Pay' : 'Google Pay'}
                        </button>
                      ))}
                    </div>
                    <div className="ab-step-card__footer">
                      <Button variant="secondary" size="md" onClick={() => setStep(3)}>
                        Next
                      </Button>
                    </div>
                  </div>
                )}
              </section>

              <section className={`ab-step-card ${step === 3 ? 'ab-step-card--active' : ''}`}>
                <div className="ab-step-card__head">
                  <h2>3. Review your reservation</h2>
                </div>
                {step === 3 && (
                  <div className="ab-step-card__body">
                    <p className="ab-radio-row__sub">
                      Free cancellation before Nov 10. Cancel before check-in for a full refund.
                    </p>
                    <Button variant="primary" size="lg" fullWidth onClick={() => setConfirmed(true)}>
                      Confirm and pay (Demo)
                    </Button>
                  </div>
                )}
              </section>
            </div>

            <aside className="ab-booking-summary">
              <div className="ab-summary-card">
                <div className="ab-summary-card__top">
                  <img src={listing.images[0]} alt={listing.title} className="ab-summary-card__img" />
                  <div>
                    <div className="ab-summary-card__title">{listing.title}</div>
                    <div className="ab-summary-card__rating">
                      ★ {listing.rating.toFixed(2)} ({listing.reviewsCount}) · Guest favourite
                    </div>
                  </div>
                </div>

                <div className="ab-summary-card__block">
                  <strong>Free cancellation</strong>
                  <p>Cancel before check-in for a full refund.</p>
                </div>

                <div className="ab-summary-card__row">
                  <div>
                    <strong>Dates</strong>
                    {editingDates ? (
                      <div className="ab-summary-card__inline-edit">
                        <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
                        <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
                      </div>
                    ) : (
                      <p>{checkIn} – {checkOut}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    className="ab-summary-change-btn"
                    onClick={() => setEditingDates((p) => !p)}
                  >
                    {editingDates ? 'Done' : 'Change'}
                  </button>
                </div>

                <div className="ab-summary-card__row">
                  <div>
                    <strong>Guests</strong>
                    {editingGuests ? (
                      <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                        {Array.from({ length: listing.maxGuests }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? 'adult' : 'adults'}</option>
                        ))}
                      </select>
                    ) : (
                      <p>{guests} {guests === 1 ? 'adult' : 'adults'}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    className="ab-summary-change-btn"
                    onClick={() => setEditingGuests((p) => !p)}
                  >
                    {editingGuests ? 'Done' : 'Change'}
                  </button>
                </div>

                <div className="ab-summary-card__block">
                  <strong>Price details</strong>
                  <div className="ab-summary-card__price-line">
                    <span>{nights} nights × ${listing.originalPricePerNight || listing.pricePerNight}</span>
                    <span>${base.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="ab-summary-card__price-line">
                      <span>Long stay discount</span>
                      <span>-${discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="ab-summary-card__price-line">
                    <span>Cleaning fee</span>
                    <span>${listing.cleaningFee.toLocaleString()}</span>
                  </div>
                </div>

                <div className="ab-summary-card__total">
                  <span>Total (USD)</span>
                  <span>${total.toLocaleString()}.00</span>
                </div>
              </div>

              <div className="ab-rare-find">
                <span aria-hidden="true">💎</span>
                <span>Rare find! This place is usually booked</span>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
