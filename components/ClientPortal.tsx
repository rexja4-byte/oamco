import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  Users, Clock, FileText, Search, LogOut, 
  UserCheck, AlertCircle, TrendingUp, Download, 
  MessageSquare, Briefcase, CalendarCheck
} from 'lucide-react';

interface ClientPortalProps {
  clientName: string;
  onLogout: () => void;
}

// --- MOCK DATA FOR CLIENT VIEW ---
// These are workers specifically assigned to "Abdullah Construction"
const CLIENT_WORKERS = [
  { id: 101, name: "Rashid Khan", role: "Steel Fixer", department: "Civil", status: "Active", checkIn: "06:45 AM", site: "Zone A" },
  { id: 102, name: "Ibrahim Ali", role: "Mason", department: "Civil", status: "Active", checkIn: "06:50 AM", site: "Zone A" },
  { id: 103, name: "John Smith", role: "Foreman", department: "Civil", status: "Active", checkIn: "06:30 AM", site: "Zone A" },
  { id: 104, name: "Kumar Patel", role: "Labor", department: "Civil", status: "Absent", checkIn: "-", site: "-" },
  { id: 105, name: "Fahad Ahmed", role: "Driver", department: "Logistics", status: "Active", checkIn: "07:00 AM", site: "Transport" },
  { id: 106, name: "Suresh R.", role: "Electrician", department: "Electrical", status: "Active", checkIn: "07:15 AM", site: "Zone B" },
  // ... Imagine 194 more workers here
];

const CLIENT_INVOICES = [
  { id: "INV-2024-001", period: "April 2024", amount: 450000, status: "Paid", items: "200 Manpower Supply" },
  { id: "INV-2024-002", period: "May 2024", amount: 450000, status: "Pending", items: "200 Manpower Supply" },
];

