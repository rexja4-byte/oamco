import React from 'react';
import { ArrowLeft, Anchor, Construction, MonitorCheck, ArrowUpCircle } from 'lucide-react';
import { LIFTING_ROLES, COMPANY_NAME, CONTACT_DETAILS } from '../constants';
import { HexagonImage } from './HexagonImage';
import { Footer } from './Footer';

interface LiftingPageProps {
  onBack: () => void;
}

export const LiftingPage: React.FC<LiftingPageProps> = ({ onBack }) => {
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
            src="https://images.unsplash.com/photo-1535496668735-373300890634?q=80&w=2669&auto=format&fit=crop" 
            alt="Heavy Crane Operation" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-brand-500 font-bold tracking-widest uppercase mb-4 text-lg">Heavy Lifting Solutions</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
                Lifting & Rigging
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
                Certified operators and riggers ensuring precision, stability, and safety for your heavy equipment operations.
            </p>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                        Precision in Motion
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        The Lifting & Rigging division at {COMPANY_NAME} specializes in providing highly qualified personnel for critical lifting operations. We understand that heavy lifting requires absolute precision, expert planning, and strict adherence to safety protocols.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-8">
                        Our team consists of certified TUV/Aramco approved riggers and operators experienced in handling diverse machinery, from mobile and tower cranes to manlifts and forklifts. We ensure every load is secured and moved efficiently.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <Anchor className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Rigging Specialists</span>
                        </div>
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <Construction className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Crane Operations</span>
                        </div>
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <MonitorCheck className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Certified Personnel</span>
                        </div>
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <ArrowUpCircle className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Vertical Transport</span>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center">
                    <HexagonImage 
                        src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2670&auto=format&fit=crop" 
                        alt="Rigging Inspection" 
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
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-600 mb-4">Operators & Riggers</h2>
                <div className="w-24 h-1 bg-gray-300 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {LIFTING_ROLES.map((role, idx) => (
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
            <h2 className="text-3xl font-serif font-bold mb-6 text-brand-500">Need Certified Operators?</h2>
            <p className="text-lg text-gray-300 mb-8">
                Ensure your heavy lifting operations are safe and compliant. Contact us for certified riggers and crane operators.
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