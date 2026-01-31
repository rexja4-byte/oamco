import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ArrowLeft, ShieldCheck, AlertTriangle, FileCheck, HardHat, CheckCircle2, Upload, Sparkles, Loader2, Camera } from 'lucide-react';
import { SAFETY_ROLES, COMPANY_NAME, CONTACT_DETAILS } from '../constants';
import { HexagonImage } from './HexagonImage';
import { Footer } from './Footer';

interface SafetyPageProps {
  onBack: () => void;
}

export const SafetyPage: React.FC<SafetyPageProps> = ({ onBack }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAnalysisResult(null); // Reset previous analysis
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeSafety = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Remove data:image/png;base64, prefix
      const base64Data = selectedImage.split(',')[1];
      
      const prompt = `
        You are an expert Health and Safety Officer for a construction company.
        Analyze this image of a construction site or worker.
        Identify:
        1. PPE Compliance (Helmets, Vests, Boots, etc.)
        2. Potential Hazards (Trip hazards, Working at heights, Electrical risks)
        3. Overall Safety Rating (Safe / Needs Improvement / Dangerous)
        
        Keep your response bulleted and professional.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
          parts: [
            { inlineData: { mimeType: 'image/jpeg', data: base64Data } },
            { text: prompt }
          ]
        },
      });

      setAnalysisResult(response.text);
    } catch (error) {
      console.error("Safety Analysis Error:", error);
      setAnalysisResult("Error analyzing image. Please ensure your API Key is valid and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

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
            src="https://images.unsplash.com/photo-1507537362848-9c7e70b718c6?q=80&w=2670&auto=format&fit=crop" 
            alt="Safety Management" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-brand-500 font-bold tracking-widest uppercase mb-4 text-lg">Safety First</h2>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
                Safety Department
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
                Implementing rigorous HSE standards to ensure a zero-harm environment for your projects and personnel.
            </p>
        </div>
      </div>

      {/* AI Inspector Section */}
      <section className="py-12 bg-brand-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-md border border-white/20">
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="md:w-1/2">
                        <div className="inline-flex items-center gap-2 bg-brand-500 text-white px-3 py-1 rounded-full text-xs font-bold mb-4">
                            <Sparkles size={12} /> NEW AI FEATURE
                        </div>
                        <h2 className="text-3xl font-serif font-bold mb-4">AI Safety Site Inspector</h2>
                        <p className="text-brand-100 mb-6">
                            Upload a photo of your job site, and our AI-powered inspector will instantly analyze it for potential hazards and PPE compliance. Try it now to see our commitment to technology-driven safety.
                        </p>
                        
                        <div className="flex flex-col gap-4">
                            <label className="flex items-center justify-center w-full px-6 py-4 bg-brand-700 hover:bg-brand-600 border-2 border-dashed border-brand-400 rounded-lg cursor-pointer transition-colors group">
                                <div className="flex items-center gap-3">
                                    <Camera className="text-brand-300 group-hover:text-white" />
                                    <span className="font-semibold">Upload Site Photo</span>
                                </div>
                                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                            </label>
                            
                            {selectedImage && (
                                <button 
                                    onClick={handleAnalyzeSafety} 
                                    disabled={isAnalyzing}
                                    className="w-full py-3 bg-brand-500 hover:bg-brand-400 rounded-lg font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                                >
                                    {isAnalyzing ? <Loader2 className="animate-spin" /> : <Sparkles />}
                                    {isAnalyzing ? 'Analyzing Hazards...' : 'Analyze Safety Risks'}
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="md:w-1/2 w-full">
                        {selectedImage ? (
                            <div className="bg-white rounded-lg p-4 text-gray-800 shadow-xl">
                                <div className="aspect-video w-full bg-gray-100 rounded mb-4 overflow-hidden relative">
                                    <img src={selectedImage} alt="Site Preview" className="w-full h-full object-contain" />
                                </div>
                                {analysisResult && (
                                    <div className="bg-brand-50 p-4 rounded border-l-4 border-brand-500">
                                        <h4 className="font-bold text-brand-800 mb-2 flex items-center gap-2">
                                            <ShieldCheck size={18} /> Analysis Report:
                                        </h4>
                                        <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                                            {analysisResult}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="aspect-video bg-black/20 rounded-xl flex flex-col items-center justify-center text-brand-300 border-2 border-dashed border-brand-700">
                                <Upload size={48} className="mb-4 opacity-50" />
                                <p>Preview Area</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h3 className="text-3xl font-serif font-bold text-gray-900 mb-6">
                        Committed to Zero Harm
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        At {COMPANY_NAME}, safety is not just a department; it's a core value. Our Safety Department provides certified Health, Safety, and Environment (HSE) professionals who are dedicated to preventing accidents and ensuring regulatory compliance.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-8">
                        From comprehensive risk assessments to daily site inspections and emergency response planning, our team is equipped to manage the safety challenges of any project, large or small. We believe that a safe site is a productive site.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <ShieldCheck className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Risk Management</span>
                        </div>
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <AlertTriangle className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Hazard Control</span>
                        </div>
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <FileCheck className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Compliance Audit</span>
                        </div>
                        <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded">
                            <HardHat className="text-brand-600 mr-3" size={24} />
                            <span className="font-semibold">Safety Training</span>
                        </div>
                    </div>
                </div>
                <div className="flex justify-center">
                    <HexagonImage 
                        src="https://images.unsplash.com/photo-1599708153386-563b0a70f3f2?q=80&w=2670&auto=format&fit=crop" 
                        alt="Safety Inspection" 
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
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-600 mb-4">HSE Professionals</h2>
                <div className="w-24 h-1 bg-gray-300 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SAFETY_ROLES.map((role, idx) => (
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
            <h2 className="text-3xl font-serif font-bold mb-6 text-brand-500">Ensure Site Safety Today</h2>
            <p className="text-lg text-gray-300 mb-8">
                Mitigate risks and ensure compliance with our certified HSE officers and safety managers.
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
