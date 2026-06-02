import { Vereda, ServiceItem, Product, TimelineEvent, Testimonial, ViolenceSign } from './types';

// Veredas de Sibaté y sus programas descentralizados de la Casa de la Mujer
export const VEREDAS_DATA: Vereda[] = [
  {
    id: '1',
    nombre: 'Romeral',
    coordinadora: 'Rosa Elvira Moreno',
    horario: 'Martes y Jueves: 2:00 PM - 5:00 PM',
    actividad: 'Taller de Bordado y Tejido Ancestral',
    ubicacionSugerido: 'Salón Comunal Romeral Centro',
    beneficiariasCount: 48
  },
  {
    id: '2',
    nombre: 'El Peñón',
    coordinadora: 'Liliana Patricia Ruiz',
    horario: 'Miércoles: 9:00 AM - 12:00 PM',
    actividad: 'Emprendimiento Verde e Insumos Orgánicos',
    ubicacionSugerido: 'Escuela Rural El Peñón',
    beneficiariasCount: 32
  },
  {
    id: '3',
    nombre: 'Chacua',
    coordinadora: 'Gladys Marina López',
    horario: 'Lunes y Viernes: 1:30 PM - 4:30 PM',
    actividad: 'Confección y Moda Sostenible de Prendas de Abrigo',
    ubicacionSugerido: 'Salón Social de la Asociación de Mujeres de Chacua',
    beneficiariasCount: 56
  },
  {
    id: '4',
    nombre: 'San Miguel',
    coordinadora: 'Mercedes Inés Beltrán',
    horario: 'Jueves: 8:00 AM - 11:30 AM',
    actividad: 'Huerta Casera y Transformación de Alimentos Lácteos',
    ubicacionSugerido: 'Finca La Esperanza - Sector San Miguel',
    beneficiariasCount: 41
  },
  {
    id: '5',
    nombre: 'San Benito',
    coordinadora: 'Sonia Esperanza Gaitán',
    horario: 'Sábado: 9:00 AM - 1:00 PM',
    actividad: 'Taller de Liderazgo Comunitario y Oratoria',
    ubicacionSugerido: 'Salón Multiusos San Benito Rural',
    beneficiariasCount: 29
  },
  {
    id: '6',
    nombre: 'La Unión / Bradamonte',
    coordinadora: 'Yolanda Suárez',
    horario: 'Martes: 9:00 AM - 12:00 PM',
    actividad: 'Introducción al Uso de Tecnologías y Redes Sociales',
    ubicacionSugerido: 'Kiosco Digital de Bradamonte',
    beneficiariasCount: 35
  }
];

// Servicios de Bienestar y Empoderamiento Integral
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'psicosocial',
    titulo: 'Apoyo Psicosocial',
    descripcion: 'Espacio cálido y profesional enfocado en el fortalecimiento emocional, la sanación familiar y la superación de secuelas del ciclo de violencia de género.',
    icono: 'HeartHandshake',
    coordinador: 'Dra. Pilar Alexandra Torres (Psicóloga)',
    horarios: 'Lunes a Viernes de 8:00 AM a 5:00 PM',
    lugar: 'Sede Principal Casa de la Mujer - Consultorio Violeta',
    puntosClave: [
      'Atención psicológica individual y confidencial.',
      'Grupos de apoyo emocional y círculos de palabra.',
      'Talleres de autoestima, resiliencia y proyecto de vida.',
      'Primeros auxilios psicológicos disponibles sin cita previa.'
    ]
  },
  {
    id: 'juridica',
    titulo: 'Asesoría Jurídica',
    descripcion: 'Orientación legal y acompañamiento profesional para que conozcas tus derechos, gestiones procesos de alimentos, custodia, y medidas de protección efectivas.',
    icono: 'Scale',
    coordinador: 'Dr. Hernán Santiago Castro (Abogado de Familia)',
    horarios: 'Martes y Jueves de 8:00 AM a 1:00 PM (Previa asignación)',
    lugar: 'Sede Principal Casa de la Mujer - Oficina de Derechos',
    puntosClave: [
      'Asesoramiento en denuncias por violencia intrafamiliar.',
      'Orientación en procesos de divorcio y régimen de visitas.',
      'Apoyo en la redacción de tutelas y derechos de petición.',
      'Seguimiento y veeduría a medidas de alejamiento vigentes.'
    ]
  },
  {
    id: 'tecnologia',
    titulo: 'Capacitación en Tecnología',
    descripcion: 'Programas prácticos diseñados para eliminar la brecha digital de género, empoderando a mujeres desde el encendido del computador hasta la venta digital.',
    icono: 'Cpu',
    coordinador: 'Ing. Sandra Milena Fonseca (Tallerista TIC)',
    horarios: 'Miércoles y Viernes de 2:00 PM a 6:00 PM',
    lugar: 'Aula Tecnológica - Casa de la Mujer',
    puntosClave: [
      'Informática básica: Procesador de texto, archivos y navegación.',
      'Herramientas administrativas (Excel aplicado a microemprendimientos).',
      'Creación de páginas web, uso de correos corporativos.',
      'Marketing digital en redes sociales (WhatsApp Business e Instagram).'
    ]
  },
  {
    id: 'economia',
    titulo: 'Empoderamiento Económico',
    descripcion: 'Talleres técnicos productivos y de desarrollo empresarial enfocados en crear marcas propias sostenibles y abrir canales de comercialización.',
    icono: 'Sparkles',
    coordinador: 'Sra. Carmen Eugenia Ortiz (Maestra Artesana)',
    horarios: 'Martes y Miércoles de 9:00 AM a 4:30 PM',
    lugar: 'Taller Central de Manufacturas - Casa de la Mujer',
    puntosClave: [
      'Curso certificado de Costura Plana y Alta Confección.',
      'Arte de tejeduría en telar manual, crochet y bordados tradicionales.',
      'Mentoría de costos, administración y finanzas personales.',
      'Participación activa en el Mercado con Propósito y Ferias Locales.'
    ]
  }
];

