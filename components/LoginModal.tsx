import React, { useState } from 'react';
import { X, Lock, Building2, UserCog } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (type: 'admin' | 'client', username: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [role, setRole] = useState<'admin' | 'client'>('client');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock Authentication Logic
    if (role === 'admin') {
      if (username === 'admin' && password === '123') {
        onLogin('admin', 'Admin User');
      } else {
        setError('Invalid Admin credentials');
      }
    } else {
      if (username === 'abdullah' && password === '123') {
        onLogin('client', 'Abdullah Construction');
      } else if (username === 'client' && password === '123') {
        onLogin('client', 'Demo Client');
      } else {
        setError('Invalid Client credentials (Try: abdullah / 123)');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-serif font-bold text-gray-900">OAMCO Portal</h2>
            <p className="text-gray-500 text-sm mt-1">Secure Access Gateway</p>
          </div>

          {/* Role Toggle */}
          <div className="flex bg-gray-100 p-1 rounded-lg mb-8">
            <button 
              onClick={() => { setRole('client'); setError(''); }}
              className={`flex-1 flex items-center justify-center py-2 rounded-md text-sm font-bold transition-all ${
                role === 'client' ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Building2 size={16} className="mr-2" /> Client Partner
            </button>
            <button 
              onClick={() => { setRole('admin'); setError(''); }}
              className={`flex-1 flex items-center justify-center py-2 rounded-md text-sm font-bold transition-all ${
                role === 'admin' ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <UserCog size={16} className="mr-2" /> OAMCO Staff
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition"
                placeholder={role === 'admin' ? 'admin' : 'abdullah'}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition"
                placeholder="123"
              />
            </div>

            {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}

            <button 
              type="submit" 
              className="w-full bg-brand-600 text-white font-bold py-3 rounded-lg hover:bg-brand-700 transition duration-300 shadow-md flex items-center justify-center gap-2"
            >
              <Lock size={18} /> {role === 'client' ? 'Access Client Dashboard' : 'Access Admin Panel'}
            </button>
          </form>
        </div>
        
        <div className="bg-gray-50 p-4 text-center text-xs text-gray-400 border-t border-gray-100">
          Protected by OAMCO Secure Systems &copy; {new Date().getFullYear()}
        </div>
      </div>
    </div>
  );
};