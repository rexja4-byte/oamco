import React from 'react';
import { ArrowLeft, Users, User, Award, TrendingUp } from 'lucide-react';
import { TEAM, COMPANY_NAME } from '../constants';
import { Footer } from './Footer';

interface TeamPageProps {
  onBack: () => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({ onBack }) => {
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
      <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-brand-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop" 
            alt="Our Team" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-brand-400 font-bold tracking-widest uppercase mb-4 text-lg">Leadership & Excellence</h2>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                Meet Our Team
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
                The dedicated professionals driving innovation and quality at {COMPANY_NAME}.
            </p>
        </div>
      </div>

      {/* Leadership Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-600 mb-4">Executive Leadership</h2>
                <div className="w-24 h-1 bg-gray-300 mx-auto mb-8"></div>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Our leadership team combines decades of industry experience with a vision for sustainable growth and operational excellence.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                {TEAM.map((member, idx) => (
                    <div key={idx} className="bg-gray-50 rounded-xl p-8 text-center border border-gray-100 hover:border-brand-200 hover:shadow-lg transition duration-300">
                        <div className="w-24 h-24 bg-white rounded-full mx-auto mb-6 flex items-center justify-center shadow-md border-2 border-brand-100 text-brand-600">
                             <User size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                        <p className="text-brand-600 font-medium uppercase text-sm tracking-wider mb-4">{member.role}</p>
                        <div className="w-12 h-1 bg-brand-600/20 mx-auto"></div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Values/Culture */}
      <section className="py-20 bg-brand-900 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute right-0 top-0 w-96 h-96 bg-brand-500 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute left-0 bottom-0 w-96 h-96 bg-brand-500 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid md:grid-cols-3 gap-12">
                  <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-600/20 text-brand-400 mb-6 border border-brand-700">
                          <Users size={32} />
                      </div>
                      <h3 className="text-xl font-bold mb-4">Collaborative Culture</h3>
                      <p className="text-brand-100">We believe in the power of teamwork. Every project is a collective effort where every voice is heard and valued.</p>
                  </div>
                  <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-600/20 text-brand-400 mb-6 border border-brand-700">
                          <Award size={32} />
                      </div>
                      <h3 className="text-xl font-bold mb-4">Excellence Driven</h3>
                      <p className="text-brand-100">Our team is committed to the highest standards of quality, ensuring that we deliver superior results consistently.</p>
                  </div>
                  <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-600/20 text-brand-400 mb-6 border border-brand-700">
                          <TrendingUp size={32} />
                      </div>
                      <h3 className="text-xl font-bold mb-4">Continuous Growth</h3>
                      <p className="text-brand-100">We invest in our people through training and development, fostering a culture of continuous learning and improvement.</p>
                  </div>
              </div>
          </div>
      </section>

      {/* Footer */}
      <Footer 
        onNavigateToHome={onBack}
        onNavigateToServices={onBack}
        onNavigateToContact={onBack}
        onNavigateToTeam={() => window.scrollTo(0,0)}
      />
    </div>
  );
};