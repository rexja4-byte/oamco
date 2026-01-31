import React from 'react';
import { ArrowLeft, Flame, ShieldAlert, Wrench, Droplets } from 'lucide-react';
import { FIRE_FIGHTING_ROLES, COMPANY_NAME, CONTACT_DETAILS } from '../constants';
import { HexagonImage } from './HexagonImage';
import { Footer } from './Footer';

interface FireFightingPageProps {
  onBack: () => void;
}

export const FireFightingPage: React.FC<FireFightingPageProps> = ({ onBack }) => {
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
            src="https://images.unsplash.com/photo-1615461276219-c636f3c15334?q=80&w=2670&auto=format&fit=crop" 
            alt="Fire Fighting System" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-brand-500 font-bold tracking-widest uppercase mb-4 text-lg">Life Safety Systems</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
                Fire Fighting Department
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
                Certified technicians delivering reliable installation and maintenance of advanced fire protection and alarm systems.
            </p>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                        Protecting Assets & Lives
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        The Fire Fighting Department at {COMPANY_NAME} is dedicated to ensuring your facilities are equipped with robust defense mechanisms against fire hazards. We provide specialized manpower for the installation, testing, and maintenance of critical life safety infrastructure.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-8">
                        Our team includes experts in both wet and dry suppression systems as well as intelligent fire alarm networks. We strictly adhere to Civil Defense regulations and international NFPA standards to guarantee system reliability when it matters most.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <Droplets className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Suppression Systems</span>
                        </div>
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <ShieldAlert className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Alarm Detection</span>
                        </div>
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <Wrench className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Maintenance & Testing</span>
                        </div>
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <Flame className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Compliance Checks</span>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center">
                    <HexagonImage 
                        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2670&auto=format&fit=crop" 
                        alt="Fire Technician" 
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
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-600 mb-4">Fire Safety Specialists</h2>
                <div className="w-24 h-1 bg-gray-300 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {FIRE_FIGHTING_ROLES.map((role, idx) => (
                    <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col group">
                        <div className="h-64 overflow-hidden relative">
                             <div className="absolute inset-0 bg-brand-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                            <img 
                                src={role.image} 
                                alt={role.title} 
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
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
      <section className="bg-gray-900 py-16 text-white text-center relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600 opacity-5 hexagon translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="text-3xl font-serif font-bold mb-6 text-brand-500">Upgrade Your Fire Protection</h2>
            <p className="text-lg text-gray-300 mb-8">
                Don't compromise on safety. Contact us for certified fire fighting technicians and installation teams.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
                <a href={`tel:${CONTACT_DETAILS.phone.replace(/\s/g, '')}`} className="px-8 py-3 bg-brand-600 text-white font-bold rounded hover:bg-brand-500 transition shadow-lg">
                    Call Now: {CONTACT_DETAILS.phone}
                </a>
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="px-8 py-3 border-2 border-white text-white font-bold rounded hover:bg-white hover:text-gray-900 transition">
                    Email Inquiry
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