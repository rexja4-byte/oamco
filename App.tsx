import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HexagonImage } from './components/HexagonImage';
import { SectionHeading } from './components/SectionHeading';
import { HousekeepingPage } from './components/HousekeepingPage';
import { CivilPage } from './components/CivilPage';
import { ElectricalPage } from './components/ElectricalPage';
import { SafetyPage } from './components/SafetyPage';
import { LiftingPage } from './components/LiftingPage';
import { ScaffoldingPage } from './components/ScaffoldingPage';
import { StorePage } from './components/StorePage';
import { FireFightingPage } from './components/FireFightingPage';
import { ServicesPage } from './components/ServicesPage';
import { TeamPage } from './components/TeamPage';
import { ContactPage } from './components/ContactPage';
import { AboutPage } from './components/AboutPage';
import { ProposalPage } from './components/ProposalPage';
import { Footer } from './components/Footer';
import { SERVICES, COMPANY_NAME, COMPANY_FULL_NAME } from './constants';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'about' | 'housekeeping' | 'civil' | 'electrical' | 'safety' | 'lifting' | 'scaffolding' | 'store' | 'firefighting' | 'services' | 'team' | 'contact' | 'proposal'>('home');

  const handleBackToHome = () => {
    setView('home');
    window.scrollTo(0, 0);
  };

  const handleNavigateToService = (serviceId: string) => {
    window.scrollTo(0, 0);
    switch (serviceId) {
      case 'housekeeping':
        setView('housekeeping');
        break;
      case 'civil':
        setView('civil');
        break;
      case 'electrical':
        setView('electrical');
        break;
      case 'safety':
        setView('safety');
        break;
      case 'lifting':
        setView('lifting');
        break;
      case 'scaffolding':
        setView('scaffolding');
        break;
      case 'store':
        setView('store');
        break;
      case 'firefighting':
        setView('firefighting');
        break;
      case 'services':
        setView('services');
        break;
      default:
        console.warn(`Unknown service ID: ${serviceId}`);
        break;
    }
  };

  // Main Page Navigation Handlers
  const handleNavigateToServicesPage = () => { setView('services'); window.scrollTo(0, 0); };
  const handleNavigateToTeamPage = () => { setView('team'); window.scrollTo(0, 0); };
  const handleNavigateToContactPage = () => { setView('contact'); window.scrollTo(0, 0); };
  const handleNavigateToAboutPage = () => { setView('about'); window.scrollTo(0, 0); };
  const handleNavigateToProposalPage = () => { setView('proposal'); window.scrollTo(0, 0); };

  // Sub-pages rendering
  if (view === 'proposal') return <ProposalPage onBack={handleBackToHome} onNavigateToContact={handleNavigateToContactPage} onNavigateToServices={handleNavigateToServicesPage} onNavigateToTeam={handleNavigateToTeamPage} />;
  if (view === 'about') return <AboutPage onBack={handleBackToHome} onNavigateToContact={handleNavigateToContactPage} onNavigateToServices={handleNavigateToServicesPage} onNavigateToTeam={handleNavigateToTeamPage} />;
  if (view === 'services') return <ServicesPage onBack={handleBackToHome} onNavigate={handleNavigateToService} />;
  if (view === 'team') return <TeamPage onBack={handleBackToHome} />;
  if (view === 'contact') return <ContactPage onBack={handleBackToHome} />;
  // Services
  if (view === 'housekeeping') return <HousekeepingPage onBack={handleBackToHome} />;
  if (view === 'civil') return <CivilPage onBack={handleBackToHome} />;
  if (view === 'electrical') return <ElectricalPage onBack={handleBackToHome} />;
  if (view === 'safety') return <SafetyPage onBack={handleBackToHome} />;
  if (view === 'lifting') return <LiftingPage onBack={handleBackToHome} />;
  if (view === 'scaffolding') return <ScaffoldingPage onBack={handleBackToHome} />;
  if (view === 'store') return <StorePage onBack={handleBackToHome} />;
  if (view === 'firefighting') return <FireFightingPage onBack={handleBackToHome} />;

  return (
    <div className="min-h-screen font-sans">
      <Navbar 
        onNavigateToServices={handleNavigateToServicesPage} 
        onNavigateToHome={handleBackToHome}
        onNavigateToTeam={handleNavigateToTeamPage}
        onNavigateToContact={handleNavigateToContactPage}
        onNavigateToAbout={handleNavigateToAboutPage}
      />
      
      <Hero onViewServices={handleNavigateToServicesPage} onViewContact={handleNavigateToContactPage} />

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <SectionHeading title="Introduction" subtitle />
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">
                        Trusted Manpower & Contracting in Saudi Arabia
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        <strong>{COMPANY_FULL_NAME}</strong> (Trade Name: {COMPANY_NAME}) is a premier establishment based in Gazzah, Makkah. We are a fully licensed manpower supply agency and a leader in general contracting.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-8">
                         Combining extensive experience with a dedication to high-quality service, we strive for excellence in every project. Whether providing skilled workforce solutions or executing complex civil and electro-mechanical projects, we prioritize customer satisfaction and safety above all else.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <button 
                            onClick={handleNavigateToAboutPage}
                            className="px-6 py-3 bg-brand-600 text-white font-bold rounded hover:bg-brand-700 transition"
                        >
                            Read More About Us
                        </button>
                    </div>

                    <div className="bg-brand-50 p-6 border-l-4 border-brand-600 rounded-r-lg">
                        <h4 className="font-bold text-gray-900 mb-2">Our Mission</h4>
                        <p className="text-gray-600 text-sm italic">
                            "To deliver services that exceed our clients' expectations and enhance their aspirations. We constantly strive for excellence and quality in every aspect of our business."
                        </p>
                    </div>
                </div>
                <div className="flex justify-center">
                    <HexagonImage 
                        src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop" 
                        alt="Meeting" 
                        className="w-full max-w-md"
                    />
                </div>
            </div>
        </div>
      </section>

      {/* Vision/Values Strip */}
      <section className="py-16 bg-brand-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="p-6 bg-brand-700/50 rounded-lg">
                    <div className="mb-4 flex justify-center"><CheckCircle2 size={48} /></div>
                    <h3 className="text-xl font-bold mb-2">Quality</h3>
                    <p className="text-brand-100">Adhering to the highest standards in every detail of our work.</p>
                </div>
                <div className="p-6 bg-brand-700/50 rounded-lg">
                    <div className="mb-4 flex justify-center"><CheckCircle2 size={48} /></div>
                    <h3 className="text-xl font-bold mb-2">Safety</h3>
                    <p className="text-brand-100">Commitment to safety protocols for our team and environment.</p>
                </div>
                <div className="p-6 bg-brand-700/50 rounded-lg">
                    <div className="mb-4 flex justify-center"><CheckCircle2 size={48} /></div>
                    <h3 className="text-xl font-bold mb-2">Innovation</h3>
                    <p className="text-brand-100">Utilizing modern technologies for efficient project execution.</p>
                </div>
            </div>
        </div>
      </section>

      {/* Services Section Preview */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading title="Our Services" subtitle centered />
            <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
                We specialize in supplying highly skilled manpower across various departments.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SERVICES.slice(0, 3).map((service) => (
                    <div key={service.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 group">
                        <div className="h-48 overflow-hidden relative">
                            <div className="absolute inset-0 bg-brand-900/20 group-hover:bg-brand-900/0 transition-colors z-10"></div>
                            <img 
                                src={service.image} 
                                alt={service.title} 
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-8">
                            <div className="w-12 h-12 bg-brand-600 text-white rounded flex items-center justify-center mb-6 -mt-14 relative z-20 border-4 border-white shadow-sm">
                                <service.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                {service.description}
                            </p>
                            
                            <button 
                                onClick={() => handleNavigateToService(service.id)}
                                className="inline-flex items-center text-brand-600 font-semibold text-sm hover:underline"
                            >
                                View {service.title} <ArrowRight size={14} className="ml-1" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-12 text-center">
                <button 
                  onClick={handleNavigateToServicesPage}
                  className="px-8 py-3 border-2 border-brand-600 text-brand-600 font-bold rounded hover:bg-brand-600 hover:text-white transition duration-300"
                >
                  View All Services
                </button>
            </div>
        </div>
      </section>

      {/* Team Preview */}
      <section id="team" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1">
                    <SectionHeading title="Our Team" subtitle />
                    <p className="text-gray-600 mb-8">
                        Our success is driven by our distinguished team of experts and specialists. 
                        We work as one team to be trusted and successful partners in every project we undertake.
                    </p>
                    <button 
                        onClick={handleNavigateToTeamPage}
                        className="text-brand-600 font-bold hover:underline flex items-center"
                    >
                        Meet the Leadership Team <ArrowRight size={16} className="ml-2" />
                    </button>
                </div>
                <div className="order-1 md:order-2 flex justify-center">
                    <HexagonImage 
                        src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" 
                        alt="Team Work" 
                        className="w-full max-w-md"
                    />
                </div>
            </div>
        </div>
      </section>

      {/* Contact Section Preview */}
      <section id="contact" className="py-20 bg-brand-950 text-white relative overflow-hidden">
        {/* Decorative Hexagons in Background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600 opacity-10 hexagon translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-600 opacity-5 hexagon -translate-x-1/2 translate-y-1/4"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">Ready to Start?</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-10">
                We'd love to hear from you if you're looking for Engineering services or have any inquiries about our general contracting capabilities.
            </p>
            <button 
                onClick={handleNavigateToContactPage}
                className="px-8 py-4 bg-brand-600 text-white font-bold rounded hover:bg-brand-500 transition duration-300 shadow-lg shadow-brand-900/50"
            >
                Contact Us Now
            </button>
        </div>
      </section>

      {/* Footer */}
      <Footer 
        onNavigateToHome={() => {
            setView('home');
            window.scrollTo(0, 0);
        }}
        onNavigateToServices={handleNavigateToServicesPage}
        onNavigateToTeam={handleNavigateToTeamPage}
        onNavigateToContact={handleNavigateToContactPage}
        onNavigateToAbout={handleNavigateToAboutPage}
        onNavigateToProposal={handleNavigateToProposalPage}
      />
    </div>
  );
};

export default App;