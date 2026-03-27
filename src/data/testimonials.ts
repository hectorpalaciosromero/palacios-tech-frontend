export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'María García',
    role: 'Diseñadora UX',
    avatar: '',
    content: 'Increíble experiencia de compra. Mi MacBook Pro llegó en perfectas condiciones y el proceso fue súper rápido. La mejor tienda tech que he probado.',
    rating: 5,
    date: '2024-12-15',
  },
  {
    id: 't2',
    name: 'Carlos Mendoza',
    role: 'Ingeniero de Software',
    avatar: '',
    content: 'Los precios son competitivos y el servicio al cliente es excepcional. Compré mis Sony WH-1000XM5 y estoy encantado con la atención recibida.',
    rating: 5,
    date: '2024-11-28',
  },
  {
    id: 't3',
    name: 'Ana Torres',
    role: 'Content Creator',
    avatar: '',
    content: 'Palacios Tech se ha convertido en mi tienda de referencia. La variedad de productos, los envíos rápidos y la garantía me dan total confianza.',
    rating: 5,
    date: '2025-01-10',
  },
  {
    id: 't4',
    name: 'Roberto Silva',
    role: 'Gamer Profesional',
    avatar: '',
    content: 'Encontré todo mi setup gaming aquí. Desde el teclado Razer hasta el monitor Odyssey. El asesoramiento técnico fue clave para elegir bien.',
    rating: 4,
    date: '2025-02-05',
  },
];
