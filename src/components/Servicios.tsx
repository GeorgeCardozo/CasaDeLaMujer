import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { HeartHandshake, Scale, Cpu, Sparkles, User, Calendar, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { SERVICES_DATA, VEREDAS_DATA } from '../data';
import { ServiceItem } from '../types';

export default function Servicios() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('psicosocial');
  
  // Registration form inputs
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [servicioElegido, setServicioElegido] = useState('psicosocial');
  const [vereda, setVereda] = useState('Romeral');
  const [mensaje, setMensaje] = useState('');
  const [consentimiento, setConsentimiento] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const selectedService = SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];

  // Helper to map icon names to Lucide elements safely
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartHandshake':
        return <HeartHandshake className="h-6 w-6" />;
      case 'Scale':
        return <Scale className="h-6 w-6" />;
      case 'Cpu':
        return <Cpu className="h-6 w-6" />;
      case 'Sparkles':
        return <Sparkles className="h-6 w-6" />;
      default:
        return <HeartHandshake className="h-6 w-6" />;
    }
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre || !telefono || !consentimiento) return;
    
    // Process inquiry (simulated local save to localStorage for historical data)
    const newInquiry = {
      id: Date.now().toString(),
      nombre,
      telefono,
      servicioElegido,
      vereda,
      mensaje,
      fecha: new Date().toLocaleDateString()
    };

    const currentInquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
    localStorage.setItem('inquiries', JSON.stringify([...currentInquiries, newInquiry]));

    setEnviado(true);
  };

  const resetForm = () => {
    setNombre('');
    setTelefono('');
    setServicioElegido('psicosocial');
    setVereda('Romeral');
    setMensaje('');
    setConsentimiento(false);
    setEnviado(false);
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Page Header */}
      <div className="space-y-2 text-left">
        <span className="text-xs font-bold text-violet-700 uppercase tracking-widest">
          Nuestros Espacios
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif text-gray-950 font-semibold tracking-tight">
          Portafolio de Servicios y Formación
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl">
          Programas de acompañamiento gratuitos liderados por profesionales del municipio para redefinir tu futuro de forma autónoma.
        </p>
      </div>

      {/* Services Grid (Clickable selectors) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SERVICES_DATA.map((service) => {
          const isSelected = selectedServiceId === service.id;
          return (
            <button
              key={service.id}
              onClick={() => setSelectedServiceId(service.id)}
              className={`text-left p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-violet-700 text-white border-violet-700 shadow-lg shadow-violet-100 scale-[1.02]'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-violet-300'
              }`}
            >
              <div className="space-y-4">
                <div className={`p-3 rounded-xl w-fit ${isSelected ? 'bg-violet-600 text-white' : 'bg-violet-50 text-violet-700'}`}>
                  {getServiceIcon(service.icono)}
                </div>
                <h3 className="font-semibold text-lg leading-tight tracking-tight">{service.titulo}</h3>
                <p className={`text-xs leading-relaxed ${isSelected ? 'text-violet-100' : 'text-gray-550'}`}>
                  {service.descripcion.substring(0, 95)}...
                </p>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider mt-4 block ${isSelected ? 'text-amber-300' : 'text-violet-700'}`}>
                {isSelected ? 'Mostrando Detalles' : 'Ver Detalles del Espacio'}
              </span>
            </button>
          );
        })}
      </section>

      {/* Detailed Selected Service Panel */}
      <section className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-violet-700 uppercase tracking-widest block font-mono">
                Sede Central Sibaté
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-gray-950 font-semibold leading-tight">
                {selectedService.titulo}
              </h2>
              <p className="text-sm sm:text-base text-gray-650 leading-relaxed">
                {selectedService.descripcion}
              </p>
            </div>

            {/* Inclusions */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                ¿Qué incluye este espacio de transformación?
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedService.puntosClave.map((punto, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="h-4.5 w-4.5 text-violet-600 shrink-0 mt-0.5" />
                    <span>{punto}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Service Meta Cards */}
          <div className="lg:col-span-5 bg-violet-50 rounded-2xl p-6 border border-violet-100 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-violet-800 uppercase tracking-widest font-mono">
                Logística e Inscripción
              </h4>

              <div className="space-y-4 text-sm text-gray-800">
                <div className="flex items-start gap-3">
                  <User className="h-4.5 w-4.5 text-violet-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs text-gray-400 font-semibold uppercase">Encargada/o Directa</span>
                    <span className="font-semibold">{selectedService.coordinador}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="h-4.5 w-4.5 text-violet-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs text-gray-400 font-semibold uppercase">Horario de Atención</span>
                    <span>{selectedService.horarios}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-4.5 w-4.5 text-violet-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs text-gray-400 font-semibold uppercase">Sede de Encuentros</span>
                    <span>{selectedService.lugar}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setServicioElegido(selectedService.id);
                const formElement = document.getElementById('registro-servicio-form');
                if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-3 bg-violet-700 hover:bg-violet-800 text-white font-semibold text-xs rounded-xl shadow transition-colors text-center uppercase tracking-wider cursor-pointer"
            >
              Inscribirme Online o Consultar
            </button>
          </div>
        </div>
      </section>

      {/* Online Registration & Inquiry Form */}
      <section id="registro-servicio-form" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4 text-left">
        {/* Decorative / Reassurance Column */}
        <div className="lg:col-span-5 bg-gradient-to-tr from-violet-900 to-indigo-900 rounded-3xl text-white p-6 sm:p-8 flex flex-col justify-between shadow-xl">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-violet-500/20 px-3 py-1 text-xs font-semibold text-violet-200 border border-violet-500/30 w-fit">
              100% Cifrado y Seguro
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-semibold leading-tight">
              Anotación Amigable & Total Confidencialidad
            </h3>
            <p className="text-sm text-violet-100 leading-relaxed">
              Tus datos son almacenados en un entorno de máxima discreción. Ningún miembro externo de la comunidad puede acceder a este registro. Tu seguridad es lo primero.
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-violet-800">
            <div className="flex gap-3.5 items-start text-xs text-violet-200 leading-relaxed">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <p>Seguimiento individual por la psicóloga de cabecera.</p>
            </div>
            <div className="flex gap-3.5 items-start text-xs text-violet-200 leading-relaxed">
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <p>Cupos y materiales subvencionados por Sibaté Equidad.</p>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7 bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          {!enviado ? (
            <form onSubmit={handleInquirySubmit} className="space-y-5">
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-gray-950 font-sans">
                  Formulario de Inscripción Municipal
                </h3>
                <p className="text-xs text-gray-405">
                  Diligencia este registro de intenciones confidencial para apartar tu plaza.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Nombre */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="fullName" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                    Nombre Completo (O Seudónimo)
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej: Rosa Elvira"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-sans focus:border-violet-600 focus:outline-none"
                  />
                </div>

                {/* Telefono */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="phoneNumber" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                    Teléfono Celular de Contacto
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    required
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="Ej: 3125862083"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-sans focus:border-violet-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Servicio */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="serviceSelect" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                    Espacio Académico u Orientación
                  </label>
                  <select
                    id="serviceSelect"
                    value={servicioElegido}
                    onChange={(e) => setServicioElegido(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-sans focus:border-violet-600 focus:outline-none"
                  >
                    {SERVICES_DATA.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.titulo}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Vereda */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="veredaSelect" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                    Lugar de Residencia (Vereda)
                  </label>
                  <select
                    id="veredaSelect"
                    value={vereda}
                    onChange={(e) => setVereda(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-sans focus:border-violet-600 focus:outline-none"
                  >
                    <option value="Sibaté Centro">Casco Urbano (Centro)</option>
                    {VEREDAS_DATA.map((v) => (
                      <option key={v.id} value={v.nombre}>
                        Vereda {v.nombre}
                      </option>
                    ))}
                    <option value="Otra">Otra vereda / Vecindario</option>
                  </select>
                </div>
              </div>

              {/* Mensaje */}
              <div className="space-y-1.5 text-left">
                <label htmlFor="messageText" className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                  Comentario / Situación (Opcional - Breve)
                </label>
                <textarea
                  id="messageText"
                  rows={3}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Escribe aquí si tienes días específicos libres o requerimientos de movilidad..."
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-sans focus:border-violet-600 focus:outline-none"
                />
              </div>

              {/* Consentimiento */}
              <div className="flex items-start gap-2.5 pt-1 text-left">
                <input
                  type="checkbox"
                  id="privacyConsent"
                  required
                  checked={consentimiento}
                  onChange={(e) => setConsentimiento(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500"
                />
                <label htmlFor="privacyConsent" className="text-xs text-gray-550 leading-relaxed font-medium">
                  Confirmo haber rellenado de forma libre mis datos. Acepto que me llamen o escriban confidencialmente al número aportado respetando la Ley 1581 de Protección de Datos Personales (Hábeas Data).
                </label>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white font-semibold text-sm py-3 px-6 shadow shadow-violet-100 transition-colors uppercase tracking-wider cursor-pointer"
              >
                Enviar Solicitud Confidencial
                <Send className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="py-12 px-6 text-center space-y-6"
            >
              <div className="h-16 w-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-50">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-serif text-gray-950 font-bold">
                  ¡Inscripción Recibida Exitosamente!
                </h3>
                <p className="text-sm text-gray-550 max-w-sm mx-auto">
                  Gracias por tu confianza, <strong>{nombre || 'Estimada Vecina'}</strong>. Hemos remitido tus intenciones a la coordinadora del área de <strong>{SERVICES_DATA.find(s=>s.id === servicioElegido)?.titulo}</strong>.
                </p>
                <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 font-mono text-left max-w-sm mx-auto text-xs space-y-1.5 text-gray-600 mt-4">
                  <p>✔ Solicitud ID: INQ-{Date.now().toString().slice(-6)}</p>
                  <p>✔ Teléfono: {telefono}</p>
                  <p>✔ Área: {SERVICES_DATA.find(s=>s.id === servicioElegido)?.titulo}</p>
                  <p>✔ Territorio: {vereda}</p>
                  <p>✔ Estado: Pendiente de contacto discreto</p>
                </div>
              </div>
              <button
                onClick={resetForm}
                className="inline-block py-2 px-5 bg-white text-violet-700 hover:bg-violet-50 border border-violet-100 rounded-xl text-xs font-semibold"
              >
                Hacer otro registro para mi vecina
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