export const ClientPortal: React.FC<ClientPortalProps> = ({ clientName, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'my-workers' | 'invoices' | 'request'>('dashboard');
  const [requestText, setRequestText] = useState('');
  const [isAiDrafting, setIsAiDrafting] = useState(false);

  // AI Feature: Draft a request for more workers
  const handleAiDraftRequest = async () => {
    setIsAiDrafting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        You are a project manager for ${clientName}. 
        Draft a formal request message to OAMCO asking for 20 additional Electricians and 10 Plumbers for the "Makkah Expansion Project". 
        Mention that mobilization is needed by next Sunday. Tone: Professional.
      `;
      const response = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
      setRequestText(response.text);
    } catch (error) {
      setRequestText("Error generating draft. Please type manually.");
    } finally {
      setIsAiDrafting(false);
    }
  };

  const SidebarItem = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
    <button 
      onClick={() => setActiveTab(id as any)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === id ? 'bg-brand-600 text-white' : 'text-gray-500 hover:bg-brand-50 hover:text-brand-600'}`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-xl font-serif font-bold text-gray-900">Client<span className="text-brand-600">Portal</span></h1>
          <p className="text-xs text-gray-500 mt-1 truncate" title={clientName}>{clientName}</p>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <SidebarItem id="dashboard" icon={TrendingUp} label="Overview" />
          <SidebarItem id="my-workers" icon={Users} label="My Workforce" />
          <SidebarItem id="invoices" icon={FileText} label="Invoices" />
          <SidebarItem id="request" icon={MessageSquare} label="Request Manpower" />
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button onClick={onLogout} className="flex items-center space-x-3 text-red-500 hover:text-red-700 transition px-4 py-2 w-full">
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-lg font-bold text-gray-800 capitalize flex items-center gap-2">
            {activeTab === 'dashboard' ? 'Project Dashboard' : activeTab.replace('-', ' ')}
          </h2>
          <div className="flex items-center gap-4">
            <div className="text-right">
                <p className="text-sm font-bold text-gray-900">{clientName}</p>
                <p className="text-xs text-gray-500">Contract #OAM-8842</p>
            </div>
            <div className="w-10 h-10 bg-brand-100 text-brand-700 rounded-full flex items-center justify-center font-bold text-lg">
                {clientName.charAt(0)}
            </div>
          </div>
        </header>

        <div className="p-8">
            {/* DASHBOARD */}
            {activeTab === 'dashboard' && (
                <div className="space-y-8">
                    {/* Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-center mb-4">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Users size={24} /></div>
                                <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded">Active</span>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900">200</h3>
                            <p className="text-sm text-gray-500">Total Assigned Workers</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-center mb-4">
                                <div className="p-3 bg-green-50 text-green-600 rounded-lg"><CalendarCheck size={24} /></div>
                                <span className="text-xs font-bold text-gray-500">Today</span>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900">98%</h3>
                            <p className="text-sm text-gray-500">Attendance Rate</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-center mb-4">
                                <div className="p-3 bg-orange-50 text-orange-600 rounded-lg"><Briefcase size={24} /></div>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900">12,450</h3>
                            <p className="text-sm text-gray-500">Total Man-Hours (This Month)</p>
                        </div>
                    </div>

                    {/* Live Attendance Preview */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Clock size={18} className="text-brand-600"/> Today's Check-Ins
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-gray-500">
                                    <tr>
                                        <th className="px-4 py-3 rounded-l-lg">Worker Name</th>
                                        <th className="px-4 py-3">Role</th>
                                        <th className="px-4 py-3">Check-In Time</th>
                                        <th className="px-4 py-3 rounded-r-lg">Site Location</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {CLIENT_WORKERS.slice(0, 5).map(worker => (
                                        <tr key={worker.id}>
                                            <td className="px-4 py-3 font-medium text-gray-900">{worker.name}</td>
                                            <td className="px-4 py-3 text-gray-500">{worker.role}</td>
                                            <td className="px-4 py-3 text-green-600 font-mono">{worker.checkIn}</td>
                                            <td className="px-4 py-3 text-gray-500">{worker.site}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <button onClick={() => setActiveTab('my-workers')} className="mt-4 text-brand-600 text-sm font-semibold hover:underline">
                            View Full Attendance Log &rarr;
                        </button>
                    </div>
                </div>
            )}

            {/* MY WORKERS */}
            {activeTab === 'my-workers' && (
                <div className="space-y-6">
                    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input type="text" placeholder="Search your team..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-brand-500" />
                        </div>
                        <div className="text-sm text-gray-500">Showing 6 of 200 assigned workers</div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {CLIENT_WORKERS.map(worker => (
                            <div key={worker.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-bold">
                                            {worker.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">{worker.name}</h4>
                                            <p className="text-sm text-gray-500">{worker.role}</p>
                                        </div>
                                    </div>
                                    <span className={`px-2 py-1 text-xs rounded font-bold ${worker.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {worker.status}
                                    </span>
                                </div>
                                <div className="mt-auto pt-4 border-t border-gray-100 text-sm grid grid-cols-2 gap-2">
                                    <div>
                                        <span className="text-gray-400 block text-xs">Today's Entry</span>
                                        <span className="font-mono text-gray-800">{worker.checkIn}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-400 block text-xs">Department</span>
                                        <span className="text-gray-800">{worker.department}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* INVOICES */}
            {activeTab === 'invoices' && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-700 font-bold">
                            <tr>
                                <th className="px-6 py-4">Invoice #</th>
                                <th className="px-6 py-4">Billing Period</th>
                                <th className="px-6 py-4">Description</th>
                                <th className="px-6 py-4">Amount (SAR)</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Download</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {CLIENT_INVOICES.map(inv => (
                                <tr key={inv.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-mono text-brand-600">{inv.id}</td>
                                    <td className="px-6 py-4">{inv.period}</td>
                                    <td className="px-6 py-4">{inv.items}</td>
                                    <td className="px-6 py-4 font-bold">{inv.amount.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                            inv.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                        }`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button className="text-gray-400 hover:text-brand-600 transition">
                                            <Download size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* REQUEST MANPOWER */}
            {activeTab === 'request' && (
                <div className="max-w-2xl mx-auto">
                    <div className="bg-brand-600 text-white p-6 rounded-t-xl">
                        <h3 className="text-xl font-bold">Request Additional Manpower</h3>
                        <p className="text-brand-100 text-sm">Need more staff? Submit a request and we'll mobilize quickly.</p>
                    </div>
                    <div className="bg-white p-8 rounded-b-xl shadow-sm border border-gray-200 border-t-0">
                        <div className="mb-6">
                            <label className="block text-sm font-bold text-gray-700 mb-2">Message to OAMCO Operations</label>
                            <div className="relative">
                                <textarea 
                                    value={requestText}
                                    onChange={(e) => setRequestText(e.target.value)}
                                    rows={6}
                                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
                                    placeholder="e.g., We need 10 extra Masons for next week..."
                                ></textarea>
                                <button 
                                    onClick={handleAiDraftRequest}
                                    disabled={isAiDrafting}
                                    className="absolute bottom-4 right-4 text-xs bg-brand-50 text-brand-700 px-3 py-1 rounded-full border border-brand-200 hover:bg-brand-100 flex items-center gap-1 transition"
                                >
                                    {isAiDrafting ? 'Drafting...' : <><div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div> AI Draft</>}
                                </button>
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <button className="bg-brand-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-700 transition shadow-lg">
                                Submit Request
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </main>
    </div>
  );
};