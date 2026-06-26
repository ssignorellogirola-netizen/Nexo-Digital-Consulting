/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import DiagnosticoSection from './components/DiagnosticoSection';
import MethodologySection from './components/MethodologySection';
import Footer from './components/Footer';
import { Calendar, PhoneCall, ChevronUp, Layers, CheckCircle } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [showPromoBar, setShowPromoBar] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // 1. Determine current active section for sticky header highlights
      const sections = ['inicio', 'problema', 'diagnostico', 'metodologia'];
      const scrollPosition = window.scrollY + 140; // offset for sticky navigation header

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }

      // 2. Control visibility of floating promo bar (show past hero section)
      const heroElement = document.getElementById('inicio');
      if (heroElement) {
        const heroHeight = heroElement.offsetHeight;
        setShowPromoBar(window.scrollY > heroHeight - 100);
        setShowScrollTop(window.scrollY > heroHeight + 200);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const headerOffset = 85;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="bg-[#F5F7F9] text-gris-oscuro min-h-screen selection:bg-[#FF7A00]/30 selection:text-white relative">
      
      {/* 1. Header with dynamic active section indicator */}
      <Header activeSection={activeSection} />

      {/* 2. Hero Section (#inicio) */}
      <HeroSection onDiagnosticScroll={(e) => handleSmoothScroll(e, '#diagnostico')} />

      {/* 3. Problem Section (#problema) */}
      <ProblemSection />

      {/* 4. Diagnostico Industrial Section (#diagnostico) */}
      <DiagnosticoSection />

      {/* 5. Methodology Section (#metodologia) */}
      <MethodologySection />

      {/* 6. Footer Block */}
      <Footer />

      {/* Interactive Floating B2B CTA conversion bar - triggers after scrolling past Hero */}
      <div
        className={`fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:max-w-md z-40 transition-all duration-500 ease-out transform ${
          showPromoBar
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-12 scale-95 pointer-events-none'
        }`}
      >
        <div className="p-4 rounded-xl bg-petroleo-deep text-white border border-white/10 shadow-2xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/5 border border-white/10 rounded-lg shrink-0">
              <Calendar className="w-5 h-5 text-industrial-orange" />
            </div>
            <div className="space-y-0.5 text-left">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-industrial-orange font-bold">Primera Reunión Sin Cargo</span>
              <p className="text-xs text-slate-200 font-medium leading-tight">
                Impulsá tu planta hacia la Industria 4.0
              </p>
            </div>
          </div>
          
          <button
            onClick={(e) => {
              e.preventDefault();
              const inputEl = document.getElementById('nombre');
              if (inputEl) {
                inputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                inputEl.focus();
              }
            }}
            className="px-3.5 py-2 bg-industrial-orange hover:bg-industrial-orange/90 text-white text-[11px] font-mono uppercase tracking-wider font-semibold rounded shadow transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <span>Reservar</span>
            <PhoneCall className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Floating Scroll to Top tool button */}
      <button
        onClick={(e) => handleSmoothScroll(e, '#inicio')}
        className={`fixed bottom-6 right-6 md:right-8 lg:right-12 z-30 p-2.5 rounded-full bg-slate-900 border border-white/10 hover:border-industrial-orange/30 text-slate-400 hover:text-white shadow-lg cursor-pointer transition-all duration-300 transform hover:-translate-y-1 ${
          showScrollTop ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'
        }`}
        aria-label="Subir al inicio"
      >
        <ChevronUp className="w-5 h-5" />
      </button>

    </div>
  );
}
