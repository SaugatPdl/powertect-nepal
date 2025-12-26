
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { TRANSLATIONS, SERVICES, PROJECTS, TEAM, BLOG_POSTS } from './constants';
import { Language } from './types';

// Page Components
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Company from './pages/Company';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import ClientPortal from './pages/ClientPortal';
import ResourceCenter from './pages/ResourceCenter';

// Header Component
const Header: React.FC<{ lang: Language; setLang: (l: Language) => void }> = ({ lang, setLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-50 bg-navy text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4">
          <div className="relative flex items-center justify-center">
            {/* Increased height to h-16 (64px) */}
            <img 
              src="./logo.png" 
              alt="Powertect Nepal" 
              className="h-16 w-auto object-contain block relative z-10"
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
            <div 
              className="fallback-logo w-12 h-12 bg-golden rounded-full flex items-center justify-center font-bold text-navy text-2xl shadow-inner" 
            >
              P
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl leading-none tracking-tight">POWERTECT</span>
            <span className="text-[11px] text-golden tracking-[0.25em] uppercase font-bold mt-1">Nepal</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link to="/" className="text-sm font-semibold hover:text-golden transition-colors uppercase tracking-wider">{t.navHome}</Link>
          <Link to="/about" className="text-sm font-semibold hover:text-golden transition-colors uppercase tracking-wider">{t.navAbout}</Link>
          <Link to="/services" className="text-sm font-semibold hover:text-golden transition-colors uppercase tracking-wider">{t.navServices}</Link>
          <Link to="/portfolio" className="text-sm font-semibold hover:text-golden transition-colors uppercase tracking-wider">{t.navPortfolio}</Link>
          <Link to="/company" className="text-sm font-semibold hover:text-golden transition-colors uppercase tracking-wider">{t.navCompany}</Link>
          <Link to="/blog" className="text-sm font-semibold hover:text-golden transition-colors uppercase tracking-wider">{t.navBlog}</Link>
          <Link to="/contact" className="text-sm font-semibold hover:text-golden transition-colors uppercase tracking-wider">{t.navContact}</Link>
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <button 
            onClick={() => setLang(lang === 'EN' ? 'NE' : 'EN')}
            className="text-[11px] border border-white/30 px-3 py-1.5 rounded hover:border-golden hover:text-golden transition-all font-bold"
          >
            {lang === 'EN' ? 'नेपाली' : 'ENGLISH'}
          </button>
          <Link to="/contact" className="bg-olive hover:bg-golden hover:text-navy px-6 py-2.5 rounded font-bold text-sm transition-all shadow-md">
            {t.letsTalk}
          </Link>
        </div>

        <button className="lg:hidden text-2xl p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-navy border-t border-white/10 p-6 space-y-4 animate-in fade-in slide-in-from-top-4">
          <Link to="/" className="block py-2 font-semibold text-lg" onClick={() => setIsOpen(false)}>{t.navHome}</Link>
          <Link to="/about" className="block py-2 font-semibold text-lg" onClick={() => setIsOpen(false)}>{t.navAbout}</Link>
          <Link to="/services" className="block py-2 font-semibold text-lg" onClick={() => setIsOpen(false)}>{t.navServices}</Link>
          <Link to="/portfolio" className="block py-2 font-semibold text-lg" onClick={() => setIsOpen(false)}>{t.navPortfolio}</Link>
          <Link to="/company" className="block py-2 font-semibold text-lg" onClick={() => setIsOpen(false)}>{t.navCompany}</Link>
          <Link to="/blog" className="block py-2 font-semibold text-lg" onClick={() => setIsOpen(false)}>{t.navBlog}</Link>
          <Link to="/contact" className="block py-2 font-bold text-golden text-lg" onClick={() => setIsOpen(false)}>{t.navContact}</Link>
          <div className="flex gap-4 pt-6 border-t border-white/10">
            <button 
              onClick={() => { setLang(lang === 'EN' ? 'NE' : 'EN'); setIsOpen(false); }}
              className="text-sm border border-white/30 px-4 py-2 rounded font-bold"
            >
              {lang === 'EN' ? 'नेपाली' : 'English'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

// Footer Component
const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white py-20 border-t-4 border-golden">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-4 mb-8">
            {/* Increased footer logo height to h-16 (64px) */}
            <img 
              src="./logo.png" 
              alt="Powertect Logo" 
              className="h-16 w-auto object-contain"
              onLoad={(e) => {
                (e.target as HTMLImageElement).style.display = 'block';
              }}
              onError={(e) => (e.target as HTMLImageElement).style.display = 'none'}
            />
            <span className="font-bold text-2xl uppercase tracking-tighter">Powertect Nepal</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Pioneering technical excellence in Nepal's energy sector since 2078 BS. Leading the nation towards sustainable power self-sufficiency.
          </p>
          <div className="flex gap-5">
            <a href="#" className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center hover:bg-olive transition-all group">
              <span className="sr-only">LinkedIn</span>
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="#" className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center hover:bg-olive transition-all group">
              <span className="sr-only">Facebook</span>
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.778h-2.955v-3.427h2.955v-2.527c0-2.928 1.788-4.522 4.398-4.522 1.251 0 2.327.093 2.639.135v3.061h-1.811c-1.42 0-1.696.675-1.696 1.666v2.187h3.39l-.441 3.427h-2.949v8.778h6.128c.731 0 1.325-.593 1.325-1.325v-21.351c0-.732-.594-1.325-1.325-1.325z"/></svg>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-8 text-golden uppercase tracking-widest text-xs border-b border-white/10 pb-3">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link to="/services" className="hover:text-white transition-colors flex items-center gap-2"><span>→</span> Services</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors flex items-center gap-2"><span>→</span> Blog & Insights</Link></li>
            <li><Link to="/company" className="hover:text-white transition-colors flex items-center gap-2"><span>→</span> Careers</Link></li>
            <li><Link to="/resource-center" className="hover:text-white transition-colors flex items-center gap-2"><span>→</span> Technical Resources</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-8 text-golden uppercase tracking-widest text-xs border-b border-white/10 pb-3">Contact Us</h4>
          <ul className="space-y-5 text-gray-400 text-sm">
            <li className="flex gap-4">
              <span className="text-golden text-xl leading-none">📍</span>
              <span>Koteshwor-32, Kathmandu, Nepal</span>
            </li>
            <li className="flex gap-4">
              <span className="text-golden text-xl leading-none">📞</span>
              <span>+977 1 4XXXXXX</span>
            </li>
            <li className="flex gap-4">
              <span className="text-golden text-xl leading-none">✉️</span>
              <span className="break-all">info@powertectnepal.com.np</span>
            </li>
          </ul>
        </div>
        <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
          <h4 className="font-bold mb-5 text-golden uppercase tracking-widest text-xs">Client Login</h4>
          <p className="text-xs text-gray-400 mb-6">Access project data and engineering reports securely.</p>
          <Link to="/portal" className="inline-block w-full text-center bg-golden text-navy font-bold text-sm px-4 py-3 rounded hover:bg-white transition-all">
            Secure Portal Login
          </Link>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] text-gray-500 uppercase tracking-widest">
        <p>Copyright © 2025 Powertect Nepal Pvt. Ltd. | All Rights Reserved</p>
        <p>Designed by <a href="https://github.com/saugatpdl" target="_blank" rel="noopener noreferrer" className="hover:text-golden transition-colors decoration-golden/50 underline-offset-4 hover:underline">Saugat Paudel</a></p>
      </div>
    </footer>
  );
};

// Main App Component
const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('EN');

  // Scroll to top on route change
  const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);
    return null;
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header lang={lang} setLang={setLang} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/about" element={<About lang={lang} />} />
            <Route path="/services" element={<Services lang={lang} />} />
            <Route path="/portfolio" element={<Portfolio lang={lang} />} />
            <Route path="/company" element={<Company lang={lang} />} />
            <Route path="/blog" element={<Blog lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
            <Route path="/careers" element={<Careers lang={lang} />} />
            <Route path="/portal" element={<ClientPortal lang={lang} />} />
            <Route path="/resource-center" element={<ResourceCenter lang={lang} />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
