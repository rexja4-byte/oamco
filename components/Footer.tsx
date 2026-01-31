import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import { COMPANY_NAME, COMPANY_FULL_NAME, CONTACT_DETAILS } from '../constants';

interface FooterProps {
  onNavigateToHome?: () => void;
  onNavigateToContact?: () => void;
  onNavigateToServices?: () => void;
  onNavigateToTeam?: () => void;
  onNavigateToAbout?: () => void;
  onNavigateToProposal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
    onNavigateToHome,
    onNavigateToContact,
    onNavigateToServices,
    onNavigateToTeam,
    onNavigateToAbout,
    onNavigateToProposal
}) => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent, action?: () => void) => {
    e.preventDefault();
    if (action) {
        action();
        window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="bg-brand-950 text-brand-100 border-t border-brand-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand Info */}
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-6 tracking-tight">
              {COMPANY_NAME}<span className="text-brand-500">.</span>
            </h3>
            <p className="text-brand-200 text-sm leading-relaxed mb-6">
              {COMPANY_FULL_NAME}. A premier manpower supply and general contracting firm committed to excellence, safety, and innovation in the Kingdom of Saudi Arabia.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-900 flex items-center justify-center text-white hover:bg-brand-600 transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-900 flex items-center justify-center text-white hover:bg-brand-600 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-900 flex items-center justify-center text-white hover:bg-brand-600 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-900 flex items-center justify-center text-white hover:bg-brand-600 transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" onClick={(e) => handleLinkClick(e, onNavigateToHome)} className="text-brand-200 hover:text-white hover:translate-x-1 transition-all inline-flex items-center">
                  <ArrowRight size={14} className="mr-2 text-brand-500" /> Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, onNavigateToAbout)} className="text-brand-200 hover:text-white hover:translate-x-1 transition-all inline-flex items-center">
                  <ArrowRight size={14} className="mr-2 text-brand-500" /> About Us
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, onNavigateToServices)} className="text-brand-200 hover:text-white hover:translate-x-1 transition-all inline-flex items-center">
                  <ArrowRight size={14} className="mr-2 text-brand-500" /> Our Services
                </a>
              </li>
              <li>
                <a href="#team" onClick={(e) => handleLinkClick(e, onNavigateToTeam)} className="text-brand-200 hover:text-white hover:translate-x-1 transition-all inline-flex items-center">
                  <ArrowRight size={14} className="mr-2 text-brand-500" /> Leadership Team
                </a>
              </li>
              <li>
                <a href="#proposal" onClick={(e) => handleLinkClick(e, onNavigateToProposal)} className="text-brand-200 hover:text-white hover:translate-x-1 transition-all inline-flex items-center">
                  <ArrowRight size={14} className="mr-2 text-brand-500" /> Proposals & Research
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, onNavigateToContact)} className="text-brand-200 hover:text-white hover:translate-x-1 transition-all inline-flex items-center">
                  <ArrowRight size={14} className="mr-2 text-brand-500" /> Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Our Expertise</h4>
            <ul className="space-y-3">
              <li className="text-brand-200 text-sm">Civil Construction</li>
              <li className="text-brand-200 text-sm">Electrical & Mechanical</li>
              <li className="text-brand-200 text-sm">Manpower Supply</li>
              <li className="text-brand-200 text-sm">Safety Management</li>
              <li className="text-brand-200 text-sm">Facility Management</li>
              <li className="text-brand-200 text-sm">Fire Fighting Systems</li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin className="shrink-0 text-brand-500 mt-1 mr-3" size={20} />
                <span className="text-brand-200 text-sm leading-relaxed">{CONTACT_DETAILS.address}</span>
              </div>
              <div className="flex items-center">
                <Phone className="shrink-0 text-brand-500 mr-3" size={20} />
                <a href={`tel:${CONTACT_DETAILS.phone.replace(/\s/g, '')}`} className="text-brand-200 text-sm hover:text-white transition-colors">{CONTACT_DETAILS.phone}</a>
              </div>
              <div className="flex items-center">
                <Mail className="shrink-0 text-brand-500 mr-3" size={20} />
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="text-brand-200 text-sm hover:text-white transition-colors break-all">{CONTACT_DETAILS.email}</a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black/20 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm text-brand-400">
          <div className="mb-4 md:mb-0">
            &copy; {currentYear} {COMPANY_NAME}. All Rights Reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};