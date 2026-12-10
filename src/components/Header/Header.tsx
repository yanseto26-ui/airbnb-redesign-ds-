import React from 'react';
import './Header.css';

export interface HeaderProps {
  variant?: 'default' | 'compact';
  onLogoClick?: () => void;
  onCompactSearchClick?: () => void;
  onBecomeHostClick?: () => void;
  activeSearchSummary?: string;
}

export const Header: React.FC<HeaderProps> = ({
  variant = 'default',
  onLogoClick,
  onCompactSearchClick,
  onBecomeHostClick,
  activeSearchSummary = 'Anywhere · Any week · Add guests',
}) => {
  return (
    <header className={`ab-header ${variant === 'compact' ? 'ab-header--compact' : ''}`}>
      <div className="ab-header__inner">
        <button
          type="button"
          className="ab-header__logo-btn"
          onClick={onLogoClick}
          aria-label="Airbnb Home"
        >
          <img
            src="/assets/images/airbnb-logo.png"
            alt="Airbnb"
            className="ab-header__logo"
          />
        </button>

        {variant === 'compact' && (
          <button
            type="button"
            className="ab-compact-search"
            onClick={onCompactSearchClick}
          >
            <span className="ab-compact-search__segment ab-compact-search__segment--bold">Anywhere</span>
            <span className="ab-compact-search__divider" aria-hidden="true" />
            <span className="ab-compact-search__segment ab-compact-search__segment--bold">Any week</span>
            <span className="ab-compact-search__divider" aria-hidden="true" />
            <span className="ab-compact-search__segment ab-compact-search__segment--muted">
              {activeSearchSummary === 'Anywhere · Any week · Add guests' ? 'Add guests' : activeSearchSummary}
            </span>
            <span className="ab-compact-search__cta" aria-hidden="true">
              <img src="/assets/icons/Type=Search.svg" alt="" className="ab-compact-search__icon" />
            </span>
          </button>
        )}

        <nav className="ab-header__actions" aria-label="Primary actions">
          <button type="button" className="ab-header__host-link" onClick={onBecomeHostClick}>
            Become a Host
          </button>
          <button type="button" className="ab-header__icon-btn" aria-label="Language and currency">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6.75" stroke="currentColor" strokeWidth="1.4" />
              <ellipse cx="8" cy="8" rx="3" ry="6.75" stroke="currentColor" strokeWidth="1.3" />
              <path d="M1.5 8H14.5M2.3 4.8H13.7M2.3 11.2H13.7" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
          <button type="button" className="ab-header__profile-pill" aria-label="Account menu">
            <img src="/assets/icons/Type=Menu.svg" alt="" className="ab-header__menu-icon" />
            <span className="ab-header__avatar-wrap">
              <img src="/assets/icons/Type=Profile.svg" alt="" className="ab-header__profile-icon" />
              <span className="ab-header__badge-dot" aria-hidden="true" />
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};
