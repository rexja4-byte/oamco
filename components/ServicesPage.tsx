import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SERVICES, COMPANY_NAME, CONTACT_DETAILS } from '../constants';
import { Footer } from './Footer';

interface ServicesPageProps {
  onBack: () => void;
  onNavigate: (serviceId: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onBack, onNavigate }) => {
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
      <div className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-brand-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2670&auto=format&fit=crop" 
            alt="All Services" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-brand-400 font-bold tracking-widest uppercase mb-4 text-lg">Comprehensive Solutions</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
                Our Services
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
                Explore our wide range of specialized manpower supply and contracting services tailored to meet your project needs.
            </p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SERVICES.map((service) => (
                    <div key={service.id} className="bg-gray-50 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 group flex flex-col">
                        <div className="h-48 overflow-hidden relative">
                            <div className="absolute inset-0 bg-brand-900/20 group-hover:bg-brand-900/0 transition-colors z-10"></div>
                            <img 
                                src={service.image} 
                                alt={service.title} 
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-8 flex-1 flex flex-col">
                            <div className="w-12 h-12 bg-brand-600 text-white rounded flex items-center justify-center mb-6 -mt-14 relative z-20 border-4 border-white shadow-sm">
                                <service.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                                {service.description}
                            </p>
                            <button 
                                onClick={() => onNavigate(service.id)}
                                className="inline-flex items-center text-brand-600 font-bold text-sm hover:text-brand-700 hover:underline mt-auto"
                            >
                                View Department <ArrowRight size={16} className="ml-2" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-brand-900 py-16 text-white text-center relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600 opacity-5 hexagon translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="text-3xl font-serif font-bold mb-6 text-brand-400">Ready to Start?</h2>
            <p className="text-lg text-gray-300 mb-8">
                Contact us today to discuss your project requirements and let us provide the right professionals for the job.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
                <a href={`tel:${CONTACT_DETAILS.phone.replace(/\s/g, '')}`} className="px-8 py-3 bg-brand-600 text-white font-bold rounded hover:bg-brand-500 transition shadow-lg">
                    Call Now: {CONTACT_DETAILS.phone}
                </a>
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="px-8 py-3 border-2 border-white text-white font-bold rounded hover:bg-white hover:text-brand-900 transition">
                    Email Inquiry
                </a>
            </div>
        </div>
      </section>

      {/* Footer */}
      <Footer 
        onNavigateToHome={onBack}
        onNavigateToServices={() => window.scrollTo(0,0)}
        onNavigateToContact={onBack}
        onNavigateToTeam={onBack}
      />
    </div>
  );
};