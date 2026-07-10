import React from 'react';
import mainLogoImg from '../assets/logo.png';

interface LogoProps {
  className?: string;
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 48 }) => {
  return (
    <img
      src={mainLogoImg}
      alt="Shree Prasad Logo"
      width={size}
      height={size}
      className={`rounded-lg object-contain shadow-md ${className}`}
      style={{
        width: size,
        height: size,
        minWidth: size,
        minHeight: size,
      }}
    />
  );
};

export const LogoFull: React.FC<{ size?: number; lightBg?: boolean }> = ({ size = 40, lightBg = false }) => {
  return (
    <div className="flex items-center gap-3">
      <Logo size={size} />
      <div className="flex flex-col items-start leading-none">
        <span 
          className={`font-heading font-extrabold tracking-tight ${
            lightBg ? 'text-brand-green' : 'text-white'
          }`}
          style={{ fontSize: size * 0.45 }}
        >
          SHREE PRASAD
        </span>
        <span 
          className={`font-body font-semibold tracking-[0.2em] ${
            lightBg ? 'text-brand-gold-dark' : 'text-brand-gold'
          }`}
          style={{ fontSize: size * 0.22 }}
        >
          BAR & RESTAURANT
        </span>
      </div>
    </div>
  );
};
