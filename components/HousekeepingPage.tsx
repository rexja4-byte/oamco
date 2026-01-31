import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { HOUSEKEEPING_ROLES, COMPANY_NAME, CONTACT_DETAILS } from '../constants';
import { HexagonImage } from './HexagonImage';
import { Footer } from './Footer';

interface HousekeepingPageProps {
  onBack: () => void;
}

export const HousekeepingPage: React.FC<HousekeepingPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header with Back Button */}
      <div className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <button 
                onClick={onBack}
                className="flex items-center text-brand-600 font-semibold hover:text-brand-700 transition-colors"
             >
                <ArrowLeft className="mr-2" size={20} />
                Back to Main Site
             </button>
          </div>
          <div className="text-xl font-serif font-bold text-gray-900">
            {COMPANY_NAME}<span className="text-brand-600">.</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2670&auto=format&fit=crop" 
            alt="Luxury Hotel Lobby" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-brand-500 font-bold tracking-widest uppercase mb-4 text-lg">Our Expertise</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
                Housekeeping & Hospitality
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
                Providing top-tier staffing solutions for hotels, resorts, and private establishments. Excellence in every detail.
            </p>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                        Elevating Guest Experiences
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        At {COMPANY_NAME}, we understand that housekeeping is the backbone of the hospitality industry. A clean, well-maintained environment is crucial for guest satisfaction and brand reputation.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-8">
                        We supply fully trained, reliable, and professional staff ready to integrate seamlessly into your operations. From room attendants to front-of-house support, our team ensures your establishment shines.
                    </p>
                    <ul className="space-y-3">
                        {['Fully Vetted Personnel', 'Health & Safety Trained', 'Available for Short & Long Term', '24/7 Support'].map((item, i) => (
                            <li key={i} className="flex items-center text-gray-700">
                                <CheckCircle2 className="text-brand-600 mr-3" size={20} />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="flex justify-center">
                    <HexagonImage 
                        src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2670&auto=format&fit=crop" 
                        alt="Hotel Room" 
                        className="w-full max-w-md"
                    />
                </div>
            </div>
        </div>
      </section>

      {/* Roles Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-600 mb-4">Staffing Roles</h2>
                <div className="w-24 h-1 bg-gray-300 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {HOUSEKEEPING_ROLES.map((role, idx) => (
                    <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                        <div className="h-64 overflow-hidden">
                            <img 
                                src={role.image} 
                                alt={role.title} 
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-8 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold text-gray-900 mb-3 border-l-4 border-brand-600 pl-3">
                                {role.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed flex-1">
                                {role.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-brand-600 py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold mb-6">Need Staff for Your Hotel or Facility?</h2>
            <p className="text-lg text-brand-100 mb-8">
                Contact us today to discuss your manpower requirements. We are ready to deploy skilled professionals to support your business.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
                <a href={`tel:${CONTACT_DETAILS.phone.replace(/\s/g, '')}`} className="px-8 py-3 bg-white text-brand-700 font-bold rounded hover:bg-gray-100 transition shadow-lg">
                    Call Now: {CONTACT_DETAILS.phone}
                </a>
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="px-8 py-3 border-2 border-white text-white font-bold rounded hover:bg-brand-700 transition">
                    Email Us
                </a>
            </div>
        </div>
      </section>

      {/* Footer */}
      <Footer 
        onNavigateToHome={onBack}
        onNavigateToServices={onBack}
        onNavigateToContact={onBack}
        onNavigateToTeam={onBack}
      />
    </div>
  );
};