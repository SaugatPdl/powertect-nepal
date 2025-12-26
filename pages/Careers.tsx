
import React from 'react';
import { Language } from '../types';

const Careers: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="animate-in fade-in duration-700">
      <section className="bg-navy py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Build Your Future at Powertect</h1>
          <p className="text-xl text-gray-400">Join a team of elite engineers shaping Nepal's power landscape.</p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-xl font-bold text-navy">Senior Electrical Engineer</h3>
              <p className="text-olive font-medium">Power Distribution • Full-time • Kathmandu</p>
            </div>
            <button className="bg-navy text-white px-6 py-3 rounded-lg font-bold">Apply Now</button>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-xl font-bold text-navy">Solar PV Systems Specialist</h3>
              <p className="text-olive font-medium">Renewables • Full-time • Nepalgunj</p>
            </div>
            <button className="bg-navy text-white px-6 py-3 rounded-lg font-bold">Apply Now</button>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 opacity-60 grayscale cursor-not-allowed">
            <div>
              <h3 className="text-xl font-bold text-navy underline decoration-golden">Project Manager (Micro-Hydro)</h3>
              <p className="text-olive font-medium">Operations • Closed</p>
            </div>
            <button disabled className="bg-gray-200 text-gray-500 px-6 py-3 rounded-lg font-bold">Position Filled</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
