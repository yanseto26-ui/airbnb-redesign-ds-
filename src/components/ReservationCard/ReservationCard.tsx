import React from 'react';
import { ReservationItem } from '../../data/listings';
import './ReservationCard.css';

export interface ReservationCardProps {
  reservation: ReservationItem;
  onSelect?: (listingId: string) => void;
}

export const ReservationCard: React.FC<ReservationCardProps> = ({ reservation, onSelect }) => {
  return (
    <button
      type="button"
      className="ab-res-card"
      onClick={() => onSelect?.(reservation.listingId)}
    >
      <div className="ab-res-card__heading">Your reservation</div>
      <div className="ab-res-card__content">
        <img src={reservation.image} alt={reservation.title} className="ab-res-card__thumb" />
        <div className="ab-res-card__info">
          <span className={`ab-res-card__status ab-res-card__status--${reservation.status.toLowerCase()}`}>
            {reservation.status}
          </span>
          <span className="ab-res-card__title">{reservation.title}</span>
          <span className="ab-res-card__code">Reservation code: {reservation.code}</span>
        </div>
      </div>
    </button>
  );
};
