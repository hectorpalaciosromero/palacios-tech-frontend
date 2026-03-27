import type { CategoryInfo } from '@/types';

export const categories: CategoryInfo[] = [
  {
    id: 'laptops',
    name: 'Laptops',
    description: 'Portátiles para trabajo, creación y gaming',
    icon: 'Laptop',
    productCount: 3,
    image: 'https://tse2.mm.bing.net/th?q=Laptop+computer+white+background&w=400&h=400&c=7&rs=1&p=0',
  },
  {
    id: 'smartphones',
    name: 'Smartphones',
    description: 'Los mejores teléfonos del mercado',
    icon: 'Smartphone',
    productCount: 3,
    image: 'https://tse2.mm.bing.net/th?q=Smartphone+iPhone+white+background&w=400&h=400&c=7&rs=1&p=0',
  },
  {
    id: 'tablets',
    name: 'Tablets',
    description: 'Productividad y creatividad portátil',
    icon: 'Tablet',
    productCount: 2,
    image: 'https://tse2.mm.bing.net/th?q=Tablet+iPad+white+background&w=400&h=400&c=7&rs=1&p=0',
  },
  {
    id: 'headphones',
    name: 'Audio',
    description: 'Audífonos y audio premium',
    icon: 'Headphones',
    productCount: 3,
    image: 'https://tse2.mm.bing.net/th?q=Headphones+Sony+white+background&w=400&h=400&c=7&rs=1&p=0',
  },
  {
    id: 'keyboards',
    name: 'Teclados',
    description: 'Mecánicos, wireless y gaming',
    icon: 'Keyboard',
    productCount: 2,
    image: 'https://tse2.mm.bing.net/th?q=Mechanical+keyboard+white+background&w=400&h=400&c=7&rs=1&p=0',
  },
  {
    id: 'mice',
    name: 'Mouse',
    description: 'Precisión y ergonomía para cada uso',
    icon: 'Mouse',
    productCount: 2,
    image: 'https://tse2.mm.bing.net/th?q=Computer+mouse+Logitech+white+background&w=400&h=400&c=7&rs=1&p=0',
  },
  {
    id: 'monitors',
    name: 'Monitores',
    description: 'Pantallas OLED, 4K y ultrawide',
    icon: 'Monitor',
    productCount: 2,
    image: 'https://tse2.mm.bing.net/th?q=Computer+Monitor+white+background&w=400&h=400&c=7&rs=1&p=0',
  },
  {
    id: 'smartwatches',
    name: 'Smartwatches',
    description: 'Tecnología en tu muñeca',
    icon: 'Watch',
    productCount: 2,
    image: 'https://tse2.mm.bing.net/th?q=Smartwatch+Apple+Watch+white+background&w=400&h=400&c=7&rs=1&p=0',
  },
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'Consolas, periféricos y accesorios',
    icon: 'Gamepad2',
    productCount: 3,
    image: 'https://tse2.mm.bing.net/th?q=Playstation+5+controller+white+background&w=400&h=400&c=7&rs=1&p=0',
  },
];

export const getCategoryById = (id: string): CategoryInfo | undefined =>
  categories.find((c) => c.id === id);
