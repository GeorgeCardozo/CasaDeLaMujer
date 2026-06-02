import { useState } from 'react';
import { motion } from 'motion/react';
import { Target, Eye, ShieldAlert, Heart, Zap, MapPin, AlignLeft, Calendar, Users, Briefcase } from 'lucide-react';
import { VEREDAS_DATA, TIMELINE_DATA } from '../data';
import { Vereda } from '../types';

export default function Nosotros() {
  const [selectedVeredaId, setSelectedVeredaId] = useState<string>('1');

  const selectedVereda = VEREDAS_DATA.find((v) => v.id === selectedVeredaId) || VEREDAS_DATA[0];

  return (
    <div className="space-y-12 pb-16">
      {/* Page Header */}
      <div className="space-y-2 text-left">
        <span className="text-xs font-bold text-violet-700 uppercase tracking-widest">
          ¿Quiénes Somos?
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif text-gray-950 font-semibold tracking-tight">
          Nuestra Identidad y Trayectoria
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl">
          Construyendo equidad, curando heridas y labrando caminos de resiliencia junto a las valiosas mujeres de nuestra tierra de Sibaté.
        </p>
      </div>

      {/* Mision & Vision Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission Card */}
        <div className="rounded-2xl border border-violet-100 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-all text-left space-y-4">
          <div className="p-3 bg-violet-100 text-violet-700 rounded-xl w-fit">
            <Target className="h-6 w-6" />
          </div>
          <h2 className="text-xl sm:text-2xl font-serif text-gray-900 font-semibold">
            Nuestra Misión
          </h2>
          <p className="text-gray-650 text-sm leading-relaxed">
            Garantizar el goce efectivo de los derechos humanos de todas las mujeres del municipio de Sibaté, promoviendo el empoderamiento económico, la deconstrucción de ciclos violentos, y proveyendo un apoyo integral psicológico y legal con un enfoque rural inclusivo.
          </p>
        </div>

        {/* Vision Card */}
        <div className="rounded-2xl border border-amber-100 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md transition-all text-left space-y-4">
          <div className="p-3 bg-amber-50 text-amber-700 rounded-xl w-fit">
            <Eye className="h-6 w-6" />
          </div>
          <h2 className="text-xl sm:text-2xl font-serif text-gray-900 font-semibold">
            Nuestra Visión
          </h2>
          <p className="text-gray-650 text-sm leading-relaxed">
            Consolidarnos para el año 2030 como la Casa de la Mujer referente en Cundinamarca por nuestros innovadores programas de descentralización veredal, logrando una tasa de auto-sostenibilidad económica del 80% en los emprendimientos participantes y la erradicación del analfabetismo judicial en el municipio.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="space-y-6">
        <h2 className="text-2xl font-serif text-gray-950 font-bold text-left">
          Nuestros Valores de Cambio
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Valor 1 */}
          <div className="p-6 rounded-xl bg-violet-50 text-left space-y-3">
            <div className="p-2 bg-violet-600 text-white rounded-lg w-fit">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Protección no Negociable</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              La protección de la integridad de las usuarias es nuestra máxima directiva. No existe mediación frente al maltrato ni transgresión tolerable.
            </p>
          </div>

          {/* Valor 2 */}
          <div className="p-6 rounded-xl bg-orange-50/70 text-left space-y-3">
            <div className="p-2 bg-orange-600 text-white rounded-lg w-fit">
              <Heart className="h-5 w-5" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Tejido en Comunidad</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Entendemos que el aislamiento perpetúa el maltrato. Creamos redes de vecindad sólidas que sostienen, defienden e impulsan el éxito ajeno.
            </p>
          </div>

          {/* Valor 3 */}
          <div className="p-6 rounded-xl bg-indigo-50 text-left space-y-3">
            <div className="p-2 bg-indigo-600 text-white rounded-lg w-fit">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Innovación y Autonomía</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Traspasamos la ayuda asistencial tradicional. Capacitamos en tecnología informática punta e impulsor empresarial para alcanzar una autonomía financiera eterna.
            </p>
          </div>
        </div>
      </section>

      {/* Llegamos a cada vereda - INTERACTIVE MAP & EXPLORER */}
      <section className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-6 text-left">
        <div className="space-y-2">
          <span className="text-xs font-bold text-violet-700 uppercase tracking-widest block">
            Impacto Rural descentralizado
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 font-semibold">
            Llegamos a Cada Vereda
          </h2>
          <p className="text-sm text-gray-500 max-w-xl">
            Sibaté es profundamente rural. Por eso, no esperamos que vengas al centro. Llevamos formaciones técnicas certificados, psicólogos y computadores portátiles directo a tu vereda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left panel: Vereda selectors */}
          <div className="lg:col-span-4 space-y-2 max-h-[380px] overflow-y-auto pr-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">
              Selecciona una vereda:
            </p>
            {VEREDAS_DATA.map((vereda) => (
              <button
                key={vereda.id}
                onClick={() => setSelectedVeredaId(vereda.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                  selectedVeredaId === vereda.id
                    ? 'bg-violet-700 text-white border-violet-700 shadow-md shadow-violet-100'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-violet-300'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span className="text-sm font-semibold">{vereda.nombre}</span>
                </div>
                <span
                  className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                    selectedVeredaId === vereda.id ? 'bg-violet-600 text-violet-100' : 'bg-gray-100 text-gray-550'
                  }`}
                >
                  {vereda.beneficiariasCount} líderes
                </span>
              </button>
            ))}
          </div>

          {/* Right panel: Vereda detailed display */}
          <div className="lg:col-span-8 bg-white border border-violet-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <span className="text-xs font-semibold text-violet-700 font-mono">
                    VEREDA SELECCIONADA
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-semibold text-gray-950 mt-1">
                    Vereda {selectedVereda.nombre}
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-sm bg-violet-50 text-violet-750 font-semibold px-3 py-1.5 rounded-lg border border-violet-100 w-fit">
                  <Users className="h-4 w-4 text-violet-600" />
                  {selectedVereda.beneficiariasCount} Mujeres Vinculadas
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold uppercase tracking-wider">
                    <AlignLeft className="h-3.5 w-3.5 text-violet-600" />
                    Programa Veredal Principal
                  </span>
                  <p className="text-sm font-semibold text-gray-900 leading-snug">
                    {selectedVereda.actividad}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold uppercase tracking-wider">
                    <Calendar className="h-3.5 w-3.5 text-violet-600" />
                    Horario de Encuentros
                  </span>
                  <p className="text-sm text-gray-800">
                    {selectedVereda.horario}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold uppercase tracking-wider">
                    <Briefcase className="h-3.5 w-3.5 text-violet-600" />
                    Coordinadora Veredal
                  </span>
                  <p className="text-sm font-semibold text-gray-900">
                    {selectedVereda.coordinadora}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold uppercase tracking-wider">
                    <MapPin className="h-3.5 w-3.5 text-violet-600" />
                    Punto de Encuentro
                  </span>
                  <p className="text-sm text-gray-800">
                    {selectedVereda.ubicacionSugerido}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-violet-50 border border-violet-100/50 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <p className="text-xs text-violet-800 leading-relaxed max-w-md">
                ¿Vives en la vereda <strong>{selectedVereda.nombre}</strong> y deseas vincularte de forma inmediata u obtener material para tus proyectos? ¡Te esperamos en los horarios asignados!
              </p>
              <a
                href="https://wa.me/573125862083?text=Hola,%20quisiera%20inscribirme%20al%20taller%20de%20la%20vereda%20de%2520Sibat%25C3%25A9"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 bg-violet-750 hover:bg-violet-800 text-white font-medium text-xs rounded-lg py-2 px-4 shadow transition-colors block"
              >
                Inscribirme Veredal
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* OUR TIMELINE (Vertical Scrollable) */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-bold text-violet-700 uppercase tracking-widest block">
            Trayectoria histórica
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 font-semibold">
            Nuestra Trayectoria de Trascendencia
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Un pequeño paso hace 15 años plantó la semilla de una transformación indomable para el municipio de Sibaté.
          </p>
        </div>

        <div className="relative border-l border-violet-150 pl-6 sm:pl-10 max-w-3xl mx-auto text-left space-y-8">
          {TIMELINE_DATA.map((milestone, idx) => (
            <motion.div
              key={milestone.ano}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ delay: idx * 0.1 }}
              className="relative space-y-2 group"
            >
              {/* Dot badge indicator */}
              <span className="absolute -left-[35px] sm:-left-[51px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white border-2 border-violet-600 ring-4 ring-violet-50 transition-all group-hover:scale-125" />

              <span className="inline-block text-xs font-bold text-violet-700 bg-violet-100 rounded-full px-2.5 py-0.5 font-mono">
                {milestone.ano}
              </span>
              <h3 className="text-lg font-bold text-gray-950 font-sans group-hover:text-violet-700 transition-colors">
                {milestone.titulo}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {milestone.descripcion}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to action "¿Quieres ser parte del cambio?" */}
      <section className="rounded-2xl bg-gradient-to-br from-violet-900 to-violet-950 text-white p-6 sm:p-10 text-left relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-10" />
        <div className="relative max-w-xl space-y-4">
          <h3 className="text-xl sm:text-2xl font-serif font-semibold">
            ¿Quieres ser parte activa de nuestro cambio?
          </h3>
          <p className="text-sm text-violet-100 leading-relaxed">
            Existen tres formas preciosas de contribuir a que sigamos expandiéndonos: capacítate en nuestros talleres gratuitos, comercializa tus propias creaciones en el Mercado, o conviértete en multiplicadora de la Ruta de Protección en tu vecindario.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="tel:3125862083"
              className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-gray-950 font-bold text-xs rounded-lg py-2.5 px-4 transition-colors"
            >
              Llamar para Registrarme
            </a>
            <a
              href="https://wa.me/573125862083?text=Hola,%20soy%20de%20Sibat%C3%A9%20y%20quiero%20apoyar%20como%20multiplicadora."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-violet-800 hover:bg-violet-700 text-white font-medium text-xs rounded-lg py-2.5 px-4 transition-colors border border-violet-600/30"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
