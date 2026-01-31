import React from 'react';
import { ArrowLeft, Target, Eye, Heart, Shield, Users, Award, CheckCircle2, Briefcase } from 'lucide-react';
import { COMPANY_NAME, COMPANY_FULL_NAME, CONTACT_DETAILS } from '../constants';
import { Footer } from './Footer';
import { HexagonImage } from './HexagonImage';

interface AboutPageProps {
  onBack: () => void;
  onNavigateToContact: () => void;
  onNavigateToServices: () => void;
  onNavigateToTeam: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ 
  onBack, 
  onNavigateToContact,
  onNavigateToServices,
  onNavigateToTeam
}) => {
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
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Corporate Office" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-brand-400 font-bold tracking-widest uppercase mb-4 text-lg">Who We Are</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
                About {COMPANY_NAME}
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto font-light leading-relaxed">
                Building trust through quality service and unwavering commitment to excellence in the Kingdom of Saudi Arabia.
            </p>
        </div>
      </div>

      {/* Overview Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <div className="w-20 h-1 bg-brand-600 mb-8"></div>
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                        A Legacy of Excellence
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                        <strong>{COMPANY_FULL_NAME}</strong> (Trade Name: {COMPANY_NAME}) is a premier establishment based in Gazzah, Makkah. Since our inception, we have dedicated ourselves to becoming a leader in the General Contracting and Manpower Supply sectors.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                        We pride ourselves on being a fully licensed agency that connects top-tier talent with industry-leading projects. Our extensive experience allows us to understand the unique challenges of the construction, hospitality, and industrial sectors in Saudi Arabia, providing tailored solutions that drive success.
                    </p>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        Whether executing complex civil engineering tasks or managing large-scale workforce deployments, OAMCO stands for reliability, precision, and quality.
                    </p>
                </div>
                <div className="relative">
                    <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-100 rounded-tl-3xl -z-10"></div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-brand-100 rounded-br-3xl -z-10"></div>
                    <HexagonImage 
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop" 
                        alt="Corporate Meeting" 
                        className="w-full shadow-2xl rounded-lg"
                    />
                </div>
            </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
                {/* Mission */}
                <div className="bg-white p-8 rounded-xl shadow-lg hover:-translate-y-2 transition duration-300 border-t-4 border-brand-600">
                    <div className="w-14 h-14 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center mb-6">
                        <Target size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                    <p className="text-gray-600 leading-relaxed">
                        To deliver services that exceed our clients' expectations and enhance their aspirations. We constantly strive for excellence and quality in every aspect of our business, ensuring projects are delivered on time and within budget.
                    </p>
                </div>

                {/* Vision */}
                <div className="bg-white p-8 rounded-xl shadow-lg hover:-translate-y-2 transition duration-300 border-t-4 border-brand-600">
                    <div className="w-14 h-14 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center mb-6">
                        <Eye size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                    <p className="text-gray-600 leading-relaxed">
                        To be the preferred partner for manpower supply and general contracting in Saudi Arabia. We aim to set the benchmark for industry standards through innovation, safety, and unwavering integrity.
                    </p>
                </div>

                {/* Values */}
                <div className="bg-white p-8 rounded-xl shadow-lg hover:-translate-y-2 transition duration-300 border-t-4 border-brand-600">
                    <div className="w-14 h-14 bg-brand-100 text-brand-600 rounded-lg flex items-center justify-center mb-6">
                        <Heart size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Core Values</h3>
                    <ul className="space-y-3 text-gray-600">
                        <li className="flex items-center"><CheckCircle2 size={18} className="text-brand-500 mr-2" /> <strong>Integrity:</strong> Honest and transparent dealings.</li>
                        <li className="flex items-center"><CheckCircle2 size={18} className="text-brand-500 mr-2" /> <strong>Quality:</strong> Perfection in every detail.</li>
                        <li className="flex items-center"><CheckCircle2 size={18} className="text-brand-500 mr-2" /> <strong>Safety:</strong> Protecting people and assets.</li>
                        <li className="flex items-center"><CheckCircle2 size={18} className="text-brand-500 mr-2" /> <strong>Commitment:</strong> Dedication to client success.</li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-brand-900 text-white relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600 opacity-10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-600 opacity-10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Why Choose OAMCO?</h2>
                  <p className="text-brand-100 max-w-2xl mx-auto text-lg">
                      We are more than just a service provider; we are your strategic partner in growth.
                  </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="text-center p-6 bg-brand-800/50 rounded-lg backdrop-blur-sm border border-brand-700">
                      <div className="mx-auto w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                          <Shield size={32} className="text-white" />
                      </div>
                      <h4 className="text-xl font-bold mb-2">Fully Licensed</h4>
                      <p className="text-brand-200 text-sm">Operate with total confidence. We are fully compliant with all Saudi Labor Laws and regulations.</p>
                  </div>

                  <div className="text-center p-6 bg-brand-800/50 rounded-lg backdrop-blur-sm border border-brand-700">
                      <div className="mx-auto w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                          <Users size={32} className="text-white" />
                      </div>
                      <h4 className="text-xl font-bold mb-2">Expert Team</h4>
                      <p className="text-brand-200 text-sm">Our workforce is vetted, skilled, and constantly trained to meet evolving industry demands.</p>
                  </div>

                  <div className="text-center p-6 bg-brand-800/50 rounded-lg backdrop-blur-sm border border-brand-700">
                      <div className="mx-auto w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                          <Award size={32} className="text-white" />
                      </div>
                      <h4 className="text-xl font-bold mb-2">Proven Track Record</h4>
                      <p className="text-brand-200 text-sm">Years of successful project completions and satisfied clients across the Kingdom.</p>
                  </div>

                  <div className="text-center p-6 bg-brand-800/50 rounded-lg backdrop-blur-sm border border-brand-700">
                      <div className="mx-auto w-16 h-16 bg-brand-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                          <Briefcase size={32} className="text-white" />
                      </div>
                      <h4 className="text-xl font-bold mb-2">Turnkey Solutions</h4>
                      <p className="text-brand-200 text-sm">From recruitment to payroll and logistics, we handle the details so you can focus on the big picture.</p>
                  </div>
              </div>
          </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Let's Build Something Great Together</h2>
              <p className="text-gray-600 text-lg mb-8">
                  Whether you need a dedicated team for a mega-project or specialized talent for niche tasks, OAMCO is ready to mobilize.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button 
                      onClick={onNavigateToContact}
                      className="px-8 py-4 bg-brand-600 text-white font-bold rounded hover:bg-brand-700 transition shadow-lg transform hover:-translate-y-1"
                  >
                      Contact Us Today
                  </button>
                  <button 
                      onClick={onNavigateToServices}
                      className="px-8 py-4 bg-white text-brand-600 border-2 border-brand-600 font-bold rounded hover:bg-brand-50 transition transform hover:-translate-y-1"
                  >
                      Explore Our Services
                  </button>
              </div>
          </div>
      </section>

      {/* Footer */}
      <Footer 
        onNavigateToHome={onBack}
        onNavigateToServices={onNavigateToServices}
        onNavigateToContact={onNavigateToContact}
        onNavigateToTeam={onNavigateToTeam}
      />
    </div>
  );
};
