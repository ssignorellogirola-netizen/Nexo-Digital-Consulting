import React, { useState, useEffect } from 'react';
import { Layers, Menu, X, PhoneCall } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'El Problema', href: '#problema' },
    { label: 'Diagnóstico', href: '#diagnostico' },
    { label: 'Metodología', href: '#metodologia' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="header-nexo"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-petroleo-deep/95 backdrop-blur-md shadow-lg border-b border-gris-oscuro/25 py-3.5'
          : 'bg-petroleo-deep/90 backdrop-blur-sm border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <a
          href="#inicio"
          onClick={(e) => handleNavClick(e, '#inicio')}
          className="flex items-center gap-3 group"
        >
          <div className="w-8 h-8 bg-electric-blue rounded-md flex items-center justify-center font-bold text-white transition-all duration-300 group-hover:bg-industrial-orange">
            <Layers className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-white transition-colors">
            Nexo <span className="font-light text-slate-300 italic">Digital Consulting</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-xs font-semibold uppercase tracking-widest transition-all duration-200 relative py-1 hover:text-industrial-orange ${
                  isActive ? 'text-industrial-orange font-bold' : 'text-slate-200'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-industrial-orange" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Button - Conversion Focused with Grid-motif */}
        <div className="hidden md:block">
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, '#inicio')}
            className="flex items-center gap-2 bg-electric-blue hover:bg-electric-blue/90 text-white text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded hover:shadow-lg hover:shadow-electric-blue/20 transition-all duration-205"
          >
            <PhoneCall className="w-3.5 h-3.5 text-white" />
            Agenda Reunión
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded text-slate-200 hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Abrir menú"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-petroleo-deep border-b border-gris-oscuro/40 min-h-screen z-40 transition-all duration-300">
          <nav className="flex flex-col gap-5 p-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-sm font-mono uppercase tracking-widest border-b border-white/5 pb-3 transition-colors ${
                    isActive ? 'text-industrial-orange pl-2' : 'text-slate-300'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#inicio"
              onClick={(e) => handleNavClick(e, '#inicio')}
              className="mt-4 flex items-center justify-center gap-2 bg-industrial-orange hover:bg-industrial-orange/90 text-white py-3 rounded font-mono text-xs uppercase tracking-widest transition-all duration-200"
            >
              <PhoneCall className="w-4 h-4" />
              Reservá Primera Sesión Gratis
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
