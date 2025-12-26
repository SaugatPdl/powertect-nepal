
import React from 'react';
import { Language } from '../types';

const ClientPortal: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-navy p-12 text-center relative overflow-hidden">
          {/* Background Decorative Element */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-golden/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10">
            {/* Increased height to h-32 (128px) */}
            <img 
              src="./logo.png" 
              alt="Powertect Logo" 
              className="h-32 w-auto mx-auto mb-8 object-contain block relative z-10"
              style={{ display: 'none' }}
              onLoad={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'block';
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'none';
              }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            {/* Fallback visible while loading */}
            <div 
              className="fallback-logo w-24 h-24 bg-golden rounded-full mx-auto mb-8 flex items-center justify-center font-bold text-navy text-4xl shadow-xl" 
            >
              P
            </div>
            <h1 className="text-white text-2xl font-bold uppercase tracking-[0.2em]">Secure Portal</h1>
            <p className="text-gray-400 text-xs mt-3 font-medium uppercase tracking-widest">Client Access Only</p>
          </div>
        </div>
        
        <div className="p-10 md:p-12 space-y-8">
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2.5 px-1">Project ID / Access ID</label>
              <input 
                type="text" 
                className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-olive transition-all" 
                placeholder="PN-XXXXX-XXXX" 
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2.5 px-1">Security Encryption Key</label>
              <input 
                type="password" 
                className="w-full bg-gray-50 border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-olive transition-all" 
                placeholder="••••••••••••" 
              />
            </div>
          </div>
          
          <button className="w-full bg-navy hover:bg-olive text-white py-5 rounded-xl font-bold shadow-xl transition-all transform hover:-translate-y-1 active:scale-95 uppercase tracking-widest text-sm">
            Authorize Entry
          </button>
          
          <div className="text-center pt-4">
            <a href="#" className="text-xs text-gray-400 hover:text-navy transition-colors font-medium border-b border-transparent hover:border-navy pb-1">
              Forgot your key? Contact Administration
            </a>
          </div>
        </div>
        
        <div className="bg-gray-50 p-6 text-center border-t border-gray-100">
          <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-relaxed">
            All access is monitored and logged for security compliance.<br />
            © 2078-2025 Powertect Nepal Pvt. Ltd.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ClientPortal;
