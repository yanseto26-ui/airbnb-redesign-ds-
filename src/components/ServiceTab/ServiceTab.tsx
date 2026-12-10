import React from 'react';
import { ServiceTabType } from '../../data/listings';
import './ServiceTab.css';

export interface ServiceTabProps {
  id: ServiceTabType;
  label: string;
  iconSrc: string;
  active?: boolean;
  onSelect: (id: ServiceTabType) => void;
}

export const ServiceTab: React.FC<ServiceTabProps> = ({
  id,
  label,
  iconSrc,
  active = false,
  onSelect,
}) => {
  return (
    <button
      type="button"
      className={`ab-service-tab ${active ? 'ab-service-tab--active' : ''}`}
      onClick={() => onSelect(id)}
      aria-pressed={active}
    >
      <span className="ab-service-tab__icon-box">
        <img src={iconSrc} alt="" className="ab-service-tab__icon" />
      </span>
      <span className="ab-service-tab__label">{label}</span>
    </button>
  );
};
