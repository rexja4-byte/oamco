import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ArrowLeft, FileText, Printer, PieChart, TrendingUp, Search, CheckCircle2, Building2, Briefcase, Users, ShieldCheck, Target, Eye, Globe, Award, HardHat, User, ClipboardList, Truck, Clock, CheckSquare, Construction, Hammer, Wrench, Ruler, Sparkles, Loader2, FileCheck, MapPin, Receipt, ExternalLink } from 'lucide-react';
import { COMPANY_NAME, COMPANY_FULL_NAME, CONTACT_DETAILS, SERVICES, TEAM, COMPANY_LEGAL } from '../constants';
import { Footer } from './Footer';

interface ProposalPageProps {
  onBack: () => void;
  onNavigateToContact: () => void;
  onNavigateToServices: () => void;
  onNavigateToTeam: () => void;
}

interface ProposalData {
  clientName: string;
  projectTitle: string;
  date: string;
  validUntil: string;
  scope: string;
  location: string;
  duration: string;
  budget: string;
  services: string[];
}

// Custom OAMCO Logo Component
const OamcoLogo = ({ className = "h-12 w-auto" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 240 70" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Hexagon Symbol */}
    <path d="M35 5L60.9808 20V50L35 65L9.01924 50V20L35 5Z" fill="#2563eb" />
    <path d="M35 15L52.3205 25V45L35 55L17.6795 45V25L35 15Z" fill="white" />
    <path d="M35 22V48" stroke="#2563eb" strokeWidth="3" strokeLinecap="round"/>
    <path d="M25 35H45" stroke="#2563eb" strokeWidth="3" strokeLinecap="round"/>
    {/* Text */}
    <text x="75" y="48" fontFamily="serif" fontWeight="bold" fontSize="38" fill="#1e3a8a">OAMCO</text>
    <rect x="75" y="55" width="140" height="2" fill="#2563eb" />
  </svg>
);

export const ProposalPage: React.FC<ProposalPageProps> = ({ 
  onBack,
  onNavigateToContact,
  onNavigateToServices,
  onNavigateToTeam
}) => {
  const [activeTab, setActiveTab] = useState<'research' | 'proposal' | 'profile'>('profile');
  const [isGenerated, setIsGenerated] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [formData, setFormData] = useState<ProposalData>({
    clientName: '',
    projectTitle: '',
    date: new Date().toISOString().split('T')[0],
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    scope: '',
    location: 'Makkah, Saudi Arabia',
    duration: '12 Months',
    budget: '',
    services: []
  });

  const availableServices = [
    'Civil Construction Manpower',
    'Electrical & MEP Teams',
    'Safety (HSE) Supervision',
    'Heavy Lifting & Rigging',
    'Scaffolding Erection',
    'Warehouse & Store Management',
    'Fire Fighting Systems',
    'Hospitality & Housekeeping'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleAiGenerateScope = async () => {
    if (!formData.clientName || !formData.projectTitle) {
      alert("Please enter a Client Name and Project Title first.");
      return;
    }

    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        You are a professional construction bid writer for OAMCO (Afaq Al Omran AL masiya Contracting Company).
        Write a professional "Scope of Work" and "Executive Summary" for a proposal.
        
        Client: ${formData.clientName}
        Project: ${formData.projectTitle}
        Location: ${formData.location}
        Services Included: ${formData.services.join(', ')}
        
        Keep it formal, concise (under 150 words), and persuasive. Focus on safety, quality, and manpower efficiency.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      setFormData(prev => ({ ...prev, scope: response.text }));
    } catch (error) {
      console.error("AI Generation Error", error);
      alert("Failed to generate content. Please try again.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerated(true);
    // Scroll to preview
    setTimeout(() => {
        document.getElementById('printable-document')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Print Styles */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          html, body {
            height: 100%;
            margin: 0 !important;
            padding: 0 !important;
            background: white;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          
          /* Hide everything initially */
          body * {
            visibility: hidden;
            height: 0; 
            overflow: hidden;
          }
          
          /* Show printable document and its children */
          #printable-document, #printable-document * {
            visibility: visible;
            height: auto;
            overflow: visible;
          }
          
          #printable-document {
            position: absolute;
            left: 0;
            top: 0;
            width: 210mm; /* A4 width */
            margin: 0 auto;
            padding: 0;
            background: white;
            z-index: 9999;
          }
          
          .no-print {
            display: none !important;
          }
          
          .page-break {
            break-before: page;
            page-break-before: always;
            page-break-inside: avoid;
            margin-top: 0;
          }
        }
      `}</style>

      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-50 no-print">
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
          <div className="text-xl font-serif font-bold text-gray-900 flex items-center gap-2">
            <OamcoLogo className="h-8 w-auto" />
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative bg-brand-900 py-20 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Proposals & Research</h1>
            <p className="text-xl text-brand-100 max-w-3xl mx-auto mb-10 font-light">
                Access our company profile, generate project proposals, and explore our market research.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
                <button 
                    onClick={() => setActiveTab('profile')}
                    className={`px-6 py-3 rounded-lg font-bold transition-all ${activeTab === 'profile' ? 'bg-brand-500 text-white shadow-lg scale-105' : 'bg-brand-800 text-brand-200 hover:bg-brand-700'}`}
                >
                    <Building2 className="inline-block mr-2" size={18} /> Company Profile
                </button>
                <button 
                    onClick={() => setActiveTab('proposal')}
                    className={`px-6 py-3 rounded-lg font-bold transition-all ${activeTab === 'proposal' ? 'bg-brand-500 text-white shadow-lg scale-105' : 'bg-brand-800 text-brand-200 hover:bg-brand-700'}`}
                >
                    <FileText className="inline-block mr-2" size={18} /> Proposal Generator
                </button>
                <button 
                    onClick={() => setActiveTab('research')}
                    className={`px-6 py-3 rounded-lg font-bold transition-all ${activeTab === 'research' ? 'bg-brand-500 text-white shadow-lg scale-105' : 'bg-brand-800 text-brand-200 hover:bg-brand-700'}`}
                >
                    <PieChart className="inline-block mr-2" size={18} /> Research & Methodology
                </button>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* RESEARCH TAB */}
        {activeTab === 'research' && (
            <div className="animate-fade-in no-print">
                <div className="grid md:grid-cols-2 gap-12 mb-16">
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Market Research & Standards</h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            At OAMCO, our operations are grounded in rigorous market research and adherence to international labor standards. We continuously monitor the Saudi Arabian construction and industrial sectors to ensure we provide competitive, compliant, and efficient manpower solutions.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <TrendingUp className="text-brand-600 mr-3 mt-1" size={20} />
                                <div>
                                    <h4 className="font-bold text-gray-900">Labor Market Trends</h4>
                                    <p className="text-sm text-gray-600">Regular analysis of wage trends, skill availability, and Saudization requirements (Nitaqat).</p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <Search className="text-brand-600 mr-3 mt-1" size={20} />
                                <div>
                                    <h4 className="font-bold text-gray-900">Safety Compliance Research</h4>
                                    <p className="text-sm text-gray-600">Up-to-date knowledge of OSHA, ISO 45001, and local Civil Defense safety protocols.</p>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <CheckCircle2 className="text-brand-600 mr-3 mt-1" size={20} />
                                <div>
                                    <h4 className="font-bold text-gray-900">Quality Assurance</h4>
                                    <p className="text-sm text-gray-600">Internal benchmarking to maintain a rejection rate of less than 1% for supplied manpower.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-brand-500">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Why Our Research Matters</h3>
                        <p className="text-gray-600 mb-6">
                            Our research-driven approach allows us to forecast project needs accurately, reducing downtime and ensuring you get the right people for the job immediately.
                        </p>
                        <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                            <div className="text-center text-gray-400">
                                <PieChart size={48} className="mx-auto mb-2 opacity-50" />
                                <span className="text-sm">Internal Data Visualization Placeholder</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* PROFILE TAB (Redesigned) */}
        {activeTab === 'profile' && (
            <div className="animate-fade-in">
                 <div className="flex justify-end mb-6 no-print">
                    <button 
                        onClick={handlePrint}
                        className="px-6 py-3 bg-brand-600 text-white font-bold rounded-lg hover:bg-brand-700 transition shadow-lg flex items-center"
                    >
                        <Printer className="mr-2" /> Print Company Profile
                    </button>
                </div>

                <div id="printable-document" className="bg-white mx-auto shadow-2xl overflow-hidden max-w-[210mm] text-gray-800">
                    
                    {/* PAGE 1: COVER PAGE */}
                    <div className="relative h-[297mm] flex flex-col bg-white">
                        {/* Decorative background shapes */}
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-50 rounded-bl-full -z-0"></div>
                        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-600/5 rounded-tr-full -z-0"></div>

                        {/* Top Bar */}
                        <div className="p-12 relative z-10 flex justify-between items-start">
                            <OamcoLogo className="h-20 w-auto" />
                            <div className="text-right">
                                <p className="text-brand-600 font-bold tracking-widest uppercase">Company Profile</p>
                                <p className="text-gray-400 text-sm">{new Date().getFullYear()} Edition</p>
                            </div>
                        </div>

                        {/* Main Cover Image */}
                        <div className="mx-12 h-[350px] overflow-hidden rounded-tr-[80px] rounded-bl-[80px] shadow-2xl relative z-10">
                            <img 
                                src="https://oamcosa.com/image/pic1.jpg" 
                                alt="Modern Construction" 
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-brand-900/40 to-transparent"></div>
                        </div>

                        {/* Title Section */}
                        <div className="px-12 py-10 flex-1 flex flex-col justify-center relative z-10">
                            <h2 className="text-xl text-brand-600 font-medium mb-4 uppercase tracking-widest">Building Excellence</h2>
                            <h1 className="text-6xl font-serif font-bold text-gray-900 leading-tight mb-6">
                                Professional <br/>
                                <span className="text-brand-600">Contracting</span> & <br/>
                                Manpower Supply
                            </h1>
                            <p className="text-2xl text-gray-500 font-light border-l-4 border-brand-500 pl-6">
                                {COMPANY_FULL_NAME}
                            </p>
                        </div>

                        {/* Footer Strip */}
                        <div className="bg-brand-900 text-white p-12">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-bold text-lg">Kingdom of Saudi Arabia</p>
                                    <p className="text-brand-300">Gazzah, Makkah</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-brand-300 font-light">{CONTACT_DETAILS.domain}</p>
                                    <p className="text-brand-300 font-light">{CONTACT_DETAILS.phone}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* PAGE 2: INTRODUCTION & STRATEGY */}
                    <div className="relative h-[297mm] flex flex-col bg-white page-break pt-12">
                         {/* Decorative construction icons watermark */}
                         <div className="absolute top-20 right-10 flex gap-4 opacity-5 pointer-events-none">
                            <Hammer size={120} />
                            <Ruler size={120} />
                            <Wrench size={120} />
                         </div>

                         <div className="px-12 mb-8 relative z-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-1 w-12 bg-brand-600"></div>
                                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">About Us</h2>
                            </div>
                            <h3 className="text-4xl font-serif font-bold text-brand-900 mb-8">Who We Are</h3>
                            
                            <div className="flex gap-8 mb-12">
                                <div className="w-2/3 pr-8">
                                    <p className="text-lg text-gray-700 leading-relaxed mb-6 text-justify">
                                        <strong>{COMPANY_FULL_NAME}</strong> (OAMCO) is a premier establishment based in Makkah, dedicated to supporting the Kingdom's infrastructure and industrial growth. As a fully licensed General Contracting and Manpower Supply agency, we bridge the gap between ambitious projects and skilled professionals.
                                    </p>
                                    <p className="text-lg text-gray-700 leading-relaxed text-justify">
                                        Our reputation is built on reliability, precision, and an unwavering commitment to safety. From complex civil engineering tasks to specialized electrical installations and hospitality staffing, OAMCO delivers excellence at every scale.
                                    </p>
                                </div>
                                <div className="w-1/3">
                                    <img 
                                        src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop" 
                                        alt="Team Discussion" 
                                        className="w-full h-64 object-cover rounded-lg shadow-lg"
                                    />
                                </div>
                            </div>

                            {/* Mission Vision Values Grid */}
                            <div className="grid grid-cols-2 gap-6 mb-12">
                                <div className="bg-brand-50 p-6 rounded-lg border-l-4 border-brand-600">
                                    <div className="flex items-center mb-3">
                                        <div className="p-2 bg-white rounded-full text-brand-600 mr-3 shadow-sm"><Target size={20}/></div>
                                        <h4 className="text-xl font-bold text-brand-800">Our Mission</h4>
                                    </div>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        To deliver services that exceed client expectations, ensuring projects are delivered on time, within budget, and to the highest safety standards set by international bodies.
                                    </p>
                                </div>
                                <div className="bg-brand-50 p-6 rounded-lg border-l-4 border-brand-600">
                                    <div className="flex items-center mb-3">
                                        <div className="p-2 bg-white rounded-full text-brand-600 mr-3 shadow-sm"><Eye size={20}/></div>
                                        <h4 className="text-xl font-bold text-brand-800">Our Vision</h4>
                                    </div>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        To be the preferred partner for manpower supply and contracting in KSA, setting benchmarks for quality, integrity, and innovation in the construction sector.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-gray-900 text-white p-8 rounded-xl shadow-xl">
                                <h4 className="text-xl font-bold mb-6 border-b border-gray-700 pb-4">Our Strategic Advantage</h4>
                                <div className="grid grid-cols-4 gap-4 text-center">
                                    <div>
                                        <ShieldCheck className="mx-auto text-brand-400 mb-2" size={32} />
                                        <p className="font-semibold text-sm">Fully Licensed</p>
                                    </div>
                                    <div>
                                        <Users className="mx-auto text-brand-400 mb-2" size={32} />
                                        <p className="font-semibold text-sm">Vetted Workforce</p>
                                    </div>
                                    <div>
                                        <Briefcase className="mx-auto text-brand-400 mb-2" size={32} />
                                        <p className="font-semibold text-sm">Turnkey Solutions</p>
                                    </div>
                                    <div>
                                        <Award className="mx-auto text-brand-400 mb-2" size={32} />
                                        <p className="font-semibold text-sm">Quality First</p>
                                    </div>
                                </div>
                            </div>
                         </div>
                         
                         {/* Page Footer */}
                         <div className="mt-auto px-12 pb-8 flex justify-between text-xs text-gray-400 border-t border-gray-200 pt-4">
                             <div className="flex gap-4">
                                <span>OAMCO Company Profile</span>
                                <span className="text-brand-600">|</span>
                                <span className="font-medium text-brand-600">www.oamcosa.com</span>
                             </div>
                             <span>Page 02</span>
                         </div>
                    </div>

                    {/* PAGE 3: SERVICES & SAFETY */}
                    <div className="relative h-[297mm] flex flex-col bg-white page-break pt-12">
                        <div className="px-12 flex-1">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-1 w-12 bg-brand-600"></div>
                                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">What We Do</h2>
                            </div>
                            <h3 className="text-4xl font-serif font-bold text-brand-900 mb-8">Our Capabilities</h3>

                            {/* Detailed Services Grid */}
                            <div className="grid grid-cols-2 gap-6 mb-10">
                                {SERVICES.slice(0, 6).map((service, index) => (
                                    <div key={index} className="flex items-start p-4 border border-gray-100 rounded-lg bg-white shadow-sm overflow-hidden group">
                                        <div className="w-20 h-20 shrink-0 rounded-lg bg-brand-50 flex items-center justify-center mr-5 border border-brand-100 text-brand-600">
                                            <service.icon size={40} strokeWidth={1.5} />
                                        </div>
                                        <div className="flex-1 relative py-1">
                                            <h4 className="text-lg font-bold text-brand-900 mb-2">{service.title}</h4>
                                            <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{service.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Safety & Quality Section */}
                            <div className="flex gap-8 mb-8">
                                <div className="w-1/2 bg-gray-50 p-6 rounded-lg">
                                    <h4 className="text-xl font-bold text-brand-900 mb-3 flex items-center">
                                        <HardHat className="mr-2 text-brand-600"/> Safety Commitment
                                    </h4>
                                    <p className="text-sm text-gray-600 text-justify mb-4">
                                        OAMCO enforces strict Health, Safety, and Environment (HSE) policies. Our Safety Department conducts regular risk assessments and training to ensure a zero-harm environment.
                                    </p>
                                    <div className="flex gap-2">
                                        <span className="px-2 py-1 bg-white border border-gray-200 rounded text-xs font-semibold text-gray-600">OSHA Compliance</span>
                                        <span className="px-2 py-1 bg-white border border-gray-200 rounded text-xs font-semibold text-gray-600">PPE Mandate</span>
                                    </div>
                                </div>
                                <div className="w-1/2 bg-gray-50 p-6 rounded-lg">
                                    <h4 className="text-xl font-bold text-brand-900 mb-3 flex items-center">
                                        <CheckCircle2 className="mr-2 text-brand-600"/> Quality Assurance
                                    </h4>
                                    <p className="text-sm text-gray-600 text-justify mb-4">
                                        We utilize a rigorous screening process for all personnel. Our internal benchmarking ensures a rejection rate of less than 1% for supplied manpower, guaranteeing efficiency from day one.
                                    </p>
                                    <div className="flex gap-2">
                                        <span className="px-2 py-1 bg-white border border-gray-200 rounded text-xs font-semibold text-gray-600">Skill Vetting</span>
                                        <span className="px-2 py-1 bg-white border border-gray-200 rounded text-xs font-semibold text-gray-600">Performance Monitoring</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                         {/* Contact Footer Area */}
                         <div className="bg-brand-900 text-white p-12">
                             <div className="grid grid-cols-2 gap-8 items-center">
                                 <div>
                                     <h3 className="text-2xl font-serif font-bold mb-4">Let's Build Together</h3>
                                     <p className="text-brand-200 text-sm mb-6">Contact us today to discuss your project requirements.</p>
                                     <div className="space-y-2 text-sm">
                                         <p className="flex items-center"><Globe size={16} className="mr-3"/> {CONTACT_DETAILS.domain}</p>
                                         <p className="flex items-center"><Building2 size={16} className="mr-3"/> {CONTACT_DETAILS.address}</p>
                                     </div>
                                 </div>
                                 <div className="text-right">
                                     <div className="inline-block text-left bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                                         <p className="text-xs text-brand-300 uppercase tracking-widest mb-1">Get in Touch</p>
                                         <p className="text-xl font-bold">{CONTACT_DETAILS.phone}</p>
                                         <p className="text-sm text-brand-200 mt-1">{CONTACT_DETAILS.email}</p>
                                     </div>
                                 </div>
                             </div>
                         </div>
                         <div className="px-12 pb-8 bg-brand-900 text-xs text-brand-400 border-t border-brand-800 pt-4 flex justify-between">
                             <div className="flex gap-4">
                                <span>OAMCO Company Profile</span>
                                <span className="text-brand-500">|</span>
                                <span className="font-medium text-brand-200">www.oamcosa.com</span>
                             </div>
                             <span>Page 03</span>
                         </div>
                    </div>

                    {/* PAGE 4: LEADERSHIP TEAM */}
                    <div className="relative h-[297mm] flex flex-col bg-white page-break pt-12">
                        <div className="px-12 flex-1">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-1 w-12 bg-brand-600"></div>
                                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Leadership</h2>
                            </div>
                            <h3 className="text-4xl font-serif font-bold text-brand-900 mb-8">Our Management Team</h3>
                            
                            <p className="text-lg text-gray-700 leading-relaxed mb-12 w-3/4">
                                Our success is driven by a leadership team that combines decades of industry experience with a forward-thinking vision. We are dedicated to operational excellence and building lasting relationships with our clients.
                            </p>

                            <div className="grid grid-cols-2 gap-x-12 gap-y-10">
                                {TEAM.map((member, index) => (
                                    <div key={index} className="flex items-center p-6 bg-gray-50 rounded-xl border-l-4 border-brand-600">
                                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-brand-600 shadow-sm mr-6 shrink-0 border border-gray-200">
                                            <User size={32} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-gray-900">{member.name}</h4>
                                            <p className="text-brand-600 font-medium uppercase text-sm tracking-wide mt-1">{member.role}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Organizational Overview */}
                            <div className="mt-16 bg-brand-900 text-white p-8 rounded-xl">
                                <h4 className="font-bold text-lg mb-4 border-b border-brand-700 pb-2">Organizational Structure</h4>
                                <p className="text-brand-200 text-sm mb-6">
                                    OAMCO operates with a streamlined organizational structure designed for rapid decision-making and efficient project mobilization. Our departments work in synergy to ensure comprehensive service delivery.
                                </p>
                                <div className="grid grid-cols-3 gap-4 text-center text-sm font-medium text-brand-300">
                                    <div className="p-2 border border-brand-700 rounded">Operations</div>
                                    <div className="p-2 border border-brand-700 rounded">HR & Admin</div>
                                    <div className="p-2 border border-brand-700 rounded">Finance</div>
                                    <div className="p-2 border border-brand-700 rounded">Safety (HSE)</div>
                                    <div className="p-2 border border-brand-700 rounded">Procurement</div>
                                    <div className="p-2 border border-brand-700 rounded">Marketing</div>
                                </div>
                            </div>
                        </div>

                        {/* Footer Strip */}
                        <div className="px-12 pb-8 flex justify-between text-xs text-gray-400 border-t border-gray-200 pt-4 mt-auto">
                            <div className="flex gap-4">
                                <span>OAMCO Company Profile</span>
                                <span className="text-brand-600">|</span>
                                <span className="font-medium text-brand-600">www.oamcosa.com</span>
                            </div>
                            <span>Page 04</span>
                        </div>
                    </div>

                    {/* PAGE 5: OPERATIONAL EXCELLENCE */}
                    <div className="relative h-[297mm] flex flex-col bg-white page-break pt-12">
                        <div className="px-12 flex-1">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-1 w-12 bg-brand-600"></div>
                                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Our Approach</h2>
                            </div>
                            <h3 className="text-4xl font-serif font-bold text-brand-900 mb-8">Operational Excellence</h3>
                            
                            <p className="text-lg text-gray-700 leading-relaxed mb-10 w-3/4">
                                Delivering quality manpower requires more than just recruitment; it requires a systematic approach to mobilization, training, and ongoing management.
                            </p>

                            {/* Workflow */}
                            <div className="mb-12">
                                <h4 className="text-xl font-bold text-brand-800 mb-6 flex items-center">
                                    <ClipboardList className="mr-3 text-brand-600" /> Recruitment & Deployment Cycle
                                </h4>
                                <div className="space-y-6 relative border-l-2 border-brand-200 ml-3 pl-8">
                                    <div className="relative">
                                        <div className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-brand-600 border-4 border-white shadow-sm"></div>
                                        <h5 className="font-bold text-gray-900">1. Sourcing & Screening</h5>
                                        <p className="text-sm text-gray-600 mt-1">We utilize a vast global network to source candidates. Strict screening involves technical testing, background checks, and medical evaluations.</p>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-brand-600 border-4 border-white shadow-sm"></div>
                                        <h5 className="font-bold text-gray-900">2. Training & Certification</h5>
                                        <p className="text-sm text-gray-600 mt-1">Candidates undergo mandatory safety induction (HSE) and skill-specific training before deployment to ensure site readiness.</p>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-brand-600 border-4 border-white shadow-sm"></div>
                                        <h5 className="font-bold text-gray-900">3. Mobilization</h5>
                                        <p className="text-sm text-gray-600 mt-1">Efficient logistics handling including visa processing, travel arrangements, and accommodation setup for rapid deployment.</p>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute -left-[41px] top-0 w-6 h-6 rounded-full bg-brand-600 border-4 border-white shadow-sm"></div>
                                        <h5 className="font-bold text-gray-900">4. On-Site Management</h5>
                                        <p className="text-sm text-gray-600 mt-1">Continuous monitoring by our supervisors, handling payroll, welfare, and performance reviews to guarantee client satisfaction.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Mobilization Stats */}
                            <div className="grid grid-cols-2 gap-6 mb-10">
                                <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                                    <div className="flex items-center mb-2 text-brand-700">
                                        <Clock className="mr-2" />
                                        <span className="font-bold">Rapid Response</span>
                                    </div>
                                    <p className="text-sm text-gray-600">Standard mobilization time of 14-21 days for new overseas recruits, and 48-72 hours for local available manpower.</p>
                                </div>
                                <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                                    <div className="flex items-center mb-2 text-brand-700">
                                        <CheckSquare className="mr-2" />
                                        <span className="font-bold">Compliance Guarantee</span>
                                    </div>
                                    <p className="text-sm text-gray-600">100% adherence to Saudi Labor Laws, WPS (Wage Protection System), and Muqeem portal regulations.</p>
                                </div>
                            </div>

                            <div className="bg-brand-50 border-l-4 border-brand-500 p-6 rounded-r-lg">
                                <h4 className="font-bold text-brand-900 mb-2">Why Clients Trust OAMCO</h4>
                                <p className="text-gray-700 text-sm">
                                    "We don't just supply labor; we supply reliability. Our low turnover rate and high client retention speak to the quality of our management and the welfare of our workforce."
                                </p>
                            </div>
                        </div>

                         {/* Footer Strip */}
                         <div className="px-12 pb-8 flex justify-between text-xs text-gray-400 border-t border-gray-200 pt-4 mt-auto">
                            <div className="flex gap-4">
                                <span>OAMCO Company Profile</span>
                                <span className="text-brand-600">|</span>
                                <span className="font-medium text-brand-600">www.oamcosa.com</span>
                            </div>
                            <span>Page 05</span>
                        </div>
                    </div>

                    {/* PAGE 6: LEGAL & COMPLIANCE (NEW) */}
                    <div className="relative h-[297mm] flex flex-col bg-white page-break pt-12">
                        <div className="px-12 flex-1">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-1 w-12 bg-brand-600"></div>
                                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Compliance</h2>
                            </div>
                            <h3 className="text-4xl font-serif font-bold text-brand-900 mb-8">Legal & Registration</h3>
                            
                            <p className="text-lg text-gray-700 leading-relaxed mb-12 w-3/4">
                                Transparency is the foundation of trust. OAMCO is a fully registered and compliant entity operating under the laws of the Kingdom of Saudi Arabia.
                            </p>

                            <div className="grid grid-cols-2 gap-8 mb-12">
                                {/* CR Card */}
                                <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                                    <div className="bg-brand-50 p-4 border-b border-brand-100 flex items-center justify-between">
                                        <h4 className="font-bold text-brand-900 flex items-center">
                                            <FileCheck className="mr-2 text-brand-600" size={20}/> Commercial Registration
                                        </h4>
                                        <span className="text-xs bg-white text-brand-600 px-2 py-1 rounded border border-brand-200">Active</span>
                                    </div>
                                    <div className="p-6">
                                        <div className="mb-4">
                                            <p className="text-xs text-gray-500 uppercase">Entity Name</p>
                                            <p className="font-bold text-gray-900">{COMPANY_FULL_NAME}</p>
                                        </div>
                                        <div className="flex justify-between mb-4">
                                            <div>
                                                <p className="text-xs text-gray-500 uppercase">CR Number</p>
                                                <p className="font-bold text-brand-600 font-mono text-lg">{COMPANY_LEGAL.crNumber}</p>
                                            </div>
                                        </div>
                                        {/* Document Image */}
                                        <div className="h-40 bg-gray-100 rounded border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden group">
                                            <img src="https://oamcosa.com/image/LD/c1.jpeg" alt="CR Certificate" className="absolute inset-0 w-full h-full object-cover opacity-90" onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                            }} />
                                            <div className="text-center text-gray-400 p-4">
                                                <FileCheck className="mx-auto mb-2" />
                                                <span className="text-xs">CR Document</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* VAT Card */}
                                <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                                    <div className="bg-brand-50 p-4 border-b border-brand-100 flex items-center justify-between">
                                        <h4 className="font-bold text-brand-900 flex items-center">
                                            <Receipt className="mr-2 text-brand-600" size={20}/> VAT Registration
                                        </h4>
                                        <span className="text-xs bg-white text-brand-600 px-2 py-1 rounded border border-brand-200">Verified</span>
                                    </div>
                                    <div className="p-6">
                                         <div className="mb-4">
                                            <p className="text-xs text-gray-500 uppercase">Taxpayer Name</p>
                                            <p className="font-bold text-gray-900">Afaq Al Omran Al Masiya Gen. Cont.</p>
                                        </div>
                                        <div className="mb-4">
                                            <p className="text-xs text-gray-500 uppercase">VAT Number (TIN)</p>
                                            <p className="font-bold text-brand-600 font-mono text-lg">{COMPANY_LEGAL.vatNumber}</p>
                                        </div>
                                        {/* Document Image */}
                                        <div className="h-40 bg-gray-100 rounded border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden group">
                                            <img src="https://oamcosa.com/image/LD/c3.jpeg" alt="VAT Certificate" className="absolute inset-0 w-full h-full object-cover opacity-90" onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                            }} />
                                            <div className="text-center text-gray-400 p-4">
                                                <Receipt className="mx-auto mb-2" />
                                                <span className="text-xs">VAT Document</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* National Address Card */}
                            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm mb-12">
                                <div className="bg-gray-900 p-4 flex items-center justify-between text-white">
                                    <h4 className="font-bold flex items-center">
                                        <MapPin className="mr-2 text-brand-400" size={20}/> Official National Address
                                    </h4>
                                </div>
                                <div className="p-8 flex items-start gap-8">
                                    <div className="w-1/3">
                                        <div className="h-48 bg-gray-100 rounded border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden">
                                            <img src="https://oamcosa.com/image/LD/c2.png" alt="Address Proof" className="absolute inset-0 w-full h-full object-cover opacity-90" onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                            }} />
                                            <div className="text-center text-gray-400 p-4">
                                                <MapPin className="mx-auto mb-2" />
                                                <span className="text-xs">Address Proof</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-2/3 grid grid-cols-2 gap-y-6 gap-x-4">
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase">Short Address</p>
                                            <p className="font-bold text-2xl text-brand-600 font-mono">{COMPANY_LEGAL.shortAddress}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase">Building No.</p>
                                            <p className="font-bold text-gray-900">{COMPANY_LEGAL.buildingNo}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase">Street Name</p>
                                            <p className="font-bold text-gray-900">{COMPANY_LEGAL.street}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase">District</p>
                                            <p className="font-bold text-gray-900">{COMPANY_LEGAL.district}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase">City / Zip Code</p>
                                            <p className="font-bold text-gray-900">Makkah {COMPANY_LEGAL.zipCode}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase">Additional No.</p>
                                            <p className="font-bold text-gray-900">{COMPANY_LEGAL.additionalNo}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                         {/* Footer Strip */}
                         <div className="px-12 pb-8 flex justify-between text-xs text-gray-400 border-t border-gray-100 pt-4 mt-auto">
                            <div className="flex gap-4">
                                <span>OAMCO Company Profile</span>
                                <span className="text-brand-600">|</span>
                                <span className="font-medium text-brand-600">www.oamcosa.com</span>
                            </div>
                            <span>Page 06</span>
                        </div>
                    </div>

                </div>
            </div>
        )}

      </div>
        
      {/* Footer */}
      <div className="no-print">
        <Footer 
            onNavigateToHome={onBack}
            onNavigateToServices={onNavigateToServices}
            onNavigateToContact={onNavigateToContact}
            onNavigateToTeam={onNavigateToTeam}
            onNavigateToAbout={onBack} 
        />
      </div>
    </div>
  );
};