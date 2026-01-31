import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  LayoutDashboard, Users, Clock, Receipt, Settings, LogOut, 
  Plus, Search, MoreVertical, CheckCircle, XCircle, AlertCircle, 
  Sparkles, BrainCircuit, Wallet, Calendar, FileText, ChevronRight, Briefcase
} from 'lucide-react';
import { COMPANY_NAME } from '../constants';

interface AdminPortalProps {
  onLogout: () => void;
}

// --- MOCK DATA TYPES ---
interface Worker {
  id: number;
  name: string;
  role: string;
  department: string;
  assignedTo: string; // New Field for Client Tracking
  status: 'Active' | 'On Leave' | 'Terminated';
  rating: number;
  joinDate: string;
  hourlyRate: number;
}

interface Invoice {
  id: string;
  client: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

// --- MOCK DATA ---
const INITIAL_WORKERS: Worker[] = [
  { id: 1, name: "Ahmed Al-Sayed", role: "Site Foreman", department: "Civil", assignedTo: "Abdullah Construction", status: "Active", rating: 4.8, joinDate: "2021-03-15", hourlyRate: 45 },
  { id: 2, name: "John Doe", role: "Electrician", department: "Electrical", assignedTo: "Bin Laden Group", status: "Active", rating: 4.5, joinDate: "2022-06-10", hourlyRate: 30 },
  { id: 3, name: "Muhammad Khan", role: "Safety Officer", department: "Safety", assignedTo: "Abdullah Construction", status: "On Leave", rating: 4.9, joinDate: "2020-11-01", hourlyRate: 40 },
  { id: 4, name: "Raju Sharma", role: "Mason", department: "Civil", assignedTo: "Abdullah Construction", status: "Active", rating: 4.2, joinDate: "2023-01-20", hourlyRate: 25 },
  { id: 5, name: "Chris Evans", role: "Rigger Level 3", department: "Lifting", assignedTo: "El Seif Eng.", status: "Terminated", rating: 3.0, joinDate: "2023-05-05", hourlyRate: 28 },
  { id: 6, name: "Suresh Patel", role: "Industrial Electrician", department: "Electrical", assignedTo: "Bench", status: "Active", rating: 4.7, joinDate: "2019-05-20", hourlyRate: 35 },
  { id: 7, name: "Ali Hassan", role: "Plumber", department: "Civil", assignedTo: "Bench", status: "Active", rating: 4.1, joinDate: "2023-02-10", hourlyRate: 22 },
];

const INITIAL_INVOICES: Invoice[] = [
  { id: "INV-2024-001", client: "Bin Laden Group", amount: 150000, date: "2024-05-01", status: "Paid" },
  { id: "INV-2024-002", client: "Saudi Aramco", amount: 245000, date: "2024-05-15", status: "Pending" },
  { id: "INV-2024-003", client: "El Seif Engineering", amount: 85000, date: "2024-04-20", status: "Overdue" },
  { id: "INV-2024-004", client: "Abdullah Construction", amount: 450000, date: "2024-05-01", status: "Pending" },
];

export const AdminPortal: React.FC<AdminPortalProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'workers' | 'attendance' | 'billing'>('dashboard');
  const [workers, setWorkers] = useState<Worker[]>(INITIAL_WORKERS);
  const [invoices] = useState<Invoice[]>(INITIAL_INVOICES);
  
