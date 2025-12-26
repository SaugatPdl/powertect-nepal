
import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { Language } from '../types';

const Portfolio: React.FC<{ lang: Language }> = ({ lang }) => {
  const [filter, setFilter] = useState('All');
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  const categories = ['All', 'Hydro', 'Solar', 'Industrial', 'Government'];

  return (
    <div className="animate-in fade-in duration-700">
      <section className="bg-navy py-20 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Proof of Concept</h1>
          <p className="text-xl text-gray-400">Concrete examples of engineering excellence across Nepal.</p>
        </div>
      </section>

      <section className="py-16 bg-white border-b sticky top-16 z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${
                  filter === cat 
                    ? 'bg-olive text-white shadow-lg' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map(project => (
              <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 flex flex-col group">
                <div className="relative overflow-hidden h-64">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-navy text-white text-xs px-3 py-1 rounded font-bold uppercase tracking-widest">
                    {project.category}
                  </div>
                </div>
                <div className="p-8 flex-grow">
                  <div className="text-sm text-olive font-bold mb-2 uppercase tracking-wide">{project.client}</div>
                  <h3 className="text-xl font-bold text-navy mb-4">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-400 border-t pt-4">
                    📍 {project.location}, Nepal
                  </div>
                </div>
                <button className="bg-gray-50 group-hover:bg-golden w-full py-4 text-navy font-bold transition-colors">
                  View Case Study
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
