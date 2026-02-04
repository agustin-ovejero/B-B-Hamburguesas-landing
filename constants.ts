
import { Product } from './types';

export const COLORS = {
  primary: '#000000',
  secondary: '#FBBF24', // Mustard Yellow
  accent: '#FAF6F0',    // Cream
};

export const MENU_ITEMS: Product[] = [
  {
    id: 'b1',
    name: 'B&B Classic',
    description: 'Nuestra joya de la corona. La hamburguesa que definió el sabor de B&B.',
    ingredients: ['Doble medallón de res 120g', 'Queso cheddar premium', 'Lechuga hidropónica', 'Tomates maduros', 'Salsa secreta B&B', 'Pan Brioche artesanal'],
    price: 8500,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop',
    isStar: true,
  },
  {
    id: 'b2',
    name: 'Cheesy Beast',
    description: 'Para los verdaderos amantes del queso. Una explosión láctea inigualable.',
    ingredients: ['Triple smash burger', 'Cheddar fundido', 'Provolone ahumado', 'Cebolla caramelizada', 'Dip de queso extra', 'Pan de papa'],
    price: 9800,
    category: 'hamburguesas',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=1000&auto=format&fit=crop',
    isStar: true,
  },
  {
    id: 'v1',
    name: 'Veggie Bloom',
    description: 'Sabor vegetal intenso con textura sorprendente. 100% libre de carne.',
    ingredients: ['Medallón de lentejas y quinoa', 'Palta fresca', 'Cebolla morada', 'Rúcula', 'Alioli de hierbas', 'Pan integral de semillas'],
    price: 8900,
    category: 'veggie',
    image: 'https://images.unsplash.com/photo-1584948197072-c518217b1fd5?q=80&w=1000&auto=format&fit=crop',
    isStar: true,
  },
  {
    id: 'st1',
    name: 'Gluten Free Deluxe',
    description: 'Todo el sabor de una B&B pero adaptado para celíacos. Seguridad y sabor.',
    ingredients: ['Doble carne 100% res', 'Cheddar sin Tacc', 'Lechuga y tomate seleccionados', 'Mayonesa casera certificada', 'Pan sin Tacc artesanal'],
    price: 9500,
    category: 'sin-tacc',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'pic1',
    name: 'Picada B&B Premium',
    description: 'La selección ideal de embutidos y quesos para abrir el apetito.',
    ingredients: ['Jamón crudo serrano', 'Salame tipo Milán', 'Queso Gouda', 'Aceitunas rellenas', 'Dips de berenjena', 'Focaccia artesanal'],
    price: 18500,
    category: 'picadas',
    image: 'https://images.unsplash.com/photo-1626078436894-467243914ca2?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'p1',
    name: 'Combo Duo Mix',
    description: 'El plan perfecto para compartir el sabor de B&B con quien quieras.',
    ingredients: ['2 B&B Classics completas', '2 Porciones de papas medianas', '2 Bebidas de 500ml a elección'],
    price: 15900,
    category: 'promos',
    image: 'https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 's1',
    name: 'Papas B&B',
    description: 'Papas rústicas cortadas a mano, doble cocción para máxima crocancia.',
    ingredients: ['Papas seleccionadas', 'Sal marina', 'Bacon bites', 'Cebollino fresco', 'Salsa especial de la casa'],
    price: 3500,
    category: 'papas-fritas',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'bt1',
    name: 'Waffle Explosivo',
    description: 'Nuestra gema oculta del menú. Un final dulce inolvidable.',
    ingredients: ['Waffle recién horneado', 'Dulce de leche repostero', 'Frutas de estación', 'Helado de crema americana', 'Lluvia de nueces'],
    price: 5500,
    category: 'bonus-track',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'd1',
    name: 'Milkshake Oreo',
    description: 'Cremoso, frío y cargado de galletas. El postre líquido ideal.',
    ingredients: ['Helado de vainilla artesanal', 'Leche entera', 'Galletas Oreo originales', 'Crema batida', 'Sirope de chocolate'],
    price: 3800,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 'd2',
    name: 'Limonada de Hierbabuena',
    description: 'Pureza cítrica con un toque refrescante de hierbas frescas.',
    ingredients: ['Limones frescos exprimidos', 'Hojas de hierbabuena', 'Azúcar orgánica', 'Agua purificada con gas', 'Hielo frappé'],
    price: 2500,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop',
  }
];
