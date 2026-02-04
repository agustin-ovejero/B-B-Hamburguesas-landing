
export interface Product {
  id: string;
  name: string;
  description: string;
  ingredients?: string[];
  price: number;
  category: 'hamburguesas' | 'papas-fritas' | 'picadas' | 'sin-tacc' | 'veggie' | 'bonus-track' | 'drinks' | 'promos';
  image: string;
  isStar?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Category = 'todas' | 'hamburguesas' | 'papas-fritas' | 'picadas' | 'sin-tacc' | 'veggie' | 'bonus-track' | 'drinks' | 'promos';