// Productos artesanales de primerísima calidad elaborados por mujeres emprendedoras de Sibaté
export const PRODUCTS_DATA: Product[] = [
  {
    id: 'prod_1',
    nombre: 'Tote Bag "Resiliencia Flora"',
    precio: 45000,
    categoria: 'Bordados',
    artesana: 'Rosa Elvira Moreno',
    vereda: 'Romeral',
    descripcion: 'Bolsa de lona resistente de alta calidad, bordada a mano con hilos de algodón orgánico teñidos naturalmente. Representa la flora floral nativa de la meseta de Sibaté.',
    imagen: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600',
    stock: 5,
    destacado: true
  },
  {
    id: 'prod_2',
    nombre: 'Chalina Abrigo en Hilo Romeral',
    precio: 72000,
    categoria: 'Moda Sostenible',
    artesana: 'Mercedes Inés Beltrán',
    vereda: 'Romeral',
    descripcion: 'Chalina de tacto ultracaluroso, tejida a doble croché con materiales reciclados finamente suavizados. Perfecta para los fríos atardeceres de la Sabana de Bogotá.',
    imagen: 'https://images.unsplash.com/photo-1575844691290-7d7bbf1ba693?auto=format&fit=crop&q=80&w=600',
    stock: 3,
    destacado: true
  },
  {
    id: 'prod_3',
    nombre: 'Cojín Bordado "Tejido de Paz"',
    precio: 55000,
    categoria: 'Hogar',
    artesana: 'Gladys Marina López',
    vereda: 'Chacua',
    descripcion: 'Funda de cojín decorativo (45x45 cm) confeccionada en lino rústico, con un imponente diseño bordado a mano que narra la unión de las mujeres veredales.',
    imagen: 'https://images.unsplash.com/photo-1620755965457-f6b4cc18e6e0?auto=format&fit=crop&q=80&w=600',
    stock: 7,
    destacado: false
  },
  {
    id: 'prod_4',
    nombre: 'Pashmina Étnica Tejida en Telar',
    precio: 85000,
    categoria: 'Moda Sostenible',
    artesana: 'Sonia Esperanza Gaitán',
    vereda: 'San Benito',
    descripcion: 'Exclusiva pashmina con flecos tradicionales, elaborada en telar manual de madera de pino. Un accesorio atemporal que rescata técnicas centenarias.',
    imagen: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600',
    stock: 4,
    destacado: true
  },
  {
    id: 'prod_5',
    nombre: 'Delantal de Cocina "Amor Hortícola"',
    precio: 38000,
    categoria: 'Hogar',
    artesana: 'Clara Viviana Soler',
    vereda: 'El Peñón',
    descripcion: 'Delantal de dril impermeable de alta resistencia con hermosos apliques florales, ideal para trabajos de huerta comunitaria o cocina artística. Cuenta con tres bolsillos integrados.',
    imagen: 'https://images.unsplash.com/photo-1534653299134-96a171b61581?auto=format&fit=crop&q=80&w=600',
    stock: 8,
    destacado: false
  },
  {
    id: 'prod_6',
    nombre: 'Portacosméticos "Sibaté Florece"',
    precio: 25000,
    categoria: 'Accesorios',
    artesana: 'Yolanda Suárez',
    vereda: 'Bradamonte',
    descripcion: 'Neceser para accesorios con cremallera reforzada y forro interno impermeable. Decorado con bordados sutiles elaborados en jornadas comunitarias.',
    imagen: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600',
    stock: 12,
    destacado: false
  }
];

