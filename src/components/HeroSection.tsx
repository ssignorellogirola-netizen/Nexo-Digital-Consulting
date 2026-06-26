import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Mail, CheckCircle, ShieldCheck, ArrowRight, RotateCcw, AlertCircle, Check, ArrowDown } from 'lucide-react';
import { Booking } from '../types';

interface HeroSectionProps {
  onDiagnosticScroll: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
}

export default function HeroSection({ onDiagnosticScroll }: HeroSectionProps) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState<'mañana' | 'tarde' | 'a confirmar'>('mañana');
  
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);

  // Load existing booking from localStorage if present
  useEffect(() => {
    const saved = localStorage.getItem('nexo_consulting_booking');
    if (saved) {
      try {
        setCurrentBooking(JSON.parse(saved));
      } catch (e) {
        localStorage.removeItem('nexo_consulting_booking');
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!nombre.trim()) {
      setError('Por favor, ingresá tu nombre y apellido.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Por favor, ingresá un correo electrónico válido.');
      return;
    }
    if (!fecha) {
      setError('Por favor, seleccioná una fecha preferida.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newBooking: Booking = {
        id: 'NX-' + Math.floor(100000 + Math.random() * 900000),
        nombre,
        email,
        fecha,
        hora,
        createdAt: new Date().toLocaleDateString('es-AR')
      };
      
      localStorage.setItem('nexo_consulting_booking', JSON.stringify(newBooking));
      setCurrentBooking(newBooking);
      setIsSubmitting(false);
    }, 850);
  };

  const handleCancel = () => {
    localStorage.removeItem('nexo_consulting_booking');
    setCurrentBooking(null);
    setNombre('');
    setEmail('');
    setFecha('');
    setHora('mañana');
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
      id="inicio"
      className="relative min-h-[92vh] pt-32 pb-24 md:py-40 flex items-center bg-petroleo-deep overflow-hidden border-b border-gris-oscuro/10"
    >
      {/* Visual background accents */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] bg-electric-blue/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-[-100px] w-[500px] h-[500px] bg-industrial-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Commercial Copy */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-industrial-orange text-xs font-mono font-bold uppercase tracking-widest rounded">
              Consultoría Tecnológica de Elite
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
              Transformación digital para industrias que buscan crecer
            </h1>

            <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-xl font-light">
              Somos <strong className="text-white font-medium">Nexo Digital Consulting</strong>. Ayudamos a empresas industriales a optimizar procesos, integrar sistemas y tomar mejores decisiones mediante tecnología y automatización.
            </p>

            {/* Core Benefits checklist */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-industrial-orange/10 border border-industrial-orange/30 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-industrial-orange font-bold" />
                </div>
                <span className="text-sm md:text-base font-medium text-slate-200">
                  Procesos más eficientes
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-industrial-orange/10 border border-industrial-orange/30 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-industrial-orange font-bold" />
                </div>
                <span className="text-sm md:text-base font-medium text-slate-200">
                  Información en tiempo real
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-industrial-orange/10 border border-industrial-orange/30 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-industrial-orange font-bold" />
                </div>
                <span className="text-sm md:text-base font-medium text-slate-200">
                  Soluciones tecnológicas a medida
                </span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={handleScrollToForm}
                className="px-6 py-3.5 bg-electric-blue hover:bg-electric-blue/90 text-white text-sm font-semibold rounded shadow transition-all flex items-center gap-2 cursor-pointer hover:shadow-lg hover:shadow-electric-blue/20"
              >
                <span>Solicitar una reunión</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={onDiagnosticScroll}
                className="px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-sm font-semibold rounded transition-all cursor-pointer"
              >
                Conocer servicios
              </button>
            </div>
          </div>

          {/* Right Column: Reservation Form widget */}
          <div className="lg:col-span-5 w-full">
            <div 
              id="booking-card-form"
              className="bg-white rounded-xl p-6 sm:p-8 shadow-xl border border-slate-100 max-w-lg mx-auto"
            >
              {!currentBooking ? (
                /* Form State */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2 text-left">
                    <h2 className="font-display font-bold text-xl text-gris-oscuro tracking-tight">
                      Reservá tu primera reunión — <span className="text-electric-blue">es gratis</span>
                    </h2>
                    <p className="text-slate-500 text-xs sm:text-sm">
                      Contanos quién sos y elegí el momento que mejor te quede.
                    </p>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-600 rounded text-xs transition-all">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Name input */}
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="nombre" className="block text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                      Nombre y Apellido
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                      <input
                        id="nombre"
                        type="text"
                        required
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Ej. Martín Pérez"
                        className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2.5 pl-10 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-electric-blue/20 focus:border-electric-blue text-sm transition-all"
                      />
                    </div>
                  </div>

                  {/* Mail input */}
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                      Correo Electrónico
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Ej. mperez@empresa.com.ar"
                        className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2.5 pl-10 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-electric-blue/20 focus:border-electric-blue text-sm transition-all"
                      />
                    </div>
                  </div>

                  {/* Date and hour preferences */}
                  <div className="grid grid-cols-2 gap-4 text-left">
                    <div className="space-y-1.5">
                      <label htmlFor="fecha" className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                        Fecha Preferida
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        <input
                          id="fecha"
                          type="date"
                          required
                          value={fecha}
                          onChange={(e) => setFecha(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2.5 pl-9 text-slate-700 focus:outline-none focus:ring-2 focus:ring-electric-blue/20 focus:border-electric-blue text-xs transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="hora" className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                        Hora Preferida
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                        <select
                          id="hora"
                          value={hora}
                          onChange={(e) => setHora(e.target.value as any)}
                          className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2.5 pl-9 text-slate-700 focus:outline-none focus:ring-2 focus:ring-electric-blue/20 focus:border-electric-blue text-xs transition-all font-sans cursor-pointer"
                        >
                          <option value="mañana">Mañana</option>
                          <option value="tarde">Tarde</option>
                          <option value="a confirmar">A confirmar</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Booking CTA Button in corporate Orange */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-industrial-orange hover:bg-industrial-orange/90 text-white py-3.5 rounded font-semibold font-mono text-xs uppercase tracking-wider transition-all disabled:opacity-75 flex items-center justify-center gap-2 cursor-pointer border border-transparent shadow shadow-industrial-orange/20"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        PROCESANDO...
                      </>
                    ) : (
                      <>
                        Reservar mi lugar
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-slate-400">
                    Sin compromiso. Te confirmamos en menos de 24 horas.
                  </p>

                  <div className="pt-3.5 border-t border-slate-100 text-center">
                    <a
                      href="#diagnostico"
                      onClick={(e) => onDiagnosticScroll(e)}
                      className="text-xs text-electric-blue font-semibold hover:text-electric-blue/85 transition-all inline-flex items-center gap-1 mx-auto cursor-pointer"
                    >
                      ¿Todavía no nos conocés? Explorá nuestro diagnóstico gratuito
                    </a>
                  </div>
                </form>
              ) : (
                /* Success confirmation card state */
                <div className="text-center py-4 space-y-6 animate-fade-in text-gris-oscuro">
                  <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-500 border border-emerald-100 shadow-sm">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  
                  <div className="space-y-1.5">
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-mono uppercase tracking-widest font-bold px-2 py-0.5 rounded border border-emerald-100">
                      SOLICITUD CONFIRMADA
                    </span>
                    <h3 className="font-display font-bold text-xl text-gris-oscuro pt-1">¡Excelente, reservamos tu lugar!</h3>
                    <p className="text-slate-500 text-sm max-w-sm mx-auto">
                      Hola <strong className="text-gris-oscuro">{currentBooking.nombre}</strong>, tu primera videollamada para diagnóstico B2B está precargada con éxito.
                    </p>
                  </div>

                  {/* Summary Recipe Card */}
                  <div className="bg-slate-50 border border-slate-100 rounded p-4 text-left font-sans text-xs space-y-2.5">
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span className="text-slate-400 font-mono text-[10px] uppercase">Código Unico:</span>
                      <strong className="text-slate-800 font-mono tracking-tight">{currentBooking.id}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Canal sugerido:</span>
                      <span className="text-slate-700 font-medium">Videodenominación Google Meet</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Fecha elegida:</span>
                      <span className="text-electric-blue font-semibold">{currentBooking.fecha}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Horario:</span>
                      <span className="text-slate-700 capitalize font-semibold">{currentBooking.hora}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-400 items-center">
                      <span className="font-mono uppercase">Estado:</span>
                      <span className="text-emerald-600 font-semibold uppercase flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Agendado Pendiente
                      </span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 max-w-sm mx-auto leading-normal">
                    Dentro de las próximas 2 horas recibirás la invitación de calendario oficial en <strong className="text-slate-700">{currentBooking.email}</strong>.
                  </p>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      onClick={handleCancel}
                      className="flex-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-700 py-2.5 rounded font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Reiniciar
                    </button>
                    <a
                      href="#diagnostico"
                      onClick={(e) => onDiagnosticScroll(e)}
                      className="flex-1 bg-electric-blue hover:bg-electric-blue/90 text-white font-mono text-[10px] uppercase tracking-wider py-2.5 rounded flex items-center justify-center gap-1 cursor-pointer"
                    >
                      Explorar Servicios
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
