import { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Phone, HelpCircle, HeartHandshake, AlertTriangle, ChevronRight, MapPin, Building, Activity } from 'lucide-react';
import { VIOLENCIOMETRO_DATA } from '../data';

export default function Rutas() {
  // Violenciómetro selected checklist state
  const [markedSigns, setMarkedSigns] = useState<string[]>([]);
  const [showAssessment, setShowAssessment] = useState(false);

  const toggleSign = (id: string) => {
    if (markedSigns.includes(id)) {
      setMarkedSigns(markedSigns.filter((s) => s !== id));
    } else {
      setMarkedSigns([...markedSigns, id]);
    }
  };

  // Assess risk factor
  const calculateRisk = () => {
    if (markedSigns.length === 0) return { title: 'Sin Riesgo Manifestado', text: 'No has marcado ninguna señal de peligro. Sin embargo, mantente siempre informada de tus derechos y apoya a tus vecinas.', color: 'text-gray-550 bg-slate-50 border-slate-250', button: false };

    // Check if any marked sign is red level ("peligro")
    const markedObjects = VIOLENCIOMETRO_DATA.filter(sign => markedSigns.includes(sign.id));
    const hasRed = markedObjects.some(item => item.nivel === 'peligro');
    const hasAmber = markedObjects.some(item => item.nivel === 'alerta');

    if (hasRed) {
      return {
        title: 'RIESGO ALTO / EXTREMO (Peligro)',
        text: '¡Atención Urgente! Has manifestado experimentar agresiones de nivel crítico. Tu integridad o tu vida están bajo amenaza inminente. Por favor, comunícate de inmediato con la Patrulla Púrpura (312 586 2083) o sal de esa vivienda hacia un refugio seguro.',
        color: 'text-rose-900 bg-rose-50 border-rose-200',
        button: true
      };
    }

    if (hasAmber) {
      return {
        title: 'RIESGO MODERADO / ALTA ALERTA',
        text: '¡Reacciona a Tiempo! Las agresiones marcadas demuestran que el ciclo de maltrato psicológico y control está en aumento alarmante. No lo naturalices. Reserva una cita de Apoyo Psicosocial confidencial e infórmate en la Casa de la Mujer.',
        color: 'text-amber-900 bg-amber-50 border-amber-200',
        button: false
      };
    }

    return {
      title: 'RIESGO LEVE / ATENCIÓN INICIAL',
      text: 'Ten Precaución. Experimentas comportamientos controladores o despectivos que son los primeros eslabones de la violencia. Te invitamos a conversar en nuestros Círculos de Palabra y fortalecer tu red comunitaria.',
      color: 'text-emerald-900 bg-emerald-50 border-emerald-250',
      button: false
    };
  };

  const assessmentResult = calculateRisk();

  return (
    <div className="space-y-12 pb-16">
      {/* Page Header */}
      <div className="space-y-2 text-left">
        <span className="text-xs font-bold text-rose-600 uppercase tracking-widest flex items-center gap-1">
          <ShieldAlert className="h-4 w-4 animate-pulse" />
          Rutas de Protección de Género
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif text-gray-950 font-semibold tracking-tight">
          ¡No Estás Sola, Sibaté Te Protege!
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl">
          Conoce detalladamente las directrices institucionales y judiciales que debes activar para resguardar tu vida, recibir auxilio médico gratuito e imponer órdenes de restricción.
        </p>
      </div>

      {/* Extreme Emergency Contacts Speed Dial */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Patrulla Púrpura */}
        <a
          href="tel:3125862083"
          className="p-5 rounded-2xl bg-gradient-to-br from-violet-800 to-violet-950 text-white text-left flex justify-between items-center group shadow-md"
        >
          <div className="space-y-1.5">
            <span className="block text-[10px] font-bold text-violet-300 uppercase tracking-widest">
              Línea Directa Sibaté
            </span>
            <h3 className="font-semibold text-lg">Patrulla Púrpura</h3>
            <span className="block font-sans text-xl font-extrabold text-amber-300 font-mono tracking-wider">
              312 586 2083
            </span>
          </div>
          <div className="p-3 bg-violet-750 text-white rounded-xl group-hover:scale-110 transition-transform">
            <Phone className="h-5 w-5" />
          </div>
        </a>

        {/* Policia Nacional Sibaté */}
        <a
          href="tel:6017250109"
          className="p-5 rounded-2xl bg-white border border-gray-200 text-gray-700 text-left flex justify-between items-center group shadow-sm"
        >
          <div className="space-y-1.5">
            <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Estación Urbana
            </span>
            <h3 className="font-semibold text-lg text-gray-950">Policía Sibaté</h3>
            <span className="block font-sans text-xl font-bold text-violet-700 font-mono tracking-wider">
              (601) 725 0109
            </span>
          </div>
          <div className="p-3 bg-slate-100 text-slate-700 rounded-xl group-hover:scale-110 transition-transform">
            <Phone className="h-5 w-5" />
          </div>
        </a>

        {/* Linea Nacional de Mujeres */}
        <a
          href="tel:155"
          className="p-5 rounded-2xl bg-rose-50 border border-rose-100 text-rose-900 text-left flex justify-between items-center group shadow-sm animate-pulse"
        >
          <div className="space-y-1.5">
            <span className="block text-[10px] font-bold text-rose-600 uppercase tracking-widest">
              Nacional Gratuita
            </span>
            <h3 className="font-semibold text-lg text-gray-950">Línea Púrpura 155</h3>
            <span className="block font-sans text-xl font-bold text-rose-600 font-mono tracking-wider">
              Marcación 155
            </span>
          </div>
          <div className="p-3 bg-rose-600 text-white rounded-xl group-hover:scale-110 transition-transform">
            <Phone className="h-5 w-5" />
          </div>
        </a>
      </section>

      {/* Flowchart step-by-step route */}
      <section className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-8 text-left">
        <div>
          <span className="text-xs font-bold text-violet-700 uppercase tracking-widest block font-mono">
            Protocolo de Intervención Legal
          </span>
          <h2 className="text-2xl font-serif text-gray-950 font-semibold mt-1">
            Ruta Integral Paso a Paso
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Sigue este protocolo estandarizado para alejar el peligro y registrar tu denuncia de manera indudable frente a los jueces.
          </p>
        </div>

        {/* Steps Flow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Step 1 */}
          <div className="space-y-4 relative">
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4">
              <span className="h-9 w-9 bg-violet-600 text-white rounded-full flex items-center justify-center font-mono font-bold text-sm shadow">
                1
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-gray-950">Ponte a Salvo</h3>
              <p className="text-xs sm:text-sm text-gray-655 leading-relaxed">
                Ante cualquier agresión inminente, desaloja inmediatamente la habitación o el recinto de conflicto. Busca refugio con familiares, vecinas de alta confianza o corre hacia la portería más cercana. Tu vida vale más que cualquier objeto.
              </p>
            </div>
            {/* Visual connector for desktops */}
            <div className="hidden md:block absolute top-[52px] -right-4 text-violet-300 z-10 shrink-0">
              <ChevronRight className="h-6 w-6" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="space-y-4 relative">
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4">
              <span className="h-9 w-9 bg-violet-600 text-white rounded-full flex items-center justify-center font-mono font-bold text-sm shadow">
                2
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-gray-950">Valoración Médica</h3>
              <p className="text-xs sm:text-sm text-gray-655 leading-relaxed">
                Si te propinaron agresiones físicas, dirígete de inmediato al <strong>E.S.E. Hospital Mario Gaitán Yanguas de Sibaté</strong>. Los médicos examinan tus lesiones de forma gratuita y expiden el dictamen pericial indispensable para la querella.
              </p>
            </div>
            {/* Visual connector for desktops */}
            <div className="hidden md:block absolute top-[52px] -right-4 text-violet-300 z-10 shrink-0">
              <ChevronRight className="h-6 w-6" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="space-y-4">
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl space-y-4">
              <span className="h-9 w-9 bg-violet-600 text-white rounded-full flex items-center justify-center font-mono font-bold text-sm shadow">
                3
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-gray-950">Denuncia y Alejamiento</h3>
              <p className="text-xs sm:text-sm text-gray-655 leading-relaxed">
                Instaura la denuncia en la <strong>Comisaría de Familia de Sibaté</strong> (frente a la Alcaldía) o en el Centro de Justicia. Los delegados emitirán de oficio una <strong>medida preventiva de desalojo</strong> para retirar temporalmente al agresor del predio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE VIOLENCIOMETRO */}
      <section className="bg-slate-50 border border-slate-105 rounded-3xl p-6 sm:p-8 space-y-6 text-left">
        <div className="space-y-2">
          <span className="bg-violet-100 text-violet-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">
            Autoevaluación confidencial
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif text-gray-900 font-semibold">
            Violenciómetro Interactivo Digital
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-xl">
            La violencia no empieza de repente; escala sutilmente. Identifica las alertas marcando los comportamientos que has detectado en tu relación actual o pasada:
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left panel: Interactive sign checks */}
          <div className="lg:col-span-7 space-y-3.5 max-h-[500px] overflow-y-auto pr-2">
            {VIOLENCIOMETRO_DATA.map((item) => {
              const isMarked = markedSigns.includes(item.id);
              const colorClass =
                item.nivel === 'preocupacion'
                  ? 'border-emerald-100 group-hover:border-emerald-300'
                  : item.nivel === 'alerta'
                  ? 'border-amber-100 group-hover:border-amber-300'
                  : 'border-rose-100 group-hover:border-rose-300';

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    toggleSign(item.id);
                    setShowAssessment(true);
                  }}
                  className={`w-full text-left p-4 rounded-xl border bg-white transition-all flex items-center gap-3.5 group cursor-pointer ${
                    isMarked ? 'bg-indigo-50/50 border-violet-500 shadow-sm' : colorClass
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isMarked}
                    readOnly
                    className="h-4.5 w-4.5 rounded border-gray-300 text-violet-600 focus:ring-violet-500"
                  />
                  <div className="space-y-1">
                    <div className="flex gap-2 items-center">
                      <span
                        className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${
                          item.nivel === 'preocupacion'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.nivel === 'alerta'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {item.nivel}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-gray-900 leading-tight">
                      {item.signo}
                    </p>
                  </div>
                </button>
              );
            })}
            <div className="flex justify-end pt-2">
              <button
                onClick={() => {
                  setMarkedSigns([]);
                  setShowAssessment(false);
                }}
                className="text-xs text-gray-400 hover:text-gray-600 hover:underline cursor-pointer"
              >
                Limpiar autoevaluación
              </button>
            </div>
          </div>

          {/* Right panel: Assessment results */}
          <div className="lg:col-span-5 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-4 space-y-6">
            <h3 className="text-base sm:text-lg font-bold text-gray-950 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-violet-600" />
              Resultado de Diagnóstico de Riesgo
            </h3>

            {showAssessment ? (
              <div className="space-y-5">
                <div className={`p-4 rounded-xl border font-mono text-left space-y-2 ${assessmentResult.color}`}>
                  <span className="block text-xs font-semibold uppercase tracking-wider">
                    {assessmentResult.title}
                  </span>
                  <p className="text-xs leading-normal">
                    {assessmentResult.text}
                  </p>
                </div>

                {assessmentResult.button && (
                  <a
                    href="tel:3125862083"
                    className="block w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-center text-xs rounded-xl shadow transition-colors uppercase tracking-wider"
                  >
                    Llamar Urgente Patrulla Púrpura (312 586 2083)
                  </a>
                )}

                <div className="space-y-3 pt-3 border-t border-gray-100 text-left">
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                    Consejos Generales de Prevención:
                  </p>
                  <ul className="space-y-2 text-xs text-gray-600">
                    <li className="flex gap-2">
                      <span className="text-violet-500 font-bold select-none">•</span>
                      <span>Configura contraseñas seguras en tu teléfono celular y activa la navegación de incógnito.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-violet-500 font-bold select-none">•</span>
                      <span>Ten lista una pequeña maleta oculta con documentos de identidad tuyos y de tus hijos.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-violet-500 font-bold select-none">•</span>
                      <span>Pacta una palabra clave discreta con una vecina de confianza para avisarle si necesitas policía.</span>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-gray-400 space-y-3">
                <HelpCircle className="h-12 w-12 mx-auto text-gray-300" />
                <p className="text-xs max-w-xs mx-auto leading-relaxed">
                  Haz clic en las casillas a la izquierda que correspondan con tu experiencia vivida para generar tu análisis confidencial personalizado.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Directory of Sibaté Protection Places */}
      <section className="space-y-6">
        <h2 className="text-2xl font-serif text-gray-950 font-bold text-left">
          Directorio Físico de Protección Jurídica
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Lugar 1: Comisaria */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="p-3 bg-violet-100 text-violet-700 rounded-xl w-fit">
              <Building className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-950 text-base sm:text-lg">Comisaría de Familia Sibaté</h3>
              <p className="text-xs text-gray-500 mt-0.5">Sede Administrativa Municipal</p>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              Es la instancia prioritaria para radicación de medidas de alejamiento provisionales, actas de manutención y custodia.
            </p>
            <div className="pt-2 border-t border-slate-50 space-y-1.5 text-xs text-gray-500 font-mono">
              <p>📍 Dirección: Calle 7 # 6-21, Sibaté (Frente a la plaza principal)</p>
              <p>⏰ Horario: Lun a Vie 8:00 AM – 5:00 PM</p>
            </div>
          </div>

          {/* Lugar 2: Casa de Justicia */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="p-3 bg-slate-100 text-slate-700 rounded-xl w-fit">
              <Building className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-950 text-base sm:text-lg">Casa de Justicia</h3>
              <p className="text-xs text-gray-500 mt-0.5">Sector San Juan</p>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              Agrupa conciliadores en equidad, inspecciones policiales y centro de mediación comunitaria para solventar querellas de convivencia.
            </p>
            <div className="pt-2 border-t border-slate-50 space-y-1.5 text-xs text-gray-500 font-mono">
              <p>📍 Dirección: Calle 16 con Carrera 6a, Barrio San Juan</p>
              <p>⏰ Horario: Lun a Vie 8:00 AM – 4:30 PM (Jornada Continua)</p>
            </div>
          </div>

          {/* Lugar 3: Urgencias Médicas */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="p-3 bg-rose-50 text-rose-600 rounded-xl w-fit">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-950 text-base sm:text-lg">Urgencias Hospital de Sibaté</h3>
              <p className="text-xs text-gray-500 mt-0.5">Mario Gaitán Yanguas</p>
            </div>
            <p className="text-xs text-gray-650 leading-relaxed">
              Atención médica pericial ininterrumpida las 24 horas del día. Esfera con cobertura total de primeros auxilios y dictámenes legales.
            </p>
            <div className="pt-2 border-t border-slate-50 space-y-1.5 text-xs text-gray-500 font-mono">
              <p>📍 Dirección: Carrera 7 # 11 - 50, Sibaté, Cundinamarca</p>
              <p>⏰ Horario: Abierto las 24 horas del día / urgencias del Sisbén</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
