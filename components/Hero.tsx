import React from 'react';
import { COMPANY_FULL_NAME } from '../constants';

interface HeroProps {
  onViewServices?: () => void;
  onViewContact?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewServices, onViewContact }) => {
  return (
    <div id="home" className="relative h-screen min-h-[600px] flex items-center justify-center bg-brand-950 overflow-hidden group">
      {/* Animation Styles */}
      <style>{`
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slowZoom {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        .animate-fade-in-up {
            opacity: 0; /* Start hidden to prevent flash */
            animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-slow-zoom {
            animation: slowZoom 25s ease-in-out infinite;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-700 { animation-delay: 0.7s; }
      `}</style>

      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop" 
          alt="Construction Site" 
          className="w-full h-full object-cover opacity-40 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="md:w-3/4">
            <h2 className="text-brand-400 font-bold tracking-widest uppercase mb-4 text-lg md:text-xl animate-fade-in-up delay-100">
                Trade Name: OAMCO
            </h2>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6 animate-fade-in-up delay-300">
                {COMPANY_FULL_NAME}
            </h1>
            <p className="text-xl text-gray-100 mb-8 max-w-2xl font-light border-l-4 border-brand-500 pl-6 animate-fade-in-up delay-500">
                A Fully Licensed Manpower Supply Agency & General Contracting Firm. Building the future with precision and excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-700">
                <button 
                  onClick={onViewContact}
                  className="px-8 py-4 bg-brand-600 text-white font-bold rounded hover:bg-brand-500 transition duration-300 text-center shadow-lg shadow-brand-900/50 transform hover:-translate-y-1"
                >
                    Get a Quote
                </button>
                <button 
                  onClick={onViewServices}
                  className="px-8 py-4 border border-white text-white font-bold rounded hover:bg-white hover:text-brand-900 transition duration-300 text-center transform hover:-translate-y-1"
                >
                    Our Services
                </button>
            </div>
        </div>
      </div>

      {/* Decorative Strip */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-brand-500"></div>
    </div>
  );
};