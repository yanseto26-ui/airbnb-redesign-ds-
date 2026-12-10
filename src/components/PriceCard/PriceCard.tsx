import React from 'react';
import { Button } from '../Button/Button';
import './PriceCard.css';

export interface PriceCardProps {
  pricePerNight: number;
  originalPricePerNight?: number;
  rating: number;
  reviewsCount: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  maxGuests: number;
  nights: number;
  cleaningFee: number;
  longStayDiscount: number;
  onCheckInChange: (val: string) => void;
  onCheckOutChange: (val: string) => void;
  onGuestsChange: (val: number) => void;
  onReserve: () => void;
  onReport?: () => void;
}

export const PriceCard: React.FC<PriceCardProps> = ({
  pricePerNight,
  originalPricePerNight,
  rating,
  reviewsCount,
  checkIn,
  checkOut,
  guests,
  maxGuests,
  nights,
  cleaningFee,
  longStayDiscount,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  onReserve,
  onReport,
}) => {
  const baseSubtotal = (originalPricePerNight || pricePerNight) * nights;
  const discount = nights >= 5 ? longStayDiscount : 0;
  const totalBeforeTaxes = Math.max(0, baseSubtotal - discount + cleaningFee);

  return (
    <aside className="ab-price-card" aria-label="Booking calculator">
      <div className="ab-price-card__header">
        <div className="ab-price-card__rate">
          {originalPricePerNight && (
            <span className="ab-price-card__old-price">${originalPricePerNight}</span>
          )}
          <span className="ab-price-card__current-price">${pricePerNight}</span>
          <span className="ab-price-card__unit">night</span>
        </div>
        <div className="ab-price-card__rating">
          <span>★ {rating.toFixed(2)}</span>
          <span aria-hidden="true">·</span>
          <span className="ab-price-card__reviews">{reviewsCount} reviews</span>
        </div>
      </div>

      <div className="ab-price-card__box">
        <div className="ab-price-card__dates-row">
          <label className="ab-price-card__cell">
            <span className="ab-price-card__cell-label">CHECK-IN</span>
            <input
              type="date"
              className="ab-price-card__cell-input"
              value={checkIn}
              onChange={(e) => onCheckInChange(e.target.value)}
            />
          </label>
          <label className="ab-price-card__cell ab-price-card__cell--right">
            <span className="ab-price-card__cell-label">CHECKOUT</span>
            <input
              type="date"
              className="ab-price-card__cell-input"
              value={checkOut}
              onChange={(e) => onCheckOutChange(e.target.value)}
            />
          </label>
        </div>
        <label className="ab-price-card__cell ab-price-card__cell--guests">
          <span className="ab-price-card__cell-label">GUESTS</span>
          <select
            className="ab-price-card__cell-input"
            value={guests}
            onChange={(e) => onGuestsChange(Number(e.target.value))}
          >
            {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'guest' : 'guests'}
              </option>
            ))}
          </select>
        </label>
      </div>

      <Button variant="primary" size="lg" fullWidth onClick={onReserve}>
        Reserve
      </Button>

      <p className="ab-price-card__note">You won&apos;t be charged yet</p>

      <div className="ab-price-card__breakdown">
        <div className="ab-price-card__line">
          <span>${originalPricePerNight || pricePerNight} × {nights} nights</span>
          <span>${baseSubtotal.toLocaleString()}</span>
        </div>
        {discount > 0 && (
          <div className="ab-price-card__line ab-price-card__line--discount">
            <span>Long stay discount</span>
            <span>-${discount.toLocaleString()}</span>
          </div>
        )}
        <div className="ab-price-card__line">
          <span>Cleaning fee</span>
          <span>${cleaningFee.toLocaleString()}</span>
        </div>
        <div className="ab-price-card__line">
          <span>Service fee</span>
          <span>$0</span>
        </div>
      </div>

      <div className="ab-price-card__total">
        <span>Total before taxes</span>
        <span>${totalBeforeTaxes.toLocaleString()}</span>
      </div>

      <button type="button" className="ab-price-card__report" onClick={onReport}>
        Report this listing
      </button>
    </aside>
  );
};
