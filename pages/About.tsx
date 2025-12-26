
import React from 'react';
import { Language } from '../types';

const About: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <section className="bg-navy py-20 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">The Foundation of Excellence</h1>
          <p className="text-xl text-gray-300 max-w-2xl border-l-4 border-golden pl-6">
            Establishing standards for Nepalese engineering and infrastructure since 2078 BS.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-golden/10 skew-x-12 translate-x-20"></div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-sm font-bold text-olive uppercase tracking-widest mb-4">Our Journey</h2>
            <h3 className="text-3xl font-bold text-navy mb-8">Pioneering Progress Since 2078 BS</h3>
            <div className="prose prose-lg text-gray-600 space-y-6">
              <p>
                Powertect Nepal was founded with a clear vision: to bridge the gap between technical potential 
                and infrastructure reality in Nepal. Starting in 2078 BS, we recognized that as our nation 
                moves toward surplus energy generation, the challenge shifts to efficient distribution 
                and industrial utilization.
              </p>
              <p>
                From our first rural micro-hydro consultancy to large-scale grid designs for the central government, 
                we have maintained a core focus on Technical Integrity and Safety.
              </p>
              <p>
                Today, with a team of over 50 expert engineers across various disciplines, we stand as a 
                leading consultancy and EPC partner for Nepal's most critical power projects.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/seed/abt1/400/500" className="rounded-xl shadow-lg mt-8" alt="Team" />
            <img src="https://picsum.photos/seed/abt2/400/500" className="rounded-xl shadow-lg" alt="Site" />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-navy p-12 text-white rounded-2xl shadow-xl transform transition hover:-translate-y-2">
              <div className="text-golden text-4xl mb-6">🎯</div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                To provide world-class engineering consultancy and power solutions that empower 
                Nepalese industries and communities through technical excellence, reliability, 
                and sustainable practices.
              </p>
            </div>
            <div className="bg-olive p-12 text-white rounded-2xl shadow-xl transform transition hover:-translate-y-2">
              <div className="text-golden text-4xl mb-6">🔭</div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-white/80 text-lg leading-relaxed">
                To lead Nepal toward complete energy self-sufficiency and industrial modernization 
                through innovative engineering that sets the benchmark for the entire South Asian region.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy">Our Core Values</h2>
            <div className="w-16 h-1 bg-golden mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gray-50 rounded-xl">
              <div className="text-navy text-4xl mb-4">🛡️</div>
              <h4 className="text-xl font-bold mb-3">Technical Integrity</h4>
              <p className="text-gray-600">No compromises on engineering standards or data accuracy.</p>
            </div>
            <div className="text-center p-8 bg-gray-50 rounded-xl border-t-4 border-olive">
              <div className="text-navy text-4xl mb-4">👷</div>
              <h4 className="text-xl font-bold mb-3">Safety First</h4>
              <p className="text-gray-600">Zero-accident philosophy across all field and office operations.</p>
            </div>
            <div className="text-center p-8 bg-gray-50 rounded-xl">
              <div className="text-navy text-4xl mb-4">💡</div>
              <h4 className="text-xl font-bold mb-3">Sustainable Innovation</h4>
              <p className="text-gray-600">Designing for today with the environment of tomorrow in mind.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-around gap-12 opacity-50 grayscale">
            {['ISO 9001:2015', 'NEA Licensed', 'DoE Certified', 'IPPAN Member'].map(cert => (
              <div key={cert} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-navy rounded-full mb-3 flex items-center justify-center font-bold text-white text-xs text-center px-1">CERTIFIED</div>
                <span className="font-bold text-navy text-sm uppercase tracking-widest">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
