import { Layers, Mail, MapPin, Shield, Star, Clock } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-petroleo-deep border-t border-gris-oscuro/20 pt-16 pb-8 text-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/5">
        
        {/* Brand Info */}
        <div className="md:col-span-5 space-y-4 text-left">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded bg-white/5 border border-white/10">
              <Layers className="w-5 h-5 text-industrial-orange" />
            </div>
            <span className="font-display font-semibold text-lg text-white">Nexo Digital Consulting</span>
          </div>
          
          <p className="text-xs text-slate-350 leading-relaxed max-w-sm font-light font-sans">
            Socio estratégico en transformación digital, migración de ERP y ciberseguridad industrial Zero Trust para empresas de misión crítica en Argentina y cono sur.
          </p>

          <div className="flex items-center gap-2 text-slate-400 text-[10px] font-mono uppercase tracking-widest font-semibold pt-1">
            <Shield className="w-4 h-4 text-emerald-500" />
            <span>[ Datos Encriptados & Políticas B2B ]</span>
          </div>
        </div>

        {/* Quick Contacts */}
        <div className="md:col-span-4 space-y-4 font-sans text-left">
          <h4 className="font-mono font-bold text-[10px] uppercase tracking-widest text-[#FF7A00]">[ CONTACTO CORPORATIVO ]</h4>
          
          <ul className="space-y-3.5 text-xs text-slate-200">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-electric-blue flex-shrink-0 mt-0.5" />
              <span className="font-light">Oficinas Centrales: Puerto Madero, Buenos Aires, Argentina.</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-electric-blue flex-shrink-0" />
              <a href="mailto:info@nexodigital.com.ar" className="hover:text-industrial-orange transition-colors font-mono tracking-tight font-medium">
                info@nexodigital.com.ar
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Star className="w-4 h-4 text-electric-blue flex-shrink-0" />
              <span className="font-light text-slate-400">Atención: Lunes a Viernes 09:00 - 18:00 (ART)</span>
            </li>
          </ul>
        </div>

        {/* Argentine Industry Specs */}
        <div className="md:col-span-3 space-y-4 text-left">
          <h4 className="font-mono font-bold text-[10px] uppercase tracking-widest text-[#FF7A00]">[ CUMPLIMIENTO Y REGULACIONES ]</h4>
          <p className="text-xs text-slate-300 leading-relaxed font-light font-sans">
            Nuestros procesos de integración y automatización adhieren rigurosamente a los marcos de reporte dictados por <strong>CAMMESA</strong>, normas de calidad IRAM y políticas de ciberseguridad industrial del sector energético.
          </p>
          <div className="flex gap-1.5 pt-1">
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded font-mono text-[9px] uppercase text-slate-300 font-bold">CAMMESA CERT</span>
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded font-mono text-[9px] uppercase text-slate-300 font-bold">IRAM ISO 27001</span>
          </div>
        </div>

      </div>

      {/* Sub Footer Row */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
        <div className="text-left sm:text-left">
          © {currentYear} Nexo Digital Consulting. Todos los derechos reservados. San Martín, Buenos Aires.
        </div>
        <div className="flex items-center gap-4">
          <a href="#inicio" className="hover:text-[#FF7A00] transition-colors">[ VOLVER AL INICIO ]</a>
          <span>·</span>
          <span className="text-slate-500">SYS_REG: LATAM_GLOBAL</span>
        </div>
      </div>
    </footer>
  );
}