// Eventos de trayectoria histórica de la Casa de la Mujer de Sibaté
export const TIMELINE_DATA: TimelineEvent[] = [
  {
    ano: '2008',
    titulo: 'Unión Voluntaria y Semilla',
    descripcion: 'Un grupo de 15 mujeres de Sibaté, liderado por líderes comunitarias de las veredas Romeral y Chacua, funda la primera colectiva de apoyo mutuo para frenar los índices de violencia intrafamiliar imperantes en su época.'
  },
  {
    ano: '2012',
    titulo: 'Reconocimiento y Apertura de Sede',
    descripcion: 'La Alcaldía de Sibaté formaliza un espacio físico autónomo. Nace el primer programa de capacitación en costura y confección básica, convirtiéndose en el refugio productivo pionero del municipio.'
  },
  {
    ano: '2018',
    titulo: 'La Ruta Integral de Protección de Sibaté',
    descripcion: 'Se lanza formalmente la Red de Apoyo Psicosocial Integral y se pacta con la Policía Nacional la movilización directa de la "Patrulla Púrpura", fortaleciendo la ruta de atención legal y emergencias inmediatas.'
  },
  {
    ano: '2023',
    titulo: 'Nacimiento del Mercado con Propósito',
    descripcion: 'Se consolida la plataforma de comercialización justa en línea y a través de ferias regionales, permitiendo que artesanas rurales reciban el 100% del valor de su producción sin intermediarios.'
  },
  {
    ano: 'Hoy',
    titulo: 'Comunidad Digital y Veredal Activa',
    descripcion: 'Con más de 2,000 mujeres atendidas al año en capacitaciones de Costura, Tecnología, Oratoria y Terapias Emocionales, la Casa de la Mujer de Sibaté se corona como el faro regional de equidad y transformación de Cundinamarca.'
  }
];

// Testimonios de la comunidad sibateña
export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test_1',
    nombre: 'Rosa Elvira Moreno',
    vereda: 'Romeral',
    rol: 'Artesana Líder y Madre Cabeza de Hogar',
    testimonio: 'Llegué a la Casa de la Mujer destruida emocionalmente y con miedo. Aquí encontré un psicólogo que me curó el corazón, y unos cursos que me enseñaron a bordar mis sueños. Hoy, con el Mercado, vendo mis creaciones y sostengo a mis tres hijos de forma digna y autónoma. ¡Somos imparables!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'test_2',
    nombre: 'Diana Katherine Peñuela',
    vereda: 'Chacua',
    rol: 'Egresada de Tecnología y Auxiliar Administrativa',
    testimonio: 'Yo le tenía fánico al internet y a los computadores, pensaba que las máquinas eran solo para muchachos jóvenes. En el aula virtual me enseñaron desde prender la máquina hasta organizar inventarios de mi pequeña costurería en Excel. Gracias a eso, pasé a un trabajo estable.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'test_3',
    nombre: 'Lorena Estefanía Rojas',
    vereda: 'El Peñón',
    rol: 'Beneficiaria de Huertas Caseras y Procesados',
    testimonio: 'Aquí aprendimos no solo a cultivar la tierra sin agroquímicos dañinos, sino a tejer redes. La Casa de la Mujer nos enseñó sobre nuestros derechos de propiedad sobre la tierra y cómo denunciar los malos tratos. Nos cuidamos entre vecinas de cada terrero de El Peñón.',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200'
  }
];

// Señales del Violenciómetro para la autoevaluación interactiva
export const VIOLENCIOMETRO_DATA: ViolenceSign[] = [
  {
    id: 'v_1',
    nivel: 'preocupacion',
    color: 'emerald',
    signo: 'Bromas hirientes, chantajes o celos constantes.',
    advertencia: 'Ten precaución. El maltrato suele disfrazarse de afecto. Es indispensable conversar y poner límites firmes de inmediato.'
  },
  {
    id: 'v_2',
    nivel: 'preocupacion',
    color: 'emerald',
    signo: 'Mentir, engañar, descalificar tus opiniones.',
    advertencia: '¡No te descuides! Minimizar tus ideas o decisiones busca anular tu confianza personal. Busca espacios de diálogo neutrales.'
  },
  {
    id: 'v_3',
    nivel: 'alerta',
    color: 'amber',
    signo: 'Ridiculizar, humillar, ofenderte o insultar en público.',
    advertencia: '¡Reacciona! La violencia psicológica está escalando rápido. No consientas que te humillen. Comunícate y busca guía emocional.'
  },
  {
    id: 'v_4',
    nivel: 'alerta',
    color: 'amber',
    signo: 'Controlar tu celular, tus redes, tu ropa o tus amigos.',
    advertencia: '¡Alerta Roja de Privacidad! Tu libertad es un derecho inalienable. Este control es posesividad abusiva y asfixiará tu vida.'
  },
  {
    id: 'v_5',
    nivel: 'peligro',
    color: 'rose',
    signo: 'Amenazas físicas, empujones, tirones, destrucción de tus objetos.',
    advertencia: '¡Peligro Real! No minimices un empujón o golpe bajo el amparo de excusas. Llama de urgencia a la Patrulla Púrpura de Sibaté.'
  },
  {
    id: 'v_6',
    nivel: 'peligro',
    color: 'rose',
    signo: 'Aislamiento total de tu familia, amenazas de muerte o encierros.',
    advertencia: '¡Riesgo Extremo! Tu vida está en peligro inminente. Activa la ruta policial inmediatamente o dirígete a un centro asistencial.'
  }
];
