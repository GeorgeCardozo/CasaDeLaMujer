export type Tab = 'inicio' | 'nosotros' | 'servicios' | 'rutas' | 'mercado' | 'ejes';

export interface Vereda {
  id: string;
  nombre: string;
  coordinadora: string;
  horario: string;
  actividad: string;
  ubicacionSugerido: string;
  beneficiariasCount: number;
}

export interface ServiceItem {
  id: string;
  titulo: string;
  descripcion: string;
  icono: string; // Name of Lucide icon
  coordinador: string;
  horarios: string;
  lugar: string;
  puntosClave: string[];
}

export interface Product {
  id: string;
  nombre: string;
  precio: number;
  categoria: string;
  artesana: string;
  vereda: string;
  descripcion: string;
  imagen: string;
  stock: number;
  destacado: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface TimelineEvent {
  ano: string;
  titulo: string;
  descripcion: string;
}

export interface Testimonial {
  id: string;
  nombre: string;
  vereda: string;
  rol: string;
  testimonio: string;
  avatar: string;
}

export interface ViolenceSign {
  id: string;
  nivel: 'preocupacion' | 'alerta' | 'peligro';
  color: string;
  signo: string;
  advertencia: string;
}
