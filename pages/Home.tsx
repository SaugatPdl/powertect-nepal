
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TRANSLATIONS, SERVICES, PROJECTS } from '../constants';
import { Language } from '../types';

const Home: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [counts, setCounts] = useState({ projects: 0, engineers: 0, provinces: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts(prev => ({
        projects: Math.min(prev.projects + 2, 100),
        engineers: Math.min(prev.engineers + 1, 50),
        provinces: Math.min(prev.provinces + 1, 7)
      }));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-navy">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/engineering/1920/1080" 
            alt="Engineering Site" 
            className="w-full h-full object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {t.heroTitle}
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed border-l-4 border-golden pl-6">
              {t.heroSub}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/portfolio" className="bg-olive hover:bg-olive/90 text-white px-8 py-4 rounded-md font-bold text-lg shadow-xl transform transition hover:-translate-y-1">
                {t.viewProjects}
              </Link>
              <Link to="/contact" className="bg-transparent border-2 border-golden text-golden hover:bg-golden hover:text-navy px-8 py-4 rounded-md font-bold text-lg transition-all">
                {t.letsTalk}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 -mt-10 relative z-20 shadow-2xl rounded-t-3xl md:mx-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 border-r border-gray-100 last:border-0">
              <div className="text-5xl font-bold text-navy mb-2">{counts.projects}+</div>
              <div className="text-olive font-semibold uppercase tracking-wider">{t.statsProjects}</div>
            </div>
            <div className="text-center p-8 border-r border-gray-100 last:border-0">
              <div className="text-5xl font-bold text-navy mb-2">{counts.engineers}+</div>
              <div className="text-olive font-semibold uppercase tracking-wider">{t.statsEngineers}</div>
            </div>
            <div className="text-center p-8 last:border-0">
              <div className="text-5xl font-bold text-navy mb-2">{counts.provinces}+</div>
              <div className="text-olive font-semibold uppercase tracking-wider">{t.statsProvinces}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-olive uppercase tracking-[0.3em] mb-4">What We Do</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-navy">Core Engineering Services</h3>
            <div className="w-20 h-1.5 bg-golden mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="bg-white p-10 rounded-xl shadow-sm border-b-4 border-transparent hover:border-olive hover:shadow-xl transition-all group">
                <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-olive transition-colors">
                  <span className="text-olive group-hover:text-white text-3xl">⚙️</span>
                </div>
                <h4 className="text-xl font-bold mb-4 text-navy">{service.title}</h4>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Link to="/services" className="text-olive font-bold hover:text-navy flex items-center gap-2">
                  Learn More <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="relative">
                <img 
                  src={PROJECTS[0].imageUrl} 
                  alt="Featured Project" 
                  className="rounded-2xl shadow-2xl relative z-10"
                />
                <div className="absolute -top-6 -left-6 w-full h-full bg-golden/20 rounded-2xl z-0"></div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-sm font-bold text-olive uppercase tracking-[0.2em] mb-4">Featured Success</h2>
              <h3 className="text-4xl font-bold text-navy mb-6">{PROJECTS[0].title}</h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                As one of our most critical infrastructure completions, this substation design project 
                showcases our technical ability to handle complex grid synchronization challenges 
                for the Nepal Electricity Authority.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="border-l-4 border-olive pl-4">
                  <div className="text-sm text-gray-500">Client</div>
                  <div className="font-bold">{PROJECTS[0].client}</div>
                </div>
                <div className="border-l-4 border-olive pl-4">
                  <div className="text-sm text-gray-500">Location</div>
                  <div className="font-bold">{PROJECTS[0].location}</div>
                </div>
              </div>
              <Link to={`/portfolio`} className="inline-block bg-navy text-white px-8 py-3 rounded hover:bg-navy/90 transition-all font-bold">
                View Full Case Study
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-6xl text-golden/30 font-serif leading-none block mb-6">“</span>
            <p className="text-2xl md:text-3xl italic leading-relaxed mb-10">
              Powertect Nepal's expertise in substation automation was instrumental for our 
              132kV grid expansion. Their attention to safety protocols and local 
              topography is unmatched in the Nepalese market.
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-600"></div>
              <div className="text-left">
                <div className="font-bold text-xl">Director of Distribution</div>
                <div className="text-golden">Nepal Electricity Authority (NEA)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-olive text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Power Your Next Project?</h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Join the list of successful government and private entities we've supported across Nepal.
          </p>
          <Link to="/contact" className="bg-navy hover:bg-navy/90 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl transition-all">
            Start a Conversation Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
