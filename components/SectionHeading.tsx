import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: boolean;
  centered?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, centered = false }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-600 mb-4 uppercase tracking-wide">
        {title}
      </h2>
      {subtitle && (
        <div className={`w-24 h-1 bg-gray-300 ${centered ? 'mx-auto' : ''}`}></div>
      )}
    </div>
  );
};