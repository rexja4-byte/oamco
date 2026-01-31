import React from 'react';
import { ArrowLeft, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { CONTACT_DETAILS, COMPANY_NAME } from '../constants';
import { Footer } from './Footer';

interface ContactPageProps {
  onBack: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onBack }) => {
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
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=2674&auto=format&fit=crop" 
            alt="Contact Us" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-brand-400 font-bold tracking-widest uppercase mb-4 text-lg">Get in Touch</h2>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
                Contact Us
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
                We are ready to assist you with your project needs. Reach out to us today.
            </p>
        </div>
      </div>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
                
                {/* Contact Information */}
                <div>
                    <h2 className="text-3xl font-serif font-bold text-brand-600 mb-8">Contact Information</h2>
                    <p className="text-gray-600 mb-10 text-lg leading-relaxed">
                        Whether you have a question about our services, need a quote for a project, or want to discuss a partnership, our team is here to help.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-start p-6 bg-brand-50 rounded-lg border border-brand-100">
                            <div className="bg-brand-600 p-3 rounded-lg mr-6 shrink-0">
                                <Phone size={28} className="text-white" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">Phone</h4>
                                <p className="text-gray-600 mb-1">Main Line:</p>
                                <a href={`tel:${CONTACT_DETAILS.phone.replace(/\s/g, '')}`} className="text-brand-600 font-bold text-lg hover:underline">
                                    {CONTACT_DETAILS.phone}
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start p-6 bg-brand-50 rounded-lg border border-brand-100">
                            <div className="bg-brand-600 p-3 rounded-lg mr-6 shrink-0">
                                <Mail size={28} className="text-white" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">Email</h4>
                                <p className="text-gray-600 mb-1">General Inquiries:</p>
                                <a href={`mailto:${CONTACT_DETAILS.email}`} className="text-brand-600 font-bold text-lg hover:underline break-all">
                                    {CONTACT_DETAILS.email}
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start p-6 bg-brand-50 rounded-lg border border-brand-100">
                            <div className="bg-brand-600 p-3 rounded-lg mr-6 shrink-0">
                                <MapPin size={28} className="text-white" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">Location</h4>
                                <p className="text-gray-600 text-lg">
                                    {CONTACT_DETAILS.address}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 lg:p-10">
                    <h3 className="text-2xl font-bold mb-6 text-gray-900">Send us a Message</h3>
                    <form className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition" placeholder="John" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition" placeholder="Doe" />
                            </div>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition" placeholder="john@example.com" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                            <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition" placeholder="+966 ..." />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                            <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition bg-white">
                                <option>General Inquiry</option>
                                <option>Request for Quote</option>
                                <option>Manpower Supply</option>
                                <option>Contracting Services</option>
                                <option>Careers</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                            <textarea rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition" placeholder="How can we help you?"></textarea>
                        </div>

                        <button type="button" className="w-full bg-brand-600 text-white font-bold py-4 rounded-lg hover:bg-brand-700 transition duration-300 shadow-md transform hover:-translate-y-1">
                            Send Message
                        </button>
                    </form>
                </div>

            </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 w-full bg-gray-200 relative">
          <div className="absolute inset-0 flex items-center justify-center text-gray-500">
             <div className="text-center">
                 <MapPin size={48} className="mx-auto mb-2 text-gray-400" />
                 <p className="text-lg font-medium">Map Location: Gazzah, Makkah</p>
                 <p className="text-sm">(Integration with Google Maps API would go here)</p>
             </div>
          </div>
      </section>

      {/* Footer */}
      <Footer 
        onNavigateToHome={onBack}
        onNavigateToServices={onBack}
        onNavigateToContact={() => window.scrollTo(0,0)}
        onNavigateToTeam={onBack}
      />
    </div>
  );
};