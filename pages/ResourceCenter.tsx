
import React from 'react';
import { Language } from '../types';

const ResourceCenter: React.FC<{ lang: Language }> = ({ lang }) => {
  const resources = [
    { title: 'Substation Design Guidelines 2081', size: '4.2 MB', type: 'PDF' },
    { title: 'Industrial Energy Audit Template', size: '1.1 MB', type: 'XLSX' },
    { title: 'NEA Regulatory Standards Handbook', size: '12.8 MB', type: 'PDF' },
    { title: 'Solar PV Feasibility Checklist', size: '0.8 MB', type: 'PDF' }
  ];

  return (
    <div className="animate-in fade-in duration-700">
      <section className="bg-navy py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Resource Center</h1>
          <p className="text-xl text-gray-400">Download technical documentation and planning resources.</p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((res, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-golden flex flex-col items-center text-center">
              <div className="text-5xl mb-4">{res.type === 'PDF' ? '📄' : '📊'}</div>
              <h3 className="font-bold text-navy mb-2 line-clamp-2 h-12">{res.title}</h3>
              <p className="text-xs text-gray-400 mb-6 uppercase tracking-widest">{res.type} • {res.size}</p>
              <button className="w-full bg-gray-100 hover:bg-olive hover:text-white py-3 rounded-lg font-bold text-sm transition-all">
                Download Now
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ResourceCenter;
