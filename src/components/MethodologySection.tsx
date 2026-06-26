import React, { useState } from 'react';
import { ArrowRight, Layers, ClipboardCheck, Network, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function MethodologySection() {
  const [activePhase, setActivePhase] = useState<'corto' | 'largo'>('corto');

  const stepsCorto = [
    {
      id: 'sc1',
      number: '01',
      title: 'Mapeo de Flujos de Trabajo',
      description: 'Auditamos en campo los procesos críticos, localizando tareas redundantes en papel o planillas manuales.'
    },
    {
      id: 'sc2',
      number: '02',
      title: 'Auditoría de Sistemas Locales',
      description: 'Evaluamos la capacidad actual de tu hardware industrial, PLC, redes LAN/WAN y SCADA local.'
    },
    {
      id: 'sc3',
      number: '03',
      title: 'Cercado Digital Inicial',
      description: 'Configuramos perímetros esenciales de seguridad (Firewalls) para detener brechas urgentes de conectividad.'
    }
  ];

  const stepsLargo = [
    {
      id: 'sl1',
      number: '04',
      title: 'Integración vía APIs Robustas',
      description: 'Desarrollamos conectores a medida para que tu sistema de planta se sincronice con el ERP global sin saltos manuales.'
    },
    {
      id: 'sl2',
      number: '05',
      title: 'Ciberseguridad Zero Trust',
      description: 'Establecemos autenticaciones multifactoriales estrictas y control de privilegios en el acceso a telemetría.'
    },
    {
      id: 'sl3',
      number: '06',
      title: 'Dashboards KPI en Tiempo Real',
      description: 'Compilamos toda la información de la empresa en un panel directivo único para tomar decisiones rápidas.'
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
      id="metodologia"
      className="relative py-28 bg-petroleo-deep text-white border-b border-slate-900 overflow-hidden font-sans"
    >
      {/* Blueprint grid accent overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-electric-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Title and Top Paragraph exactly as requested */}
        <div className="max-w-4xl mb-16 text-left space-y-4">
          <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-industrial-orange text-xs font-mono font-bold uppercase tracking-wider rounded">
            Nuestra Metodología
          </div>
          
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none">
            ¿Cómo trabajamos en Nexo?
          </h2>
          
          <p className="text-slate-350 text-base md:text-lg leading-relaxed max-w-3xl font-light">
            Diseñamos soluciones tecnológicas a medida mediante un análisis integral de personas, procesos e infraestructura. Evaluamos sistemas, integraciones y ciberseguridad para construir un plan de acción concreto y escalable.
          </p>
        </div>

        {/* Highlighted Section Block: Framework Tech Consolidado */}
        <div className="mb-20 p-8 bg-[#29323C] border border-white/10 border-l-4 border-l-industrial-orange rounded-xl shadow-xl text-left">
          <div className="grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <span className="text-xs font-mono font-bold text-industrial-orange uppercase tracking-widest block">
                [ Subsección Destacada ]
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
                Framework Tech Consolidado
              </h3>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light">
                Un roadmap claro con acciones de corto y largo plazo para optimizar la operación y acelerar la transformación digital.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-center md:justify-end">
              <button
                onClick={handleScrollToForm}
                className="w-full sm:w-auto px-6 py-3.5 bg-electric-blue hover:bg-electric-blue/90 text-white font-mono text-xs uppercase tracking-wider font-bold rounded shadow-lg hover:shadow-electric-blue/20 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Solicitar mi roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Action deliverables section */}
        <div className="space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/10 pb-5 text-left gap-4">
            <div className="space-y-1">
              <h4 className="font-display font-bold text-lg uppercase tracking-tight text-white">Roadmap de Ejecución B2B</h4>
              <p className="text-xs text-slate-400 font-light">Alterná entre fases para explorar entregables analíticos y resiliencia en sistemas.</p>
            </div>
            
            {/* Toggle tabs */}
            <div className="inline-flex p-1 bg-white/5 border border-white/10 rounded">
              <button
                onClick={() => setActivePhase('corto')}
                className={`px-4 py-2 rounded font-mono text-[10px] uppercase font-bold tracking-wider cursor-pointer transition-all ${
                  activePhase === 'corto'
                    ? 'bg-industrial-orange text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Corto Plazo (1-3 meses)
              </button>
              <button
                onClick={() => setActivePhase('largo')}
                className={`px-4 py-2 rounded font-mono text-[10px] uppercase font-bold tracking-wider cursor-pointer transition-all ${
                  activePhase === 'largo'
                    ? 'bg-industrial-orange text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Largo Plazo (6-12 meses)
              </button>
            </div>
          </div>

          {/* Cards phase list */}
          <div className="grid md:grid-cols-3 gap-6 text-left">
            {activePhase === 'corto' ? (
              stepsCorto.map((step) => (
                <div
                  key={step.id}
                  className="bg-white/5 border border-white/10 hover:border-[#FF7A00]/40 rounded-xl p-6 transition-all duration-305 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <span className="text-3xl font-mono font-extrabold text-[#FF7A00]/60">{step.number}</span>
                    <h5 className="font-display font-semibold text-base text-white">{step.title}</h5>
                    <p className="text-xs text-slate-300 leading-relaxed font-light">{step.description}</p>
                  </div>
                  <div className="pt-4 border-t border-white/5 mt-5 flex items-center gap-1.5 text-[9.5px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF7A00]" />
                    <span>Entregable rápido</span>
                  </div>
                </div>
              ))
            ) : (
              stepsLargo.map((step) => (
                <div
                  key={step.id}
                  className="bg-white/5 border border-white/10 hover:border-[#FF7A00]/40 rounded-xl p-6 transition-all duration-350 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <span className="text-3xl font-mono font-extrabold text-[#007BFF]/60">{step.number}</span>
                    <h5 className="font-display font-semibold text-base text-white">{step.title}</h5>
                    <p className="text-xs text-slate-300 leading-relaxed font-light">{step.description}</p>
                  </div>
                  <div className="pt-4 border-t border-white/5 mt-5 flex items-center gap-1.5 text-[9.5px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#007BFF]" />
                    <span>Escala e Integración</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
