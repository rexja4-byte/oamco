import React from 'react';

interface HexagonImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const HexagonImage: React.FC<HexagonImageProps> = ({ src, alt, className = "" }) => {
  return (
    <div className={`relative w-full aspect-square flex items-center justify-center drop-shadow-xl filter ${className}`}>
        <div className="absolute inset-0 bg-brand-600 hexagon transform translate-x-2 translate-y-2 opacity-30"></div>
        <div className="w-full h-full hexagon overflow-hidden bg-white border-4 border-white relative z-10">
            <img 
                src={src} 
                alt={alt} 
                className="w-full h-full object-cover"
            />
        </div>
    </div>
  );
};