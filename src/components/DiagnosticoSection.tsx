import React, { useState } from 'react';
import { DollarSign, Clock, Layers, HelpCircle, ArrowRight, ShieldCheck, Cpu, Zap, Network, Brain } from 'lucide-react';

export default function DiagnosticoSection() {
  const [selectedObjectives, setSelectedObjectives] = useState<string[]>([]);
  const [infraStatus, setInfraStatus] = useState<string>('excel');
  const [hasCalculated, setHasCalculated] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState({
    score: 0,
    title: '',
    advice: '',
    steps: [] as string[]
  });

  const cards = [
    {
      id: 'costos',
      title: 'Reducir costos',
      description: 'Optimizamos la asignación de recursos y eliminamos tiempos improductivos mediante el monitoreo inteligente.',
      icon: DollarSign,
      color: 'border-amber-200 hover:border-amber-400 bg-amber-50/10 text-amber-600'
    },
    {
      id: 'productividad',
      title: 'Mejorar la productividad',
      description: 'Facilitamos cargas operativas continuas y ágiles automatizando flujos físicos y digitales repetitivos.',
      icon: Zap,
      color: 'border-blue-200 hover:border-blue-400 bg-blue-50/10 text-blue-600'
    },
    {
      id: 'integracion',
      title: 'Integrar la información',
      description: 'Conectamos bases operativas remotas con sistemas de administración para centralizar reportes.',
      icon: Network,
      color: 'border-purple-200 hover:border-purple-400 bg-purple-50/10 text-purple-600'
    },
    {
      id: 'decisiones',
      title: 'Optimizar la toma de decisiones',
      description: 'Suministramos tableros analíticos en tiempo real con alertas tempranas y predicciones de operación.',
      icon: Brain,
      color: 'border-emerald-200 hover:border-emerald-400 bg-emerald-50/10 text-emerald-600'
    },
    {
      id: 'ind4',
      title: 'Preparar la empresa para la Industria 4.0',
      description: 'Trazamos un plan de modernización de legado para incorporar sensorización IoT y ciberseguridad.',
      icon: Cpu,
      color: 'border-orange-200 hover:border-orange-400 bg-orange-50/10 text-orange-600'
    }
  ];

  const handleToggleObjective = (id: string) => {
    if (selectedObjectives.includes(id)) {
      setSelectedObjectives(prev => prev.filter(o => o !== id));
    } else {
      setSelectedObjectives(prev => [...prev, id]);
    }
  };

  const calculateAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    let score = 25;

    // calculation based on selections
    if (infraStatus === 'manual') score += 10;
    if (infraStatus === 'excel') score += 25;
    if (infraStatus === 'scada') score += 45;
    if (infraStatus === 'cloud') score += 65;

    score += selectedObjectives.length * 8;
    if (score > 100) score = 100;

    let resultTitle = '';
    let resultAdvice = '';
    let stepsList: string[] = [];

    if (score <= 45) {
      resultTitle = 'Madurez Tecnológica Inicial';
      resultAdvice = 'Tu infraestructura descansa en silos analógicos o planillas de cálculo aisladas. Tenés un gran margen de mejora implementando un concentrador de datos robusto para unificar operaciones.';
      stepsList = [
        'Estandarizar formularios de planta en base de datos centralizada.',
        'Mapear accesos e inconsistencias de datos de campo.',
        'Diseñar un tablero piloto con los primeros 3 KPI operativos.'
      ];
    } else if (score > 45 && score <= 75) {
      resultTitle = 'Madurez Tecnológica en Desarrollo';
      resultAdvice = 'Tu organización cuenta con procesos automáticos intermedios (ej: SCADA local), pero existe un abismo analítico entre TI y operaciones para consolidar reportes.';
      stepsList = [
        'Desarrollar conectores API seguros para vincular SCADA con ERP.',
        'Auditar vulnerabilidades cibernéticas y topología de red perimetral.',
        'Integrar sistemas heredados antiguos a flujos unificados.'
      ];
    } else {
      resultTitle = 'Madurez Tecnológica Avanzada';
      resultAdvice = 'Cuentan con automatizaciones robustas. Tu desafío actual radica en blindar la ciberseguridad con principios Zero Trust y explotar Big Data predictivo.';
      stepsList = [
        'Establecer autenticación multifactor y encriptación robusta de datos.',
        'Implementar modelos analíticos de Big Data para fallas críticas.',
        'Integrar reportes regulatorios automatizados.'
      ];
    }

    setDiagnosticResult({
      score,
      title: resultTitle,
      advice: resultAdvice,
      steps: stepsList
    });
    setHasCalculated(true);

    // scroll to results output inside section
    setTimeout(() => {
      const outputEl = document.getElementById('diagnostic-assessment-output');
      if (outputEl) {
        outputEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }, 150);
  };

  const handleReset = () => {
    setSelectedObjectives([]);
    setInfraStatus('excel');
    setHasCalculated(false);
  };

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
      id="diagnostico"
      className="relative py-28 bg-gris-claro border-b border-slate-200/80 overflow-hidden font-sans"
    >
      {/* Decorative corporate design touches */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-industrial-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header Block exactly as requested */}
        <div className="max-w-4xl mx-auto text-center space-y-5 mb-16">
          <div className="inline-block px-3 py-1 bg-white border border-slate-200 text-electric-blue text-xs font-mono font-bold uppercase tracking-wider rounded">
            Enfoque de Negocio B2B
          </div>
          
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-gris-oscuro tracking-tight leading-none">
            Conocemos los desafíos de la industria moderna
          </h2>
          
          <p className="text-slate-500 text-base md:text-lg leading-relaxed max-w-3xl mx-auto font-light">
            Realizamos diagnósticos tecnológicos para detectar oportunidades de mejora en procesos, infraestructura y sistemas críticos. Analizamos la integración entre plataformas, la automatización, la gestión de datos y la ciberseguridad para construir soluciones que permitan tomar decisiones más rápidas y eficientes.
          </p>
        </div>

        {/* 5-Column-like Grid for Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-20 text-left">
          {cards.map((card) => {
            const IconComp = card.icon;
            return (
              <div
                key={card.id}
                className={`bg-white border text-left p-6 rounded-xl shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 flex flex-col justify-between ${card.color}`}
              >
                <div>
                  <div className="w-10 h-10 border border-slate-100 rounded-lg flex items-center justify-center bg-white shadow-sm mb-4">
                    <IconComp className="w-5 h-5 shrink-0" />
                  </div>
                  <h3 className="font-display font-bold text-sm text-gris-oscuro tracking-tight leading-tight mb-2 uppercase">
                    {card.title}
                  </h3>
                  <p className="text-[12.5px] text-slate-500 font-light leading-relaxed font-sans">
                    {card.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100/10 mt-4 text-[10px] font-mono text-slate-400 tracking-wide uppercase font-semibold">
                  [ FOCO CLAVE ]
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic assessment widget - Senior UX detail */}
        <div className="grid lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Diagnostic Widget Form - Left */}
          <div className="lg:col-span-6 bg-white border border-slate-200 p-6 sm:p-8 rounded-xl shadow-sm text-left">
            <div className="space-y-1.5 mb-6">
              <span className="bg-[#4a5568]/10 text-slate-600 text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                Herramienta Interactiva de campo
              </span>
              <h3 className="font-display font-bold text-lg text-gris-oscuro pt-1">
                Autoevaluá la Madurez de tu Planta
              </h3>
              <p className="text-xs text-slate-500 font-light">
                Marcá tus objetivos y estado analítico para recibir un diagnóstico preliminar inmediato.
              </p>
            </div>

            <form onSubmit={calculateAssessment} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                  1. Objetivos que querés priorizar (Seleccioná):
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'costos', label: 'Reducir Costos' },
                    { id: 'prod', label: 'Eficacia Operativa' },
                    { id: 'infra', label: 'Integrar Sistemas' },
                    { id: 'ciber', label: 'Ciberseguridad' },
                  ].map((obj) => {
                    const isSelected = selectedObjectives.includes(obj.id);
                    return (
                      <button
                        key={obj.id}
                        type="button"
                        onClick={() => handleToggleObjective(obj.id)}
                        className={`p-2.5 rounded text-left border text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-electric-blue/10 border-electric-blue text-electric-blue'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {obj.label} {isSelected ? '✓' : '+'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                  2. ¿Cómo capturan o guardan los datos hoy?
                </label>
                <select
                  value={infraStatus}
                  onChange={(e) => setInfraStatus(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-xs text-slate-700 font-sans focus:outline-none focus:ring-2 focus:ring-electric-blue/20"
                >
                  <option value="manual">Carga en Planilla papel local manual</option>
                  <option value="excel">Hojas de datos de Excel e emails aislados</option>
                  <option value="scada">Sistemas SCADA/PLC encriptados u obsoletos</option>
                  <option value="cloud">Nube / ERP Integrado en tiempo real</option>
                </select>
              </div>

              <div className="pt-2 flex gap-3">
                {hasCalculated && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Reiniciar
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 py-3 bg-electric-blue hover:bg-electric-blue/90 text-white font-mono text-xs uppercase tracking-wider font-bold rounded shadow transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Análisis de Madurez</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Diagnostic Widget Result - Right */}
          <div className="lg:col-span-6 h-full flex flex-col justify-between">
            {!hasCalculated ? (
              <div className="border border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[300px] bg-white bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]">
                <HelpCircle className="w-10 h-10 text-slate-400 mb-3 animate-pulse" />
                <h4 className="font-display font-bold text-sm text-gris-oscuro uppercase tracking-wider">Reporte Digital Inteligente</h4>
                <p className="text-xs text-slate-500 max-w-xs mt-1.5 leading-relaxed font-light">
                  Ingresá el perfil operativo de tu empresa en el formulario interactivo para proyectar su puntaje de madurez digital y ver recomendaciones inmediatas de seguridad.
                </p>
              </div>
            ) : (
              <div 
                id="diagnostic-assessment-output" 
                className="bg-white border border-slate-200 p-6 sm:p-8 rounded-xl shadow-sm text-left animate-fade-in flex flex-col justify-between h-full"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">Nivel Recomendado</span>
                    <span className="text-[10px] font-mono text-electric-blue uppercase tracking-widest font-bold">NEXO_DECISION_SYS</span>
                  </div>

                  <div className="flex items-end gap-3.5">
                    <span className="text-5xl font-mono font-bold text-electric-blue tracking-tighter leading-none">
                      {diagnosticResult.score}%
                    </span>
                    <div className="space-y-0.5">
                      <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Índice Digital</span>
                      <span className="block text-sm font-semibold text-gris-oscuro leading-none">{diagnosticResult.title}</span>
                    </div>
                  </div>

                  {/* Dynamic Progress Bar */}
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-electric-blue rounded-full transition-all duration-1000"
                      style={{ width: `${diagnosticResult.score}%` }}
                    />
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-light">
                    {diagnosticResult.advice}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                      Acciones Recomendadas por Nexo:
                    </span>
                    <ul className="text-xs text-slate-600 space-y-2 font-light">
                      {diagnosticResult.steps.map((step, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <span className="w-4 h-4 bg-slate-100 rounded-full flex items-center justify-center font-mono text-[9px] text-electric-blue font-bold shrink-0 mt-0.5">✓</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={handleScrollToForm}
                    className="w-full text-center py-3 bg-industrial-orange hover:bg-industrial-orange/90 text-white font-mono text-xs uppercase tracking-widest font-bold rounded shadow transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Solicitar diagnóstico gratuito</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
