import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Brain, Award, Users, ArrowRight, Quote, Heart, ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export default function EjesAccion() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const currentTestimonial = TESTIMONIALS_DATA[activeIdx];

  return (
    <div className="space-y-12 pb-16">
      {/* Page Header */}
      <div className="space-y-2 text-left">
        <span className="text-xs font-bold text-violet-700 uppercase tracking-widest">
          Sinergia y Filosofía
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif text-gray-950 font-semibold tracking-tight">
          Nuestros Ejes de Acción: Transformando Vidas
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl">
          Edificamos un ecosistema completo donde cada pilar se apoya en el otro. No tratamos las carencias por separado: sanamos, educamos e independizamos integralmente.
        </p>
      </div>

      {/* Bento Grid layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left items-stretch">
        
        {/* Bento Card 1: Large primary (Bienestar Violeta) */}
        <div className="lg:col-span-7 bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 hover:shadow-md transition-all flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2 sm:p-2.5 bg-violet-100 text-violet-700 rounded-xl">
                <Brain className="h-5 w-5" />
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-violet-700 uppercase tracking-widest font-mono">
                Eje de Salud Mental & Derechos
              </span>
            </div>
            <h2 className="text-2xl font-serif text-gray-950 font-semibold">
              Bienestar Violeta: Reconstruyendo Corazones
            </h2>
            <p className="text-xs sm:text-sm text-gray-650 leading-relaxed">
              El círculo de violencia destruye sistemáticamente el auto-concepto de la mujer. Nuestro eje psicosocial no solo ofrece psicoterapia directa de emergencia, sino círculos colectivos de sanación familiar. Tejer lazos comunitarios evita el aislamiento, fortaleciendo la voz individual para reclamar derechos ante estamentos legales municipales.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-50 text-center sm:text-left">
            <div>
              <span className="block text-xl font-bold text-violet-850 font-mono">Consultorio</span>
              <span className="text-xs text-gray-400">Atención Individual</span>
            </div>
            <div>
              <span className="block text-xl font-bold text-violet-850 font-mono">Confidencial</span>
              <span className="text-xs text-gray-400">100% Cifrado</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="block text-xl font-bold text-violet-800 font-mono">Círculos</span>
              <span className="text-xs text-gray-400">Grupo de Palabra</span>
            </div>
          </div>
        </div>

        {/* Bento Card 2: Medium (Productividad y Comercio) */}
        <div className="lg:col-span-5 bg-gradient-to-tr from-violet-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 hover:shadow-md transition-all flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-white/10 text-amber-300 rounded-xl">
                <Sparkles className="h-4.5 w-4.5" />
              </span>
              <span className="text-[10px] font-bold text-violet-200 uppercase tracking-widest font-mono">
                Eje de Independencia Financiera
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-semibold">
              Productividad Rural y Capacitación TIC
            </h2>
            <p className="text-xs text-violet-100 leading-relaxed">
              Dinamizamos el potencial económico local enseñando desde patronaje textil industrial hasta administración de inventarios en Excel. Acompañamos la legalización de microempresas y conectamos los proyectos directamente con compradores a través de ferias regionales y venta móvil.
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-amber-300 font-semibold pt-4 border-t border-white/10">
            <span>Mercado con Propósito integrado</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        {/* Bento Card 3: Medium (Felicidad & Cultura Violeta) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-orange-50/50 border border-amber-100 rounded-3xl p-6 sm:p-8 hover:shadow-md transition-all flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-amber-100 text-amber-800 rounded-xl">
                <Bookmark className="h-4.5 w-4.5" />
              </span>
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest font-mono">
                Eje Recreativo y Formación Artística
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif text-gray-950 font-semibold">
              Felicidad, Tejido Social y Respiro Literario
            </h2>
            <p className="text-xs text-gray-650 leading-relaxed">
              ¡La vida es para celebrarse! Ofrecemos tardes literarias con biblioteca feminista, caminatas ecológicas veredales por los senderos de Sibaté, talleres de pintura rápida y de yoga de respiro. Reivindicamos el espacio de esparcimiento autónomo como un derecho necesario frente a las cargas domésticas.
            </p>
          </div>

          <span className="text-[10px] font-bold uppercase text-amber-800 tracking-wider">
            +5 programas artísticos activos al mes
          </span>
        </div>

        {/* Bento Card 4: Horizontal Large (Testimonial Spotlight) */}
        <div className="lg:col-span-7 bg-white border border-gray-250 rounded-3xl p-6 sm:p-8 hover:shadow-md transition-all flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-indigo-50 text-indigo-700 rounded-xl">
                <Users className="h-4.5 w-4.5" />
              </span>
              <span className="text-[10px] font-bold text-indigo-800 uppercase tracking-widest font-mono">
                Impacto Real Local
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif text-gray-950 font-bold">
              Nacimiento de una Nueva Comunidad
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              No medimos el éxito en fríos informes, sino en miradas erguidas y seguridad restaurada. La Casa de la Mujer de Sibaté es un esfuerzo mancomunado de voluntarias, profesionales jurídicos de la alcaldía, terapeutas de cabecera y maestras rurales que caminan juntas para sembrar un nuevo porvenir libre, equitativo y pleno.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold text-violet-750 font-mono">
            <span>• Del campo a la web: 6 veredas conectadas permanentemente.</span>
          </div>
        </div>
      </section>

      {/* Dynamic Testimonials Slider / Carousel */}
      <section className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-10 text-left shadow-sm space-y-6 max-w-4xl mx-auto relative overflow-hidden">
        <div className="absolute right-0 top-0 text-violet-50/60 pointer-events-none -mr-4 select-none">
          <Quote className="h-44 w-44" />
        </div>

        <div className="text-center sm:text-left space-y-1.5 border-b border-gray-100 pb-4">
          <span className="text-xs font-bold text-violet-700 uppercase tracking-widest block font-mono">
            Relatos de Transformación
          </span>
          <h2 className="text-2xl font-serif text-gray-950 font-semibold flex items-center justify-center sm:justify-start gap-1">
            <Heart className="h-6 w-6 text-rose-500 fill-rose-500" />
            Voces Reales de Sibaté
          </h2>
          <p className="text-xs text-gray-500">
            Mujeres que derrotaron el temor y florecieron gracias a las dinámicas de la Casa.
          </p>
        </div>

        {/* Carousel slide transition */}
        <div className="relative min-h-[180px] pt-4 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <p className="text-sm sm:text-base text-gray-700 italic leading-relaxed">
                "{currentTestimonial.testimonio}"
              </p>

              {/* Author bio indicators */}
              <div className="flex items-center gap-3 pt-2">
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.nombre}
                  className="h-12 w-12 rounded-full object-cover border border-violet-200"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left font-sans">
                  <span className="block text-sm font-bold text-gray-900">{currentTestimonial.nombre}</span>
                  <span className="block text-xs text-gray-500">
                    {currentTestimonial.rol} • Vereda {currentTestimonial.vereda}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls button footer */}
          <div className="flex items-center justify-between sm:justify-end gap-3 pt-6 border-t border-slate-50 mt-6 lg:mt-0">
            <span className="text-xs text-gray-400 font-mono font-medium sm:mr-4">
              {activeIdx + 1} de {TESTIMONIALS_DATA.length}
            </span>
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="p-2 rounded-xl bg-white hover:bg-slate-50 border border-gray-200 text-gray-650 hover:text-gray-950 transition-colors shadow-xs cursor-pointer"
                title="Anterior testimonio"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white transition-colors shadow-xs cursor-pointer"
                title="Siguiente testimonio"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Certification Footer */}
      <section className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="space-y-1">
          <h4 className="font-bold text-gray-900 text-sm">Caminando Junto a la Alcaldía de Sibaté</h4>
          <p className="text-xs text-gray-500">
            Todos nuestros talleres formativos cuentan con aval y certificación oficial de competencias del SENA y Sibaté Competitivo.
          </p>
        </div>
        <span className="inline-block px-3 py-1 bg-violet-100 text-violet-800 text-xs font-bold rounded-lg font-mono uppercase tracking-wider">
          Educación No Formal Homologada
        </span>
      </section>
    </div>
  );
}
