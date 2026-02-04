
import React, { useState, useEffect } from 'react';
import { ShoppingCart, X, Instagram, Phone, MapPin, Star, Flame, ChevronRight, Plus, Minus, Trash2, ChevronDown, ChevronUp, CheckCircle2, MessageCircle, Filter } from 'lucide-react';
import { Product, CartItem, Category } from './types';
import { MENU_ITEMS } from './constants';

// --- Helper Components ---

const SectionTitle: React.FC<{ title: string; subtitle?: string; light?: boolean }> = ({ title, subtitle, light }) => (
  <div className="text-center mb-12">
    <h2 className={`text-4xl md:text-6xl font-bebas mb-2 ${light ? 'text-black' : 'text-yellow-400'}`}>
      {title}
    </h2>
    {subtitle && <p className={`text-sm uppercase tracking-widest ${light ? 'text-gray-600' : 'text-gray-400'}`}>{subtitle}</p>}
    <div className={`h-1 w-20 mx-auto mt-4 ${light ? 'bg-black' : 'bg-yellow-400'}`}></div>
  </div>
);

const Navbar: React.FC<{ cartCount: number; onOpenCart: () => void; onScrollTo: (id: string) => void }> = ({ cartCount, onOpenCart, onScrollTo }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-3 border-b border-yellow-400/20' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onScrollTo('hero')}>
          <div className="bg-yellow-400 text-black p-1 rounded-full w-10 h-10 flex items-center justify-center font-bebas text-xl font-bold">B&B</div>
          <span className="font-bebas text-2xl tracking-tighter hidden md:block text-white">HAMBURGUESAS</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-semibold text-sm uppercase tracking-wider text-white">
          {['promociones', 'menu', 'contacto'].map((item) => (
            <button key={item} onClick={() => onScrollTo(item)} className="hover:text-yellow-400 transition-colors">
              {item === 'menu' ? 'Nuestra Carta' : item === 'promociones' ? 'Promos' : item}
            </button>
          ))}
        </div>

        <button 
          onClick={onOpenCart}
          className="relative bg-yellow-400 text-black p-3 rounded-full hover:scale-110 transition-transform shadow-lg"
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-black">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

const ProductCard: React.FC<{
  product: Product;
  light?: boolean;
  onAddToCart: (product: Product, quantity: number) => void;
  onOpenDetails: (product: Product) => void;
}> = ({ product, light, onAddToCart, onOpenDetails }) => {
  const [quantity, setQuantity] = useState(1);

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = `¡Hola B&B Hamburguesas! Me gustaría comprar ahora: ${product.name} (x${quantity}). Total: $${product.price * quantity}.`;
    window.open(`https://wa.me/5491123934100?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, quantity);
  };

  return (
    <div 
      onClick={() => onOpenDetails(product)}
      className={`group rounded-[2rem] overflow-hidden flex flex-col h-full transition-all duration-500 transform hover:-translate-y-2 cursor-pointer shadow-xl border ${
        light 
          ? 'bg-white border-gray-100 text-black' 
          : product.isStar 
            ? 'bg-[#151515] border-yellow-400 shadow-[0_0_30px_rgba(251,191,36,0.1)]' 
            : 'bg-[#0d0d0d] border-white/5 hover:border-white/20 text-white'
      }`}
    >
      <div className="h-56 overflow-hidden relative">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        {product.isStar && (
          <div className="absolute top-3 left-3 bg-yellow-400 text-black px-3 py-1 rounded-full font-bebas text-sm flex items-center gap-1 shadow-lg animate-pulse">
            <Star size={12} fill="black" /> FAVORITO
          </div>
        )}
        {product.category === 'promos' && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 p-3">
             <span className="text-yellow-400 font-bebas text-xl uppercase tracking-widest">Oferta Especial</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h4 className={`font-bold text-xl mb-1 transition-colors ${!light && product.isStar ? 'text-yellow-400' : ''}`}>
          {product.name}
        </h4>
        <p className={`text-xs mb-4 line-clamp-2 leading-relaxed ${light ? 'text-gray-600' : 'text-gray-500'}`}>
          {product.description}
        </p>

        <div className="mt-auto space-y-4">
          <div className="flex justify-between items-center">
            <span className={`text-3xl font-bebas ${!light && product.isStar ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]' : ''}`}>
              ${product.price}
            </span>
            
            <div className={`flex items-center rounded-xl p-1 border ${light ? 'bg-gray-50 border-gray-200' : 'bg-black border-white/10'}`}>
              <button 
                onClick={(e) => { e.stopPropagation(); setQuantity(Math.max(1, quantity - 1)); }}
                className={`p-1 hover:text-yellow-400 transition-colors ${light ? 'text-gray-400' : 'text-white'}`}
              >
                <Minus size={16} />
              </button>
              <span className={`w-8 text-center font-bebas text-lg ${light ? 'text-black' : 'text-white'}`}>{quantity}</span>
              <button 
                onClick={(e) => { e.stopPropagation(); setQuantity(quantity + 1); }}
                className={`p-1 hover:text-yellow-400 transition-colors ${light ? 'text-gray-400' : 'text-white'}`}
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button 
              onClick={handleBuyNow}
              className="flex items-center justify-center gap-2 bg-yellow-400 text-black py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-yellow-300 transition-all shadow-lg"
            >
              <MessageCircle size={18} className="shrink-0" /> Comprar
            </button>
            <button 
              onClick={handleAdd}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all border ${
                light 
                  ? 'bg-black text-white hover:bg-gray-800 border-black' 
                  : 'bg-white/5 text-white hover:bg-white/10 border-white/10'
              }`}
            >
              <Plus size={18} className="shrink-0" /> Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductModal: React.FC<{
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}> = ({ product, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) setQuantity(1);
  }, [product]);

  if (!product) return null;

  const handleBuyNow = () => {
    const message = `¡Hola B&B Hamburguesas! Me gustaría comprar ahora: ${product.name} (x${quantity}). Total: $${product.price * quantity}.`;
    window.open(`https://wa.me/5491123934100?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-[#121212] w-full max-w-4xl max-h-[90vh] rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-300 border border-white/10">
        <button onClick={onClose} className="absolute top-4 right-4 z-10 bg-black/50 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition-all">
          <X size={24} />
        </button>

        <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="md:w-1/2 p-8 overflow-y-auto flex flex-col">
          <div className="mb-6">
            <h3 className="text-4xl font-bebas text-yellow-400 mb-2">{product.name}</h3>
            <p className="text-gray-300 leading-relaxed font-light">{product.description}</p>
          </div>

          {product.ingredients && (
            <div className="mb-8">
              <h4 className="font-bebas text-xl text-white mb-4 uppercase tracking-widest border-l-4 border-yellow-400 pl-3">Ingredientes</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                    <CheckCircle2 size={14} className="text-yellow-400 shrink-0" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-auto pt-6 border-t border-white/10">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center bg-black border border-white/10 rounded-2xl p-1">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:text-yellow-400 transition-colors"><Minus size={20} /></button>
                <span className="w-12 text-center font-bebas text-2xl">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:text-yellow-400 transition-colors"><Plus size={20} /></button>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Total</p>
                <p className="text-4xl font-bebas text-yellow-400">${product.price * quantity}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={handleBuyNow}
                className="bg-yellow-400 text-black py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-yellow-300 transition-all flex items-center justify-center gap-3"
              >
                <MessageCircle size={22} className="shrink-0" /> Comprar Ahora
              </button>
              <button 
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="bg-white/5 border border-white/10 text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3"
              >
                <Plus size={22} className="shrink-0" /> Sumar al Carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CartDrawer: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  items: CartItem[]; 
  updateQuantity: (id: string, delta: number) => void; 
  removeItem: (id: string) => void;
}> = ({ isOpen, onClose, items, updateQuantity, removeItem }) => {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    const message = `¡Hola B&B Hamburguesas! Me gustaría realizar un pedido:\n\n` + 
      items.map(item => `- ${item.name} x${item.quantity} ($${item.price * item.quantity})`).join('\n') +
      `\n\nTotal: $${total}\n\nGracias!`;
    window.open(`https://wa.me/5491123934100?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className={`fixed inset-0 z-[60] transition-opacity duration-300 ${isOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-[#121212] shadow-2xl transition-transform duration-300 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-3xl font-bebas text-yellow-400">Tu Pedido</h3>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-6 pr-2">
            {items.length === 0 ? (
              <div className="text-center py-20 opacity-40">
                <ShoppingCart size={64} className="mx-auto mb-4" />
                <p>Tu carrito está vacío.</p>
                <button onClick={onClose} className="mt-4 text-yellow-400 underline uppercase tracking-widest text-xs">Empieza a comprar</button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex gap-4 items-center bg-white/5 p-3 rounded-xl border border-white/5">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-white">{item.name}</h4>
                    <p className="text-yellow-400 font-semibold">${item.price}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center bg-black rounded-lg px-2 py-1">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-yellow-400 text-white"><Minus size={14} /></button>
                        <span className="w-8 text-center text-sm font-bold text-white">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-yellow-400 text-white"><Plus size={14} /></button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-400 p-1">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="flex justify-between items-center mb-6 text-white">
                <span className="text-gray-400 uppercase tracking-widest text-sm">Subtotal</span>
                <span className="text-3xl font-bebas text-yellow-400">${total}</span>
              </div>
              <button 
                onClick={handleCheckout}
                className="w-full bg-yellow-400 text-black py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-yellow-300 transition-colors flex items-center justify-center gap-2"
              >
                Finalizar Pedido vía WhatsApp <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category | 'destacados'>('destacados');
  const [visibleCount, setVisibleCount] = useState(8);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategoryChange = (cat: Category | 'destacados') => {
    setActiveCategory(cat);
    setVisibleCount(8);
    // Smooth scroll back to menu start on mobile to see filtered results
    if (window.innerWidth < 1024) {
      scrollTo('menu-content');
    }
  };

  const filteredItems = activeCategory === 'todas' 
    ? MENU_ITEMS 
    : activeCategory === 'destacados' 
      ? MENU_ITEMS.filter(item => item.isStar)
      : MENU_ITEMS.filter(item => item.category === activeCategory);

  const itemsToDisplay = filteredItems.slice(0, visibleCount);
  const hasMore = filteredItems.length > visibleCount;
  const canShowLess = !hasMore && visibleCount > 8 && filteredItems.length > 8;

  const categoryLabels: Record<string, string> = {
    'destacados': 'Destacados',
    'todas': 'Todas',
    'hamburguesas': 'Hamburguesas',
    'papas-fritas': 'Papas Fritas',
    'picadas': 'Picadas',
    'sin-tacc': 'Menú sin Tacc',
    'veggie': 'Opciones Veggie',
    'bonus-track': 'Bonus Track',
    'drinks': 'Bebidas'
  };

  const CATEGORIES_LIST: (Category | 'destacados')[] = [
    'destacados', 'todas', 'hamburguesas', 'papas-fritas', 'picadas', 'sin-tacc', 'veggie', 'bonus-track', 'drinks'
  ];

  return (
    <div className="min-h-screen bg-black overflow-x-hidden selection:bg-yellow-400 selection:text-black text-white">
      <Navbar cartCount={cart.reduce((a, b) => a + b.quantity, 0)} onOpenCart={() => setIsCartOpen(true)} onScrollTo={scrollTo} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} items={cart} updateQuantity={updateQuantity} removeItem={removeItem} />
      
      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={addToCart} 
      />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2000&auto=format&fit=crop" 
            alt="Main Burger" 
            className="w-full h-full object-cover scale-105 animate-[pulse_10s_infinite_alternate]"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-yellow-400 text-black px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest mb-6 animate-bounce">
            <Flame size={14} /> La mejor Smash Burger de la ciudad
          </div>
          <h1 className="text-7xl md:text-[10rem] font-bebas leading-[0.8] mb-6 drop-shadow-2xl">
            B&B <br /> <span className="text-yellow-400 yellow-glow">HAMBURGUESAS</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-xl mb-10 leading-relaxed font-light">
            Sabor real, ingredientes frescos y ese toque artesanal que solo nosotros podemos darte. ¿Estás listo para el antojo?
          </p>
          <div className="flex flex-col md:flex-row gap-4">
            <button 
              onClick={() => scrollTo('menu')}
              className="bg-yellow-400 text-black px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-yellow-300 transition-all hover:scale-105 shadow-[0_10px_30px_rgba(251,191,36,0.3)]"
            >
              Ver Menú Completo
            </button>
          </div>
        </div>
      </section>

      {/* Stats/Badges */}
      <div className="bg-yellow-400 py-4 overflow-hidden relative border-y-4 border-black">
        <div className="flex whitespace-nowrap animate-[scroll_40s_linear_infinite] gap-12">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 text-black font-bebas text-3xl italic">
              <Star fill="currentColor" size={24} /> REAL FOOD <Star fill="currentColor" size={24} /> SMASH BURGERS <Star fill="currentColor" size={24} /> CRAFT BEER <Star fill="currentColor" size={24} /> B&B VIBES
            </div>
          ))}
        </div>
      </div>

      {/* Promotions Section */}
      <section id="promociones" className="py-24 bg-[#FAF6F0] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400 opacity-20 blur-[100px]" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionTitle title="Promociones" subtitle="Aprovecha antes de que se acaben" light />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {MENU_ITEMS.filter(item => item.category === 'promos').map((item) => (
              <ProductCard 
                key={item.id}
                product={item}
                light
                onAddToCart={addToCart}
                onOpenDetails={setSelectedProduct}
              />
            ))}
          </div>

          <div className="flex justify-center">
            <a 
              href="https://www.instagram.com/bb.hamburguesas/" 
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-black text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest shadow-2xl hover:bg-yellow-400 hover:text-black transition-all duration-300 transform hover:scale-105"
            >
              <Instagram size={28} className="group-hover:rotate-12 transition-transform" />
              <div className="flex flex-col items-start">
                <span className="text-[10px] opacity-60 font-semibold tracking-tighter">Síguenos para más promos</span>
                <span className="text-xl font-bebas">@bb.hamburguesas</span>
              </div>
              <ChevronRight size={20} className="ml-4 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Unified Menu Section */}
      <section id="menu" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle title="Nuestra Carta" subtitle="Lo mejor de la cocina artesanal" />
          
          <div id="menu-content" className="flex flex-col lg:flex-row-reverse gap-8 items-start">
            
            {/* Filter Rectangle Block (Stacked & Right Aligned) */}
            <aside className="w-full lg:w-72 lg:sticky lg:top-24 z-30">
              <div className="bg-[#0d0d0d] border border-white/10 p-5 rounded-[2.5rem] shadow-2xl">
                <div className="flex items-center gap-3 mb-6 px-2">
                  <div className="bg-yellow-400 p-2 rounded-lg">
                    <Filter size={18} className="text-black" />
                  </div>
                  <h3 className="font-bebas text-2xl text-white tracking-widest uppercase">Filtros</h3>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                  {CATEGORIES_LIST.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={`relative flex items-center justify-between px-4 py-3 rounded-2xl font-bold uppercase text-[10px] tracking-widest transition-all duration-300 group overflow-hidden ${
                        activeCategory === cat 
                          ? 'bg-yellow-400 text-black shadow-[0_5px_20px_rgba(251,191,36,0.2)]' 
                          : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/5'
                      }`}
                    >
                      <span className="relative z-10">{categoryLabels[cat]}</span>
                      {activeCategory === cat && (
                        <div className="w-1.5 h-6 bg-black rounded-full ml-2"></div>
                      )}
                      {activeCategory !== cat && (
                        <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Hint */}
              <p className="lg:hidden text-center text-white/20 text-[9px] uppercase tracking-[0.3em] mt-4 font-bold">
                Toca una categoría para filtrar
              </p>
            </aside>

            {/* Product Grid (Main Area) */}
            <div className="flex-1 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-16">
                {itemsToDisplay.map((item) => (
                  <ProductCard 
                    key={item.id}
                    product={item}
                    onAddToCart={addToCart}
                    onOpenDetails={setSelectedProduct}
                  />
                ))}
                {itemsToDisplay.length === 0 && (
                  <div className="col-span-full py-20 text-center opacity-30">
                    <Filter size={48} className="mx-auto mb-4" />
                    <p className="font-bebas text-2xl uppercase tracking-widest">No hay productos en esta categoría</p>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center gap-4">
                {hasMore ? (
                  <>
                    <p className="text-white/40 text-xs uppercase tracking-[0.2em] font-bold">¿Quieres ver más productos?</p>
                    <button 
                      onClick={() => setVisibleCount(prev => prev + 9)}
                      className="group flex items-center gap-3 bg-white/5 border border-white/10 px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-all hover:scale-105"
                    >
                      Ver más opciones <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform" />
                    </button>
                  </>
                ) : canShowLess ? (
                  <>
                    <p className="text-white/40 text-xs uppercase tracking-[0.2em] font-bold">Has visto todo nuestro menú</p>
                    <button 
                      onClick={() => {
                        setVisibleCount(8);
                        scrollTo('menu-content');
                      }}
                      className="group flex items-center gap-3 bg-white/5 border border-white/10 px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-all hover:scale-105"
                    >
                      Ver menos opciones <ChevronUp size={18} className="group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </>
                ) : null}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-[#050505] pt-24 pb-12 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-yellow-400 text-black p-1 rounded-full w-12 h-12 flex items-center justify-center font-bebas text-2xl font-bold">B&B</div>
              <span className="font-bebas text-3xl tracking-tighter">B&B HAMBURGUESAS</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Dedicados a perfeccionar el arte de la Smash Burger. Calidad, sabor y comunidad en cada bocado.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/bb.hamburguesas/" target="_blank" className="w-11 h-11 bg-white/5 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-black transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-bebas text-2xl mb-8 text-yellow-400">Navegación</h5>
            <ul className="space-y-4 text-gray-400 text-sm uppercase font-semibold tracking-wider">
              <li><button onClick={() => scrollTo('hero')} className="hover:text-yellow-400 transition-colors">Inicio</button></li>
              <li><button onClick={() => scrollTo('promociones')} className="hover:text-yellow-400 transition-colors">Promos</button></li>
              <li><button onClick={() => scrollTo('menu')} className="hover:text-yellow-400 transition-colors">Nuestra Carta</button></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bebas text-2xl mb-8 text-yellow-400">Ubicación & Horario</h5>
            <ul className="space-y-4">
              <li className="flex gap-4 mb-4">
                <MapPin className="text-yellow-400 shrink-0" size={20} />
                <span className="text-gray-400 text-sm">Av. Principal de las Hamburguesas, 1234. CABA, Argentina.</span>
              </li>
              <li className="space-y-1">
                <p className="text-white text-xs font-bold opacity-80 uppercase tracking-tighter">Lun y Mar: 7:00 – 10:45 p. m.</p>
                <p className="text-white text-xs font-bold opacity-80 uppercase tracking-tighter">Mié a Dom: 7:30 – 11:45 p. m.</p>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-bebas text-2xl mb-8 text-yellow-400">Contacto Directo</h5>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <Phone className="text-yellow-400 shrink-0" size={20} />
                <span className="text-gray-400 text-sm font-bold text-white">11 2393-4100</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 text-center text-gray-600 text-[10px] uppercase tracking-[0.3em]">
          &copy; {new Date().getFullYear()} B&B Hamburguesas. Diseñado con pasión. Todos los derechos reservados a FolKode.
        </div>
      </footer>
    </div>
  );
}

// Keyframes for custom animations
const style = document.createElement('style');
style.textContent = `
  @keyframes scroll {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
`;
document.head.appendChild(style);
