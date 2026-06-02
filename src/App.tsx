import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, HeartHandshake, Phone, ArrowUp, Landmark, MapPin } from 'lucide-react';

// Types & Sub-components
import { Tab } from './types';
import Header from './components/Header';
import HelpModal from './components/HelpModal';
import Inicio from './components/Inicio';
import Nosotros from './components/Nosotros';
import Servicios from './components/Servicios';
import Rutas from './components/Rutas';
import Mercado from './components/Mercado';
import EjesAccion from './components/EjesAccion';

export default function App() {
  const [currentTab, setCurrentTab] = useState<Tab>(() => {
    const saved = localStorage.getItem('casa_mujer_active_tab');
    return (saved as Tab) || 'inicio';
  });
  
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    localStorage.setItem('casa_mujer_active_tab', currentTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentTab]);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Safe tab selection renderer
  const renderTabContent = () => {
    switch (currentTab) {
      case 'inicio':
        return (
          <Inicio
            onNavigate={(tab) => setCurrentTab(tab)}
            onOpenHelp={() => setIsHelpOpen(true)}
          />
        );
      case 'nosotros':
        return <Nosotros />;
      case 'servicios':
        return <Servicios />;
      case 'rutas':
        return <Rutas />;
      case 'mercado':
        return <Mercado />;
      case 'ejes':
        return <EjesAccion />;
      default:
        return (
          <Inicio
            onNavigate={(tab) => setCurrentTab(tab)}
            onOpenHelp={() => setIsHelpOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9fd] flex flex-col justify-between font-sans selection:bg-violet-200">
      
      {/* Top sticky Navigation Header */}
      <Header
        currentTab={currentTab}
        onNavigate={(tab) => setCurrentTab(tab)}
        onOpenHelp={() => setIsHelpOpen(true)}
      />

      {/* Main Container Wrapper */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Institutional Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
          {/* Col 1: Brand details */}
          <div className="space-y-4 md:col-span-1.5ClassName">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-violet-600 text-white flex items-center justify-center font-bold">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <span className="text-base font-bold text-white font-serif tracking-tight">
                Casa de la Mujer Sibaté
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              Un programa municipal pionero enfocado en reestablecer la equidad de género, promover el desarrollo productivo autónomo, brindar apoyo emocional y defender la integridad humana de las mujeres de nuestra región.
            </p>
          </div>

          {/* Col 2: High importance navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest font-mono">
              Salas de Transformación
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-slate-400">
              <button onClick={() => setCurrentTab('servicios')} className="hover:text-white transition-colors cursor-pointer text-left">Apoyo Psicológico Violeta</button>
              <button onClick={() => setCurrentTab('servicios')} className="hover:text-white transition-colors cursor-pointer text-left">Orientación y Asesoría Jurídica</button>
              <button onClick={() => setCurrentTab('servicios')} className="hover:text-white transition-colors cursor-pointer text-left">Aula de Formación Informática TIC</button>
              <button onClick={() => setCurrentTab('mercado')} className="hover:text-white transition-colors cursor-pointer text-left">Manufacturas & Mercado con Propósito</button>
            </div>
          </div>

          {/* Col 3: Direct contact details */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest font-mono">
              Te Esperamos
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="h-4.5 w-4.5 text-violet-500 shrink-0 mt-0.5" />
                <span>Calle 6 # 5 - 43, Municipio de Sibaté, Cundinamarca, Colombia</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-violet-500 shrink-0" />
                <span>Conmutador: (601) 725 1121</span>
              </p>
              <div className="pt-1.5">
                <span className="block text-[10px] text-zinc-500 uppercase font-mono">Administración</span>
                <span className="font-semibold text-slate-350">Alcaldía Municipal de Sibaté</span>
              </div>
            </div>
          </div>

          {/* Col 4: Rapid Alert Info */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest font-mono text-rose-500">
              Líneas Rápidas de Auxilio
            </h4>
            <div className="space-y-3 text-xs">
              <a
                href="tel:3125862083"
                className="flex items-center gap-2 text-rose-405 hover:text-rose-350 transition-colors bg-rose-950/40 p-2.5 rounded-lg border border-rose-900/50"
              >
                <div className="h-2 w-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
                <div className="text-left">
                  <span className="block text-[9px] uppercase tracking-wider text-slate-400">Patrulla Púrpura</span>
                  <span className="font-bold text-sm tracking-wide text-white">312 586 2083</span>
                </div>
              </a>
              <p className="text-[10px] text-slate-500 leading-relaxed font-mono">
                Información confidencial amparada por la Ley de Cuidado Regional contra la violencia familiar.
              </p>
            </div>
          </div>
        </div>

        {/* Lower legal copyright bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t border-slate-800 text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-505">
          <p>© 2026 Casa de la Mujer de Sibaté. Al servicio del bienestar, progreso y empoderamiento social de las mujeres.</p>
          <div className="flex gap-4">
            <span className="hover:text-white transition-colors cursor-pointer">Sujeto a Hábeas Data</span>
            <span>•</span>
            <span className="hover:text-white transition-colors cursor-pointer">Defensa del Municipio</span>
          </div>
        </div>
      </footer>

      {/* FIXED SOLID CORNER TRIGGERS */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Scroll back to top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={scrollToTop}
              className="p-3 rounded-full bg-white hover:bg-slate-50 border border-violet-100 shadow-lg text-violet-750 transition-transform active:scale-95 cursor-pointer flex items-center justify-center shrink-0"
              title="Volver al inicio de la página"
            >
              <ArrowUp className="h-4.5 w-4.5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Float S.O.S Trigger button */}
        <button
          onClick={() => setIsHelpOpen(true)}
          className="p-4 rounded-full bg-rose-600 hover:bg-rose-500 text-white shadow-xl hover:shadow-rose-100/55 transition-transform active:scale-95 cursor-pointer flex items-center justify-center shrink-0 border border-rose-505"
          title="Llamar Línea de Emergencia (Urgente)"
        >
          <ShieldCheck className="h-6 w-6 animate-pulse" />
        </button>
      </div>

      {/* Speed Dial Emergency Alert Overlay Modal */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
}
