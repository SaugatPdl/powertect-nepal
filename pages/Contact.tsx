
import React, { useState } from 'react';
import { Language } from '../types';

const Contact: React.FC<{ lang: Language }> = ({ lang }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="animate-in fade-in duration-700">
      {/* Map Section - Replace the Google Maps URL below with your actual location link */}
      <section className="h-[400px] w-full bg-gray-200 relative grayscale hover:grayscale-0 transition-all duration-500">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113032.22728271168!2d85.31232975!3d27.7088466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307ba3ad%3A0x84e8b7d1ad5f30e4!2sKathmandu!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp" 
          className="w-full h-full border-0" 
          allowFullScreen={true} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-8 py-5 rounded-2xl shadow-2xl border-t-4 border-navy z-10 text-center pointer-events-none">
          <div className="font-bold text-navy text-lg">Powertect Nepal HQ</div>
          <div className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1 font-bold">Koteshwor-32, Kathmandu</div>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <h1 className="text-4xl font-bold text-navy mb-8 leading-tight">Let’s Talk Technical Excellence</h1>
            <p className="text-lg text-gray-600 mb-12 border-l-4 border-golden pl-6">
              Our engineering team is ready to discuss your infrastructure challenges. 
              Fill out the form or reach us directly via the details below.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl text-olive shadow-sm">📍</div>
                <div>
                  <h4 className="font-bold text-navy uppercase tracking-widest text-xs mb-1">Office Address</h4>
                  <p className="text-gray-600 font-medium">Powertect House, Koteshwor-32,<br />Kathmandu 44600, Nepal</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl text-olive shadow-sm">📞</div>
                <div>
                  <h4 className="font-bold text-navy uppercase tracking-widest text-xs mb-1">Direct Lines</h4>
                  <p className="text-gray-600 font-medium">+977 1 4XXXXXX<br />+977 98XXXXXXX</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl text-olive shadow-sm">✉️</div>
                <div>
                  <h4 className="font-bold text-navy uppercase tracking-widest text-xs mb-1">Email Queries</h4>
                  <p className="text-gray-600 font-medium break-all underline decoration-golden/30">info@powertectnepal.com.np</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl text-olive shadow-sm">⏰</div>
                <div>
                  <h4 className="font-bold text-navy uppercase tracking-widest text-xs mb-1">Working Hours</h4>
                  <p className="text-gray-600 font-medium">Sunday - Friday: 09:00 - 18:00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="bg-white p-10 md:p-14 rounded-[2rem] shadow-2xl border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-olive/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              
              {submitted ? (
                <div className="text-center py-20 animate-in zoom-in duration-500 relative z-10">
                  <div className="w-24 h-24 bg-olive/10 text-olive rounded-full flex items-center justify-center text-5xl mx-auto mb-8">✓</div>
                  <h3 className="text-3xl font-bold text-navy mb-4">Message Transmitted</h3>
                  <p className="text-gray-600 max-w-sm mx-auto">Our engineering desk has received your inquiry. We typically respond within one business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Full Name</label>
                      <input required type="text" className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-olive transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Organization / Company</label>
                      <input required type="text" className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-olive transition-all" placeholder="Company Name" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Nature of Inquiry</label>
                    <select className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-olive transition-all appearance-none cursor-pointer">
                      <option>General Engineering Query</option>
                      <option>Substation & Grid Design</option>
                      <option>Solar & Renewable Solutions</option>
                      <option>Energy Safety Audit</option>
                      <option>EPC / Turnkey Projects</option>
                      <option>Maintenance Contracts</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Message Detail</label>
                    <textarea required rows={4} className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-olive transition-all resize-none" placeholder="Describe your technical requirements..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-olive hover:bg-navy text-white font-bold py-5 rounded-2xl transition-all shadow-xl transform hover:-translate-y-1 active:scale-95 uppercase tracking-widest text-sm">
                    Submit Project Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
