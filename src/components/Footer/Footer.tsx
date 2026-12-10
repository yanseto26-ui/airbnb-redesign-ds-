import React, { useState } from 'react';
import './Footer.css';

const GETAWAY_TABS = [
  'Popular',
  'Arts & culture',
  'Beach',
  'Mountains',
  'Outdoors',
  'Things to do',
  'Travel tips & inspiration',
  'Airbnb-friendly apartments',
];

const DESTINATIONS: Record<string, { city: string; type: string }[]> = {
  Popular: [
    { city: 'Seoul', type: 'Hanok stays' },
    { city: 'Gangneung-si', type: 'Beachfront homes' },
    { city: 'Busan', type: 'Oceanfront villas' },
    { city: 'Jeju-si', type: 'Resort retreats' },
    { city: 'Kyoto', type: 'Machiya rentals' },
    { city: 'Tokyo', type: 'Apartment rentals' },
    { city: 'Amsterdam', type: 'Cabin rentals' },
    { city: 'St. Petersburg', type: 'Vacation rentals' },
    { city: 'Las Vegas', type: 'House rentals' },
    { city: 'Cartagena', type: 'Villa rentals' },
    { city: 'Milan', type: 'Condo rentals' },
    { city: 'Osaka', type: 'House rentals' },
  ],
  Beach: [
    { city: 'Anmok Beach', type: 'Coastal cottages' },
    { city: 'Haeundae', type: 'Seaside condos' },
    { city: 'Aewol', type: 'Ocean villas' },
    { city: 'Destin', type: 'House rentals' },
    { city: 'Sarasota', type: 'Beachfront homes' },
    { city: 'Waikiki', type: 'Condo rentals' },
  ],
};

export const Footer: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Popular');
  const items = DESTINATIONS[activeTab] || DESTINATIONS.Popular;

  return (
    <footer className="ab-footer">
      <div className="ab-footer__inner">
        <section className="ab-footer__getaways">
          <h2 className="ab-footer__heading">Inspiration for future getaways</h2>
          <div className="ab-footer__tabs" role="tablist">
            {GETAWAY_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`ab-footer__tab ${activeTab === tab ? 'ab-footer__tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="ab-footer__dest-grid">
            {items.map((item) => (
              <a key={item.city} href="#top" className="ab-footer__dest">
                <span className="ab-footer__dest-city">{item.city}</span>
                <span className="ab-footer__dest-type">{item.type}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="ab-footer__links-grid">
          <div>
            <h3 className="ab-footer__col-title">Support</h3>
            <ul className="ab-footer__list">
              <li>Help Center</li>
              <li>Get help with a safety issue</li>
              <li>AirCover</li>
              <li>Anti-discrimination</li>
              <li>Disability support</li>
              <li>Cancellation options</li>
            </ul>
          </div>
          <div>
            <h3 className="ab-footer__col-title">Hosting</h3>
            <ul className="ab-footer__list">
              <li>Airbnb your home</li>
              <li>Airbnb your hotel</li>
              <li>Airbnb your experience</li>
              <li>AirCover for Hosts</li>
              <li>Hosting resources</li>
              <li>Community Center</li>
            </ul>
          </div>
          <div>
            <h3 className="ab-footer__col-title">Airbnb</h3>
            <ul className="ab-footer__list">
              <li>2026 Summer Release</li>
              <li>Newsroom</li>
              <li>Careers</li>
              <li>Investors</li>
              <li>Gift cards</li>
              <li>Airbnb.org emergency stays</li>
            </ul>
          </div>
        </section>

        <div className="ab-footer__bottom">
          <div>© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices</div>
          <div className="ab-footer__locale">
            <span>English (US)</span>
            <span>$ USD</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
