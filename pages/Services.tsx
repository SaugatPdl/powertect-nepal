
import React from 'react';
import { SERVICES } from '../constants';
import { Language } from '../types';

const Services: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="animate-in fade-in duration-700">
      <section className="bg-navy py-20 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Expertise</h1>
          <p className="text-xl text-gray-400">Comprehensive power engineering solutions for a modern Nepal.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12">
            {SERVICES.map((service, index) => (
              <div 
                key={service.id} 
                className={`flex flex-col lg:flex-row gap-12 items-center bg-white p-8 md:p-12 rounded-2xl shadow-lg border-l-8 ${index % 2 === 0 ? 'border-navy' : 'border-olive'}`}
              >
                <div className={`lg:w-1/3 text-6xl text-center bg-gray-50 py-12 rounded-xl border border-gray-100`}>
                  {index === 0 ? '⚡' : index === 1 ? '☀️' : index === 2 ? '📋' : index === 3 ? '🏗️' : '🛠️'}
                </div>
                <div className="lg:w-2/3">
                  <h3 className="text-3xl font-bold text-navy mb-4">{service.title}</h3>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {service.description} We leverage state-of-the-art simulation tools and local expertise 
                    to ensure every project meets international standards while respecting regional technical constraints.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-6 h-6 bg-olive/20 rounded-full flex items-center justify-center text-olive font-bold">✓</div>
                        <span className="text-gray-700 font-medium">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-24 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12 uppercase tracking-widest text-golden">Process of Technical Excellence</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'Understanding client needs and technical constraints.' },
              { step: '02', title: 'Feasibility', desc: 'Detailed analysis and environmental impact assessment.' },
              { step: '03', title: 'Design/Build', desc: 'Precise engineering and robust implementation.' },
              { step: '04', title: 'Support', desc: '24/7 post-implementation monitoring and care.' }
            ].map(item => (
              <div key={item.step} className="relative">
                <div className="text-6xl font-bold text-white/5 absolute -top-10 left-1/2 -translate-x-1/2 select-none">{item.step}</div>
                <h4 className="text-xl font-bold mb-3 text-golden">{item.title}</h4>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
