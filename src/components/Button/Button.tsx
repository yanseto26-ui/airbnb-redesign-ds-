import React from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Semantic role of the button matching Airbnb UI Kit */
  variant?: ButtonVariant;
  /** Size scale */
  size?: ButtonSize;
  /** Stretch to full container width */
  fullWidth?: boolean;
  /** Optional leading icon */
  leadingIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leadingIcon,
  disabled = false,
  className = '',
  children,
  ...props
}) => {
  const classes = [
    'ab-btn',
    `ab-btn--${variant}`,
    `ab-btn--${size}`,
    fullWidth ? 'ab-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} disabled={disabled} {...props}>
      {leadingIcon && <span className="ab-btn__icon">{leadingIcon}</span>}
      <span className="ab-btn__label">{children}</span>
    </button>
  );
};
