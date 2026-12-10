import React from 'react';
import './SearchBar.css';

export interface SearchBarProps {
  where: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  onWhereChange: (val: string) => void;
  onCheckInChange: (val: string) => void;
  onCheckOutChange: (val: string) => void;
  onGuestsChange: (val: number) => void;
  onSearch: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  where,
  checkIn,
  checkOut,
  guests,
  onWhereChange,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  onSearch,
}) => {
  return (
    <form
      className="ab-searchbar"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
      role="search"
      aria-label="Search stays"
    >
      <div className="ab-searchbar__field ab-searchbar__field--where">
        <label className="ab-searchbar__label" htmlFor="search-where">Where</label>
        <input
          id="search-where"
          type="text"
          className="ab-searchbar__input"
          placeholder="Search destinations"
          value={where}
          onChange={(e) => onWhereChange(e.target.value)}
        />
      </div>

      <div className="ab-searchbar__divider" aria-hidden="true" />

      <div className="ab-searchbar__field">
        <label className="ab-searchbar__label" htmlFor="search-checkin">Check-in</label>
        <input
          id="search-checkin"
          type="date"
          className="ab-searchbar__input"
          value={checkIn}
          onChange={(e) => onCheckInChange(e.target.value)}
        />
      </div>

      <div className="ab-searchbar__divider" aria-hidden="true" />

      <div className="ab-searchbar__field">
        <label className="ab-searchbar__label" htmlFor="search-checkout">Check-out</label>
        <input
          id="search-checkout"
          type="date"
          className="ab-searchbar__input"
          value={checkOut}
          onChange={(e) => onCheckOutChange(e.target.value)}
        />
      </div>

      <div className="ab-searchbar__divider" aria-hidden="true" />

      <div className="ab-searchbar__field ab-searchbar__field--who">
        <label className="ab-searchbar__label" htmlFor="search-guests">Who</label>
        <select
          id="search-guests"
          className="ab-searchbar__input"
          value={guests}
          onChange={(e) => onGuestsChange(Number(e.target.value))}
        >
          <option value={0}>Add guests</option>
          <option value={1}>1 guest</option>
          <option value={2}>2 guests</option>
          <option value={3}>3 guests</option>
          <option value={4}>4 guests</option>
          <option value={6}>6 guests</option>
        </select>
      </div>

      <button type="submit" className="ab-searchbar__submit" aria-label="Search">
        <img src="/assets/icons/Type=Search.svg" alt="" className="ab-searchbar__submit-icon" />
      </button>
    </form>
  );
};