  // AI State
  const [aiInsight, setAiInsight] = useState<string>("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [selectedWorkerForAi, setSelectedWorkerForAi] = useState<Worker | null>(null);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  
  // Match Feature State
  const [isMatchModalOpen, setIsMatchModalOpen] = useState(false);
  const [projectDescription, setProjectDescription] = useState("");
  const [matchResult, setMatchResult] = useState<string | null>(null);

  // --- AI FUNCTIONS ---

  const generateDailyInsight = async () => {
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const stats = `Total Workers: ${workers.length}, Active: ${workers.filter(w => w.status === 'Active').length}, Pending Invoices: ${invoices.filter(i => i.status === 'Pending').length}`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are an AI Ops Manager for OAMCO Construction. Analyze these stats: ${stats}. Generate a 2-sentence executive summary highlighting operational efficiency and one action item for the manager. Tone: Professional and Concise.`
      });
      setAiInsight(response.text);
    } catch (e) {
      setAiInsight("AI Service temporarily unavailable. Please check API Key.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const analyzeWorkerProfile = async (worker: Worker) => {
    setSelectedWorkerForAi(worker);
    setGeneratedContent(null);
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Generate a professional performance review summary for a construction worker named ${worker.name}. Role: ${worker.role}. Rating: ${worker.rating}/5. Status: ${worker.status}. Department: ${worker.department}. Focus on safety compliance and technical skill.`
      });
      setGeneratedContent(response.text);
    } catch (e) {
      setGeneratedContent("Failed to generate profile.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const generateCollectionEmail = async (invoice: Invoice) => {
    setGeneratedContent(null);
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Write a polite but firm email to client ${invoice.client} regarding Invoice ${invoice.id} for SAR ${invoice.amount} which is currently ${invoice.status}. Context: We value their partnership but need payment for workforce supply.`
      });
      setGeneratedContent(response.text);
    } catch (e) {
      setGeneratedContent("Failed to draft email.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const findBestMatch = async () => {
    if (!projectDescription.trim()) return;
    setIsAiLoading(true);
    setMatchResult(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const workersData = JSON.stringify(workers.map(w => ({ name: w.name, role: w.role, dept: w.department, rating: w.rating, status: w.status })));
      
      const prompt = `
        As an expert Resource Manager, analyze this project requirement: "${projectDescription}".
        
        Available Workers List: ${workersData}
        
        Task:
        1. Identify the top 3 workers from the list who are best suited for this project.
        2. Prioritize 'Active' workers with high ratings matching the required skills.
        3. Provide a brief bulleted list explaining why each was chosen (skills + experience).
        
        If no one is suitable, state that clearly.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      setMatchResult(response.text);
    } catch (e) {
      setMatchResult("Error finding matches. Please try again.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // --- SUB-COMPONENTS ---

  const SidebarItem = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
    <button 
      onClick={() => setActiveTab(id as any)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === id ? 'bg-brand-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-serif font-bold tracking-tight">OAMCO <span className="text-brand-500">Admin</span></h1>
          <p className="text-xs text-gray-500 mt-1">Manpower Management v2.0</p>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <SidebarItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem id="workers" icon={Users} label="Workforce CRM" />
          <SidebarItem id="attendance" icon={Clock} label="Attendance" />
          <SidebarItem id="billing" icon={Receipt} label="Billing & Finance" />
          <div className="pt-8 pb-2">
            <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">System</p>
          </div>
          <SidebarItem id="settings" icon={Settings} label="Settings" />
        </nav>
        <div className="p-4 border-t border-gray-800">
          <button onClick={onLogout} className="flex items-center space-x-3 text-red-400 hover:text-red-300 transition px-4 py-2">
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        
        {/* Header */}
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-xl font-bold text-gray-800 capitalize">{activeTab} Overview</h2>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center font-bold">A</div>
            <span className="text-sm font-medium text-gray-600">Admin User</span>
          </div>
        </header>

        <div className="p-8">
          
          {/* DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-brand-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Total Workforce</p>
                      <h3 className="text-3xl font-bold text-gray-900">{workers.length}</h3>
                    </div>
                    <Users className="text-brand-500 opacity-20" size={32} />
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Active on Site</p>
                      <h3 className="text-3xl font-bold text-gray-900">{workers.filter(w => w.status === 'Active').length}</h3>
                    </div>
                    <CheckCircle className="text-green-500 opacity-20" size={32} />
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Pending Invoices</p>
                      <h3 className="text-3xl font-bold text-gray-900">{invoices.filter(i => i.status === 'Pending').length}</h3>
                    </div>
                    <FileText className="text-yellow-500 opacity-20" size={32} />
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-purple-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Monthly Revenue</p>
                      <h3 className="text-3xl font-bold text-gray-900">SAR 480k</h3>
                    </div>
                    <Wallet className="text-purple-500 opacity-20" size={32} />
                  </div>
                </div>
              </div>

              {/* AI Insight Widget */}
              <div className="bg-gradient-to-r from-brand-900 to-brand-700 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <BrainCircuit className="text-brand-300" />
                    <h3 className="font-bold text-lg">OAMCO AI Operations Insight</h3>
                  </div>
                  <p className="text-brand-100 text-lg leading-relaxed max-w-3xl min-h-[60px]">
                    {aiInsight || "Click the button below to generate a real-time analysis of your workforce and financial health using Google Gemini AI."}
                  </p>
                  <button 
                    onClick={generateDailyInsight} 
                    disabled={isAiLoading}
                    className="mt-6 px-6 py-2 bg-white text-brand-900 font-bold rounded-lg hover:bg-brand-50 transition flex items-center gap-2 disabled:opacity-50"
                  >
                    {isAiLoading ? <span className="animate-spin">⌛</span> : <Sparkles size={16} />}
                    Generate Daily Report
                  </button>
                </div>
                {/* Decorative BG */}
                <div className="absolute right-0 top-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
              </div>

              {/* Recent Activity Table */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h3 className="font-bold text-gray-800">Recent Workforce Activity</h3>
                </div>
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500 font-medium">
                    <tr>
                      <th className="px-6 py-3">Worker</th>
                      <th className="px-6 py-3">Action</th>
                      <th className="px-6 py-3">Time</th>
                      <th className="px-6 py-3">Site</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="px-6 py-3 font-medium text-gray-900">Ahmed Al-Sayed</td>
                      <td className="px-6 py-3 text-green-600">Check In</td>
                      <td className="px-6 py-3">06:45 AM</td>
                      <td className="px-6 py-3">Makkah Clock Tower</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-3 font-medium text-gray-900">John Doe</td>
                      <td className="px-6 py-3 text-green-600">Check In</td>
                      <td className="px-6 py-3">07:00 AM</td>
                      <td className="px-6 py-3">Jeddah Airport Exp.</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-3 font-medium text-gray-900">Muhammad Khan</td>
                      <td className="px-6 py-3 text-orange-500">Leave Request</td>
                      <td className="px-6 py-3">Yesterday</td>
                      <td className="px-6 py-3">N/A</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* WORKERS CRM */}
          {activeTab === 'workers' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input type="text" placeholder="Search workers..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-brand-500" />
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={() => { setIsMatchModalOpen(true); setMatchResult(null); setProjectDescription(""); }}
                    className="bg-brand-100 text-brand-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-200 transition border border-brand-200"
                  >
                    <Sparkles size={18} /> Smart Match
                  </button>
                  <button className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700">
                    <Plus size={18} /> Add Worker
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {workers.map((worker) => (
                  <div key={worker.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 font-bold text-lg">
                          {worker.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{worker.name}</h3>
                          <p className="text-sm text-gray-500">{worker.role}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        worker.status === 'Active' ? 'bg-green-100 text-green-700' : 
                        worker.status === 'On Leave' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {worker.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-6 flex-1">
                      <div className="flex justify-between"><span>Assigned To:</span> <span className="font-medium text-brand-600 truncate max-w-[120px]" title={worker.assignedTo}>{worker.assignedTo}</span></div>
                      <div className="flex justify-between"><span>Rate:</span> <span className="font-medium text-gray-900">SAR {worker.hourlyRate}/hr</span></div>
                      <div className="flex justify-between"><span>Performance:</span> <span className="font-medium text-gray-900 flex items-center gap-1">{worker.rating} ⭐</span></div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <button 
                        onClick={() => analyzeWorkerProfile(worker)}
                        className="w-full py-2 bg-brand-50 text-brand-700 font-medium rounded-lg hover:bg-brand-100 flex items-center justify-center gap-2"
                      >
                        <Sparkles size={16} /> AI Profile Analysis
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ATTENDANCE */}
          {activeTab === 'attendance' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
              <Calendar size={48} className="mx-auto text-brand-300 mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Attendance System</h3>
              <p className="text-gray-600 mb-6">Real-time tracking linked to site biometrics.</p>
              <div className="max-w-2xl mx-auto bg-gray-50 p-6 rounded-lg text-left">
                <h4 className="font-bold mb-4 flex items-center gap-2"><BrainCircuit className="text-brand-500"/> AI Anomaly Detection</h4>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <AlertCircle size={16} className="text-yellow-500 mt-0.5" />
                    <span>Worker <strong>Raju Sharma</strong> has been late 3 times this week (Avg delay: 15 mins). Suggest reviewing transport route.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle size={16} className="text-green-500 mt-0.5" />
                    <span>Electrical Department has 100% attendance for 14 consecutive days.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* BILLING */}
          {activeTab === 'billing' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-900 text-white font-medium">
                    <tr>
                      <th className="px-6 py-4">Invoice ID</th>
                      <th className="px-6 py-4">Client</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {invoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-mono text-gray-600">{inv.id}</td>
                        <td className="px-6 py-4 font-medium">{inv.client}</td>
                        <td className="px-6 py-4">{inv.date}</td>
                        <td className="px-6 py-4 font-bold">SAR {inv.amount.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            inv.status === 'Paid' ? 'bg-green-100 text-green-700' : 
                            inv.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button 
                            onClick={() => generateCollectionEmail(inv)}
                            className="text-brand-600 hover:text-brand-800 font-medium text-xs flex items-center gap-1"
                          >
                            <Sparkles size={12} /> AI Email Draft
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* AI Modal/Overlay (General) */}
      {(generatedContent || (isAiLoading && !isMatchModalOpen)) && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 relative animate-fade-in">
            <button 
              onClick={() => { setGeneratedContent(null); setIsAiLoading(false); }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <XCircle size={24} />
            </button>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
                <Sparkles size={20} />
              </div>
              <h3 className="text-xl font-bold text-gray-900">AI Assistant Response</h3>
            </div>

            {isAiLoading ? (
              <div className="py-12 flex flex-col items-center justify-center text-gray-500">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600 mb-4"></div>
                <p>Generating intelligent insights...</p>
              </div>
            ) : (
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 text-gray-700 leading-relaxed whitespace-pre-line">
                {generatedContent}
              </div>
            )}

            {!isAiLoading && (
              <div className="mt-6 flex justify-end gap-3">
                <button 
                  onClick={() => { setGeneratedContent(null); }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 flex items-center gap-2">
                  <FileText size={16} /> Copy to Clipboard
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI Smart Match Modal */}
      {isMatchModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 relative animate-fade-in flex flex-col max-h-[90vh]">
            <button 
              onClick={() => { setIsMatchModalOpen(false); }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <XCircle size={24} />
            </button>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-brand-200">
                <Briefcase size={20} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">AI Project Matching</h3>
                <p className="text-xs text-gray-500">Find the perfect workers for your project needs</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <label className="block text-sm font-bold text-gray-700">Project Requirements</label>
              <textarea 
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition text-gray-700 text-sm"
                rows={3}
                placeholder="E.g., We need 2 highly rated electricians for a rush industrial project starting tomorrow..."
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
              ></textarea>
              <button 
                onClick={findBestMatch}
                disabled={isAiLoading || !projectDescription.trim()}
                className="w-full py-3 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-700 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAiLoading ? <span className="animate-spin">⌛</span> : <Sparkles size={18} />}
                {isAiLoading ? "Analyzing Workforce..." : "Find Best Candidates"}
              </button>
            </div>

            {matchResult && (
              <div className="flex-1 overflow-y-auto border-t border-gray-100 pt-4">
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" /> Recommended Matches
                </h4>
                <div className="bg-brand-50 p-5 rounded-xl text-sm text-gray-700 whitespace-pre-line border border-brand-100 leading-relaxed">
                  {matchResult}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};