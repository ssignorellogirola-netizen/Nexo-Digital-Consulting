import React from 'react';
import { FileText, Link2, Users, TrendingUp } from 'lucide-react';

export default function ProblemSection() {
  const problems = [
    {
      id: 'p1',
      number: '01',
      icon: FileText,
      title: 'Procesos que siguen siendo manuales o poco integrados.',
      description: 'Carga de datos offline, planillas que se pasan de mano en mano y reportes tardíos que retrasan las decisiones estratégicas de la planta y administración.',
      iconColor: 'text-industrial-orange bg-industrial-orange/5 border-industrial-orange/15'
    },
    {
      id: 'p2',
      number: '02',
      icon: Link2,
      title: 'Sistemas desconectados entre las distintas áreas.',
      description: 'Falta de comunicación directa entre el software de operaciones, las bases de datos locales y el ERP corporativo global, duplicando el trabajo humano.',
      iconColor: 'font-bold text-electric-blue bg-electric-blue/5 border-electric-blue/15'
    },
    {
      id: 'p3',
      number: '03',
      icon: Users,
      title: 'Equipos que trabajan sin información centralizada.',
      description: 'Líderes de operaciones y administración forzados a resolver desvíos sin una pantalla única o métricas integradas compartidas en tiempo real.',
      iconColor: 'text-gris-oscuro bg-gris-oscuro/5 border-gris-oscuro/15'
    },
    {
      id: 'p4',
      number: '04',
      icon: TrendingUp,
      title: 'Tecnología que avanza más rápido que la organización.',
      description: 'Ineficiencia derivada del uso de herramientas obsoletas y metodologías rígidas frente a las innovaciones aceleradas de la Industria 4.0.',
      iconColor: 'text-emerald-600 bg-emerald-500/5 border-emerald-500/15'
    }
  ];

  const handleScrollToForm = (e: React.MouseEvent) => {
    e.preventDefault();
    const inputEl = document.getElementById('nombre');
    if (inputEl) {
      inputEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      inputEl.focus();
    } else {
      const formEl = document.getElementById('booking-card-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <section
      id="problema"
      className="relative py-28 bg-[#FFFFFF] border-b border-slate-100 overflow-hidden font-sans"
    >
      {/* Structural layout grid/circles in background */}
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-slate-50 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-slate-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20 space-y-4 text-left">
          <div className="inline-block px-3 py-1 bg-gris-claro border border-slate-200 text-electric-blue text-xs font-mono font-bold uppercase tracking-wider rounded">
            Análisis de Diagnóstico B2B
          </div>
          
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-gris-oscuro tracking-tight leading-tight">
            ¿Tu empresa está aprovechando realmente sus datos?
          </h2>
          
          <p className="text-slate-500 text-base md:text-lg font-light leading-relaxed">
            La brecha tecnológica limita la eficiencia y el crecimiento. Identificar y mitigar estas fricciones es el primer paso hacia una ventaja competitiva sostenible.
          </p>
        </div>

        {/* 4 Pillars Card Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {problems.map((prob) => {
            const IconComponent = prob.icon;
            return (
              <div
                key={prob.id}
                className="group relative bg-gris-claro hover:bg-white border border-slate-200/80 hover:border-electric-blue/40 rounded-xl p-8 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-1 text-left"
              >
                {/* Micro step tracker indicator */}
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-lg border ${prob.iconColor} transition-transform group-hover:scale-110`}>
                    <IconComponent className="w-5 h-5 shrink-0" />
                  </div>
                  <span className="font-mono text-3xl font-extrabold text-slate-200 group-hover:text-electric-blue/15 transition-colors select-none">
                    {prob.number}
                  </span>
                </div>

                {/* Card copy block */}
                <div className="mt-6 space-y-2.5">
                  <h3 className="font-display font-bold text-lg text-gris-oscuro group-hover:text-electric-blue transition-colors leading-snug">
                    {prob.title}
                  </h3>
                  <p className="text-[#4A5568] text-sm font-light leading-relaxed font-sans">
                    {prob.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/40 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-industrial-orange" />
                    Pérdida de Eficiencia
                  </span>
                  <span className="text-xs text-electric-blue opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                    Optimizar con Nexo →
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic call to action highlight bar */}
        <div className="mt-16 bg-[#007BFF]/5 border border-electric-blue/15 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-center justify-between text-left">
          <div className="space-y-1.5 max-w-2xl">
            <h4 className="font-display font-bold text-base md:text-lg text-gris-oscuro uppercase tracking-tight">
              ¿Identificaste estos síntomas en tu dinámica industrial?
            </h4>
            <p className="text-sm text-slate-500 leading-relaxed font-light">
              Desarrollamos soluciones personalizadas que eliminan pérdidas operativas y protegen tus flujos críticos.
            </p>
          </div>
          
          <button
            onClick={handleScrollToForm}
            className="px-5 py-3 bg-electric-blue hover:bg-electric-blue/90 text-white font-mono text-xs uppercase tracking-widest rounded transition-all duration-150 whitespace-nowrap cursor-pointer hover:shadow-lg hover:shadow-electric-blue/15"
          >
            Frenar Pérdida de Datos
          </button>
        </div>

      </div>
    </section>
  );
}
