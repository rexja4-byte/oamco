import React, { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { COMPANY_NAME, CONTACT_DETAILS } from '../constants';

interface NavbarProps {
  onNavigateToServices?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToTeam?: () => void;
  onNavigateToContact?: () => void;
  onNavigateToAbout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onNavigateToServices, 
  onNavigateToHome,
  onNavigateToTeam,
  onNavigateToContact,
  onNavigateToAbout
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, name: string, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (name === 'Services' && onNavigateToServices) return onNavigateToServices();
    if (name === 'Home' && onNavigateToHome) return onNavigateToHome();
    if (name === 'Team' && onNavigateToTeam) return onNavigateToTeam();
    if (name === 'Contact' && onNavigateToContact) return onNavigateToContact();
    if (name === 'About' && onNavigateToAbout) return onNavigateToAbout();
    
    if (href.startsWith('#') && onNavigateToHome) {
         onNavigateToHome();
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      {/* Top Bar - Contact Info (Hidden on small mobile) */}
      <div className="bg-brand-600 text-white py-2 px-4 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="flex items-center gap-2"><Phone size={14} /> {CONTACT_DETAILS.phone}</span>
            <span className="flex items-center gap-2"><Mail size={14} /> {CONTACT_DETAILS.email}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Kingdom of Saudi Arabia</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, 'Home', '#home')}
              className="text-3xl font-serif font-bold text-gray-900 tracking-tighter"
            >
              {COMPANY_NAME}<span className="text-brand-600 text-4xl">.</span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.name, link.href)}
                className="text-gray-700 hover:text-brand-600 font-medium transition-colors duration-300 uppercase text-sm tracking-wider cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-brand-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.name, link.href)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-gray-50 cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};