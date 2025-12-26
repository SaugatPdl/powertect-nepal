
import React from 'react';
import { TEAM } from '../constants';
import { Language } from '../types';

const Company: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="animate-in fade-in duration-700">
      <section className="bg-navy py-20 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Leadership & Legacy</h1>
          <p className="text-xl text-gray-400">The human engine behind Nepal's power transformation.</p>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy">Our Leadership Team</h2>
            <div className="w-16 h-1 bg-golden mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TEAM.map(member => (
              <div key={member.name} className="relative group overflow-hidden rounded-2xl shadow-xl">
                <img src={member.imageUrl} alt={member.name} className="w-full aspect-[4/5] object-cover transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent opacity-90"></div>
                <div className="absolute bottom-0 left-0 p-8 text-white w-full">
                  <h4 className="text-2xl font-bold mb-1">{member.name}</h4>
                  <div className="text-golden font-medium mb-4">{member.role}</div>
                  <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-0 group-hover:h-auto overflow-hidden">
                    {member.bio}
                  </p>
                  <a href={member.linkedin} className="mt-4 inline-block text-white border-b-2 border-golden font-bold py-1">LinkedIn Profile</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gray-100 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy uppercase tracking-widest">Milestones</h2>
          </div>
          <div className="relative max-w-4xl mx-auto">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-navy/10 -translate-x-1/2 hidden md:block"></div>
            
            <div className="space-y-12 relative">
              {[
                { year: '2078 BS', title: 'Powertect Foundation', desc: 'Officially registered as Powertect Nepal Pvt. Ltd. with a core team of 5 engineers.' },
                { year: '2079 BS', title: 'NEA Partnership', desc: 'Awarded first major grid design consultancy contract by Nepal Electricity Authority.' },
                { year: '2080 BS', title: 'Expansion to Solar', desc: 'Successfully implemented three industrial solar farms in the Terai region.' },
                { year: '2081 BS', title: '50-Member Team', desc: 'Crossed the milestone of 50 dedicated engineering professionals.' }
              ].map((m, idx) => (
                <div key={idx} className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="md:w-1/2 text-center md:text-left">
                    <div className={`p-8 bg-white rounded-xl shadow-lg border-b-4 border-olive ${idx % 2 === 0 ? 'md:text-right' : ''}`}>
                      <span className="inline-block bg-navy text-golden px-4 py-1 rounded-full text-sm font-bold mb-4">{m.year}</span>
                      <h4 className="text-xl font-bold text-navy mb-2">{m.title}</h4>
                      <p className="text-gray-600">{m.desc}</p>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-golden border-4 border-white shadow-lg relative z-10 hidden md:block"></div>
                  <div className="md:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Careers Preview */}
      <section className="py-24 bg-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Join the Powertect Family</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            We are always looking for passionate engineers and technical professionals to join our mission.
          </p>
          <button className="bg-golden text-navy hover:bg-white transition-all px-10 py-4 rounded-full font-bold text-lg shadow-xl">
            Explore Open Positions
          </button>
        </div>
      </section>
    </div>
  );
};

export default Company;
