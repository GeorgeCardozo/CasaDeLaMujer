import { motion } from 'motion/react';
import { Heart, Brain, Sparkles, ShieldCheck, ArrowRight, Award, MapPin, Smile } from 'lucide-react';
import { Tab } from '../types';
import courtyardBg from '../../assets/patio_colonial_real.jpg';
import oficinaBg from '../../assets/oficina_administracion.jpg';
import tallerBg from '../../assets/taller_confeccion.jpg';

interface InicioProps {
  onNavigate: (tab: Tab) => void;
  onOpenHelp: () => void;
}

export default function Inicio({ onNavigate, onOpenHelp }: InicioProps) {
  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section 
        className="relative overflow-hidden rounded-3xl text-white shadow-2xl bg-cover bg-center min-h-[420px] flex items-center"
        style={{ backgroundImage: `url(${courtyardBg})` }}
      >
        {/* Neutral dark overlays to keep natural courtyard colors while ensuring text readability */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

        <div className="relative z-10 max-w-3xl p-6 sm:p-10 lg:p-16 space-y-6 text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-3.5 py-1 text-sm font-semibold text-white border border-white/20">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Sede Principal Abierta • Sibaté Centro
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold tracking-tight leading-tight">
            Un espacio seguro para tu <span className="text-amber-400 font-sans italic">crecimiento</span>, bienestar y felicidad
          </h1>
          <p className="text-base sm:text-lg text-slate-100 max-w-xl leading-relaxed">
            Acompañamos a las mujeres del casco urbano y cada vereda de Sibaté a edificar su proyecto de vida autónomo, sano y libre de violencia de género.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => onNavigate('servicios')}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-semibold px-6 py-3.5 transition-all shadow-lg hover:shadow-xl hover:translate-y-[-1px] cursor-pointer"
            >
              Explorar Servicios
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onOpenHelp}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium px-6 py-3.5 transition-all border border-rose-500/20 hover:scale-[1.02] cursor-pointer"
            >
              <ShieldCheck className="h-5 w-5 animate-pulse" />
              Pedir Ayuda (Urgente)
            </button>
          </div>
        </div>
      </section>

      {/* Nuestra Esencia */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-violet-50 text-left">
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs font-bold text-violet-700 uppercase tracking-widest block font-mono">
            Nuestra Esencia
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif text-gray-955 font-semibold leading-tight">
            Comprometidas con todas las mujeres de Sibaté
          </h2>
          <p className="text-sm text-gray-650 leading-relaxed">
            En la Casa Social de la Mujer abrimos nuestras puertas a todas las mujeres mayores de 14 años. Somos un refugio y un motor para víctimas de violencia, madres cabeza de familia, mujeres rurales, personas con discapacidad y población LGBTIQ+.
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
              <div className="h-2 w-2 rounded-full bg-violet-600 shrink-0" />
              <span>Inclusión y respeto a la diversidad veredal y urbana.</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
              <div className="h-2 w-2 rounded-full bg-violet-600 shrink-0" />
              <span>Empoderamiento económico mediante el desarrollo productivo autónomo.</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-gray-700 font-medium">
              <div className="h-2 w-2 rounded-full bg-violet-600 shrink-0" />
              <span>Defensa de derechos, justicia y orientación psicosocial integral.</span>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 aspect-video lg:aspect-[4/3] bg-slate-50">
            <img
              src={oficinaBg}
              alt="Personal de la Casa de la Mujer de Sibaté en atención"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Strategic Lines (Nuestra Ruta de Bienestar) */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-violet-700 uppercase tracking-widest block">
            Ejes Estratégicos
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 font-semibold">
            Nuestra Ruta de Bienestar
          </h2>
          <p className="text-sm text-gray-500">
            Diseñamos herramientas dinámicas para nutrir todas las facetas del crecimiento de las mujeres rurales o urbanas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Linea 1: Bienestar */}
          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm hover:shadow-md transition-all text-left flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="p-3 bg-violet-100 text-violet-700 rounded-xl w-fit">
                <Brain className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-950">Bienestar Integral</h3>
              <p className="text-sm text-gray-650 leading-relaxed">
                Acompañamiento clínico integral, círculos de sanación emocional, defensa de derechos y consultoría clínica para reestructurar la paz mental y personal de nuestras mujeres.
              </p>
            </div>
            <button
              onClick={() => onNavigate('servicios')}
              className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-violet-700 hover:text-violet-800 transition-colors pt-2 border-t border-violet-50 cursor-pointer"
            >
              Conocer apoyo terapéutico
              <ArrowRight className="h-3 w-3" />
            </button>
          </motion.div>

          {/* Linea 2: Productividad */}
          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm hover:shadow-md transition-all text-left flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="p-3 bg-amber-50 text-amber-700 rounded-xl w-fit">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-950">Productividad</h3>
              <p className="text-sm text-gray-650 leading-relaxed">
                Trazamos rutas de emancipación económica mediante la confección textil, orfebrería artesanal, uso intensivo de tecnologías digitales y la vitrina comercial en el Mercado con Propósito.
              </p>
            </div>
            <button
              onClick={() => onNavigate('mercado')}
              className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800 transition-colors pt-2 border-t border-amber-50 cursor-pointer"
            >
              Visitar el Mercado con Propósito
              <ArrowRight className="h-3 w-3" />
            </button>
          </motion.div>

          {/* Linea 3: Felicidad */}
          <motion.div
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm hover:shadow-md transition-all text-left flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="p-3 bg-indigo-50 text-indigo-700 rounded-xl w-fit">
                <Smile className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-950">Felicidad y Recreación</h3>
              <p className="text-sm text-gray-650 leading-relaxed">
                Fomentamos el goce efectivo a través de la formación artística, lectura violeta, bailes comunales y espacios estimulantes para revivir el esparcimiento comunitario y el respeto propio.
              </p>
            </div>
            <button
              onClick={() => onNavigate('ejes')}
              className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-800 transition-colors pt-2 border-t border-indigo-50 cursor-pointer"
            >
              Explorar bento de actividades
              <ArrowRight className="h-3 w-3" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Ruta Integral de Protección Banner */}
      <section className="rounded-2xl bg-rose-50 border border-rose-100 p-6 sm:p-8 text-left grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            Ruta Integral de Protección
          </span>
          <h3 className="text-xl sm:text-2xl font-serif text-gray-950 font-semibold leading-tight">
            ¿Sufres agresiones o violencia de género? ¡Actúa ya!
          </h3>
          <p className="text-sm text-gray-605 leading-relaxed">
            Hemos concertado con la administración de Sibaté la puesta en marcha de un cerco judicial y médico rápido. Conoce tus derechos legales, ponte en salvaguarda y convoca las patrullas policiales de emergencia especializadas en enfoque de género.
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 w-full">
          <button
            onClick={() => onNavigate('rutas')}
            className="w-full text-center py-3 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white font-medium text-sm rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
          >
            Ver Guía de Protección
          </button>
          <button
            onClick={onOpenHelp}
            className="w-full text-center py-3 bg-white hover:bg-rose-100 border border-rose-200 text-rose-700 font-medium text-sm rounded-xl transition-colors cursor-pointer"
          >
            Denunciar por Teléfono
          </button>
        </div>
      </section>

      {/* Impact Indicators */}
      <section className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <span className="block text-3xl sm:text-4xl font-extrabold text-violet-800 font-mono">
              2,000+
            </span>
            <span className="block text-xs sm:text-sm font-medium text-gray-500">
              Mujeres Atendidas Anualmente
            </span>
          </div>

          <div className="space-y-1">
            <span className="block text-3xl sm:text-4xl font-extrabold text-violet-800 font-mono">
              6
            </span>
            <span className="block text-xs sm:text-sm font-medium text-gray-500">
              Veredas con Talleres Descentralizados
            </span>
          </div>

          <div className="space-y-1">
            <span className="block text-3xl sm:text-4xl font-extrabold text-violet-800 font-mono">
              100%
            </span>
            <span className="block text-xs sm:text-sm font-medium text-gray-500">
              Acompañamiento Confidencial
            </span>
          </div>

          <div className="space-y-1">
            <span className="block text-3xl sm:text-4xl font-extrabold text-violet-800 font-mono">
              12
            </span>
            <span className="block text-xs sm:text-sm font-medium text-gray-500">
              Programas y Oficios Activos
            </span>
          </div>
        </div>
      </section>

      {/* Location teaser */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white rounded-2xl border border-violet-50 p-6 sm:p-8 text-left">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-violet-700">
            <MapPin className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-widest text-violet-700">
              ¿Cómo Encontrarnos?
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-serif text-gray-900 font-semibold tracking-tight">
            Nuestra Casa de la Mujer es tu Refugio
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Te esperamos con los brazos abiertos en pleno centro urbano del municipio, con amplias salas de conferencias, un taller textil equipado con maquinaria profesional y el "Consultorio Violeta" para tus sesiones individuales.
          </p>
          <div className="space-y-2 text-xs font-mono text-gray-500">
            <p>📍 Dirección: Calle 6 # 5 - 43, Sibaté, Cundinamarca</p>
            <p>📞 Teléfono Fijo de Consultas: (601) 725 1121</p>
            <p>⏰ Horario al público: Lunes a Viernes 8:00 AM – 12:30 PM & 2:00 PM – 5:30 PM</p>
          </div>
        </div>

        <div 
          className="h-60 rounded-xl overflow-hidden border border-slate-205 relative bg-cover bg-center"
          style={{ backgroundImage: `url(${tallerBg})` }}
        >
          {/* Subtle overlay to guarantee text readability */}
          <div className="absolute inset-0 bg-slate-950/60" />
          <div className="absolute inset-0 flex flex-col justify-center items-center p-4 text-center text-white relative z-10">
            <Award className="h-10 w-10 text-amber-400 mb-2 animate-bounce" />
            <h4 className="font-semibold text-white text-sm">Sede Central - Sibaté Centro</h4>
            <p className="text-xs text-slate-200 max-w-xs mt-1">
              Frente a la Plazoleta de los Libertadores, al lado del Centro Administrativo del Municipio.
            </p>
            <span className="mt-3 inline-block px-3 py-1 bg-white/20 text-white backdrop-blur-md border border-white/25 rounded-full text-[10px] font-semibold uppercase font-sans">
              Edificio de Equidad y Familia
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
