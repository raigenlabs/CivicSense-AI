/**
 * civic Logo Component
 * Matches the orange rounded pill with white bold lowercase "civic" text
 */

import React from 'react';

interface CivicLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  onClick?: () => void;
}

export const CivicLogo: React.FC<CivicLogoProps> = ({ size = 'md', className = '', onClick }) => {
  const sizes = {
    sm: 'px-3 py-1 text-sm rounded-[14px]',
    md: 'px-4 py-1.5 text-base sm:text-lg rounded-[16px]',
    lg: 'px-5 py-2 text-xl sm:text-2xl rounded-[20px]',
    xl: 'px-6 py-2.5 text-2xl sm:text-3xl rounded-[24px]',
  };

  return (
    <div
      onClick={onClick}
      className={`bg-[#FF4D0D] text-white font-black tracking-tight leading-none inline-flex items-center justify-center select-none shadow-xs ${onClick ? 'cursor-pointer hover:opacity-95 transition-opacity' : ''} ${sizes[size]} ${className}`}
      style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
    >
      civic
    </div>
  );
};
