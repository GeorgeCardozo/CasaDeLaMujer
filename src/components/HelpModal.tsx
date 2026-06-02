import { motion, AnimatePresence } from 'motion/react';
import { Phone, ShieldAlert, EyeOff, X, HeartHandshake } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpModal({ isOpen, onClose }: HelpModalProps) {
  // Safe quick-exit technique for victims browsing under supervision
  const handleQuickExit = () => {
    window.location.href = 'https://www.google.com';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-violet-950/75 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-violet-150 bg-white shadow-2xl"
          >
            {/* Upper alert bar */}
            <div className="bg-rose-500 px-6 py-2 flex items-center justify-between text-white text-xs font-semibold uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4" />
                Espacio Seguro & Confidencial
              </span>
              <button
                onClick={handleQuickExit}
                className="flex items-center gap-1 bg-white/10 hover:bg-white/20 active:bg-white/30 rounded px-2 py-0.5 transition-colors font-medium cursor-pointer"
                title="Redirige inmediatamente a una página neutra"
              >
                <EyeOff className="h-3 w-3" />
                Escapar Rápido (Google)
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 sm:p-3 bg-violet-100 text-violet-700 rounded-xl">
                    <HeartHandshake className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-gray-950 font-sans tracking-tight">
                      ¡No estás sola!
                    </h2>
                    <p className="text-sm text-gray-500">Estamos aquí para protegerte</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                Si te encuentras en una situación de peligro, sufres violencia física, verbal o emocional, o necesitas acompañamiento legal y psicológico urgente, llama inmediatamente a cualquiera de estas líneas de atención gratuita:
              </p>

              {/* Emergency Contacts */}
              <div className="space-y-3.5 mb-6">
                {/* Patrulla Purpura Sibaté */}
                <a
                  href="tel:3125862083"
                  className="flex items-center justify-between p-4 rounded-xl bg-violet-50 hover:bg-violet-100 border border-violet-100 hover:border-violet-200 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-violet-600 text-white rounded-lg group-hover:scale-105 transition-transform">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <span className="block text-xs font-semibold text-violet-800 uppercase tracking-wider">
                        Patrulla Púrpura Sibaté
                      </span>
                      <span className="text-lg font-bold text-gray-900 font-mono">
                        312 586 2083
                      </span>
                    </div>
                  </div>
                  <span className="text-xs bg-violet-200 text-violet-800 px-2.5 py-1 rounded-full font-medium">
                    Llamar ahora
                  </span>
                </a>

                {/* Policia Sibate */}
                <a
                  href="tel:6017250109"
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-700 text-white rounded-lg group-hover:scale-105 transition-transform">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <span className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Estación de Policía Sibaté
                      </span>
                      <span className="text-lg font-bold text-gray-900 font-mono">
                        (601) 725 0109
                      </span>
                    </div>
                  </div>
                  <span className="text-xs bg-slate-200 text-slate-800 px-2.5 py-1 rounded-full font-medium">
                    Llamar ahora
                  </span>
                </a>

                {/* Linea 155 */}
                <a
                  href="tel:155"
                  className="flex items-center justify-between p-4 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-100 hover:border-rose-200 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-rose-600 text-white rounded-lg group-hover:scale-105 transition-transform">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <span className="block text-xs font-semibold text-rose-800 uppercase tracking-wider">
                        Línea Nacional de Orientación
                      </span>
                      <span className="text-lg font-bold text-gray-900 font-mono">
                        155
                      </span>
                    </div>
                  </div>
                  <span className="text-xs bg-rose-200 text-rose-800 px-2.5 py-1 rounded-full font-medium">
                    Llamar ahora
                  </span>
                </a>

                {/* Linea 123 */}
                <a
                  href="tel:123"
                  className="flex items-center justify-between p-4 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-100 hover:border-amber-200 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-600 text-white rounded-lg group-hover:scale-105 transition-transform">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="text-left">
                      <span className="block text-xs font-semibold text-amber-800 uppercase tracking-wider">
                        Línea Única de Emergencia
                      </span>
                      <span className="text-lg font-bold text-gray-900 font-mono">
                        123
                      </span>
                    </div>
                  </div>
                  <span className="text-xs bg-amber-200 text-amber-800 px-2.5 py-1 rounded-full font-medium">
                    Llamar ahora
                  </span>
                </a>
              </div>

              {/* Information bottom note */}
              <div className="text-center">
                <button
                  onClick={onClose}
                  className="w-full py-3 bg-violet-700 hover:bg-violet-800 text-white text-sm font-medium rounded-xl shadow-lg shadow-violet-100 transition-colors cursor-pointer"
                >
                  Entendido, regresar al sitio seguro
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
