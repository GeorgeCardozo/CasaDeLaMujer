import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search, Tag, DollarSign, Heart, Trash2, X, ShoppingCart, Check, Info, ArrowRight } from 'lucide-react';
import { PRODUCTS_DATA } from '../data';
import { Product, CartItem } from '../types';

export default function Mercado() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [maxPrice, setMaxPrice] = useState(100000);
  
  // Cart state loaded from localStorage for persistent user experience
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('casa_mujer_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('casa_mujer_cart', JSON.stringify(cart));
  }, [cart]);

  // Categories extraction
  const categories = ['Todos', 'Bordados', 'Moda Sostenible', 'Hogar', 'Accesorios'];

  // Filter products
  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    const matchesSearch = product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.artesana.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || product.categoria === selectedCategory;
    const matchesPrice = product.precio <= maxPrice;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Cart operations
  const addToCart = (product: Product) => {
    const existingIndex = cart.findIndex((item) => item.product.id === product.id);
    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      setCart(updated);
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }

    // Visual feedback
    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1500);
  };

  const updateQuantity = (productId: string, delta: number) => {
    const updated = cart.map((item) => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    });
    setCart(updated);
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.product.precio * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  // Build the dynamic WhatsApp Checkout API link
  const generateWhatsAppLink = () => {
    const phone = '573125862083'; // Local Sibatena Coordinator phone
    let message = '🌸 *NUEVO ENCARGO - MERCADO CON PROPÓSITO* 🌸\n';
    message += 'Casa de la Mujer de Sibaté\n\n';
    message += 'Hola, deseo encargar los siguientes productos artesanales hechos a mano:\n\n';

    cart.forEach((item, idx) => {
      message += `${idx + 1}. *${item.product.nombre}*\n`;
      message += `   - Cantidad: ${item.quantity}\n`;
      message += `   - Hecho por: ${item.product.artesana} (${item.product.vereda})\n`;
      message += `   - Precio unitario: $${item.product.precio.toLocaleString('es-CO')} COP\n\n`;
    });

    message += `💰 *TOTAL A PAGAR:* $${getCartTotal().toLocaleString('es-CO')} COP\n\n`;
    message += '🙋‍♀️ _Por favor confírmenme el tiempo de entrega y el método de pago por transferencia. ¡Muchas gracias!_';

    const encoded = encodeURIComponent(message);
    return `https://wa.me/${phone}?text=${encoded}`;
  };

  // Convert copper COP prices to local string representation
  const formatCOP = (num: number) => {
    return `$${num.toLocaleString('es-CO')} COP`;
  };

  return (
    <div className="space-y-12 pb-16 relative">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-left">
        <div className="space-y-2">
          <span className="text-xs font-bold text-violet-700 uppercase tracking-widest block font-mono">
            Economía Social & Circular
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif text-gray-950 font-semibold tracking-tight">
            Mercado con Propósito: Empoderamiento en cada puntada
          </h1>
          <p className="text-sm sm:text-base text-gray-500 max-w-2xl">
            Cada producto en esta vitrina ha sido diseñado y tejido a mano por una mujer de Sibaté. <strong>El 100% del valor va directo a las manos de su artesana creadora</strong>, sin intermediarios.
          </p>
        </div>

        {/* Floating Cart Launcher Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative inline-flex items-center gap-2.5 bg-violet-700 hover:bg-violet-800 text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg shadow-violet-100 transition-all active:scale-95 cursor-pointer self-start md:self-center shrink-0"
        >
          <ShoppingCart className="h-5 w-5" />
          Mi Carrito ({getCartCount()})
          {getCartCount() > 0 && (
            <span className="absolute -top-2 -right-2 bg-amber-400 text-gray-950 text-[10px] font-extrabold h-5 w-5 rounded-full flex items-center justify-center animate-bounce border-2 border-white">
              {getCartCount()}
            </span>
          )}
        </button>
      </div>

      {/* Main E-commerce Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Filters Sidebar */}
        <aside className="lg:col-span-3 space-y-6 text-left">
          {/* Search Box */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-2">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Buscar Producto</h3>
            <div className="relative">
              <input
                type="text"
                placeholder="Nombre o artesana..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-sm font-sans pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-violet-600 focus:outline-none"
              />
              <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-gray-400" />
            </div>
          </div>

          {/* Categories select list */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <Tag className="h-3.5 w-3.5 text-violet-600" />
              Categorías
            </h3>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left text-xs font-semibold py-2 px-3 rounded-lg transition-colors cursor-pointer flex justify-between items-center ${
                    selectedCategory === cat
                      ? 'bg-violet-700 text-white font-bold'
                      : 'bg-white hover:bg-slate-50 text-gray-700'
                  }`}
                >
                  <span>{cat}</span>
                  {selectedCategory === cat && <Check className="h-3.5 w-3.5 text-white" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <DollarSign className="h-3.5 w-3.5 text-violet-600" />
              Presupuesto Máximo
            </h3>
            <div className="space-y-1.5">
              <input
                type="range"
                min="20000"
                max="100000"
                step="5000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full select-none h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-violet-700"
              />
              <div className="flex justify-between items-center text-xs text-gray-500 font-mono">
                <span>$20.000</span>
                <span className="font-bold text-violet-700">{formatCOP(maxPrice)}</span>
              </div>
            </div>
          </div>

          {/* Social Mission block */}
          <div className="bg-amber-50 border border-amber-100/50 rounded-2xl p-5 text-left space-y-2.5">
            <h4 className="text-xs font-bold text-amber-800 uppercase tracking-widest font-mono flex items-center gap-1">
              <Info className="h-4 w-4" />
              Garantía Social
            </h4>
            <p className="text-xs text-amber-950 leading-relaxed">
              No cobramos comisiones ni tarifas de listado. Tu compra sostiene de manera directa los insumos y la cena familiar de tejedoras rurales de las veredas Romeral, Chacua y San Benito.
            </p>
          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="lg:col-span-9 space-y-6">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {filteredProducts.map((product) => {
                const added = justAddedId === product.id;
                return (
                  <motion.div
                    key={product.id}
                    layoutId={product.id}
                    className="flex flex-col bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all group"
                  >
                    {/* Product visual container */}
                    <div className="relative aspect-video sm:aspect-square bg-slate-100 overflow-hidden">
                      <img
                        src={product.imagen}
                        alt={product.nombre}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      {product.stock <= 3 && (
                        <span className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Pocas Unidades
                        </span>
                      )}
                      <span className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm text-gray-800 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        {product.categoria}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-violet-700 uppercase tracking-widest block font-mono">
                          Por: {product.artesana} ({product.vereda})
                        </span>
                        <h3 className="font-semibold text-gray-950 text-base leading-tight group-hover:text-violet-700 transition-colors">
                          {product.nombre}
                        </h3>
                        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                          {product.descripcion}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                        <span className="text-base font-extrabold text-gray-950 font-mono">
                          {formatCOP(product.precio)}
                        </span>
                        <button
                          onClick={() => addToCart(product)}
                          disabled={added}
                          className={`flex items-center gap-1.5 text-xs font-semibold py-2 px-3.5 rounded-lg transition-all cursor-pointer ${
                            added
                              ? 'bg-emerald-600 text-white shadow shadow-emerald-50'
                              : 'bg-violet-700 hover:bg-violet-800 text-white hover:scale-[1.02]'
                          }`}
                        >
                          {added ? (
                            <>
                              <Check className="h-4 w-4" />
                              ¡Añadido!
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="h-4 w-4" />
                              Llevar Bolsa
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="py-20 border border-dashed border-gray-300 rounded-3xl text-center text-gray-400 space-y-3">
              <ShoppingBag className="h-12 w-12 mx-auto text-gray-300" />
              <p className="text-sm font-semibold text-gray-500">Ningún producto coincide con los filtros</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('Todos');
                  setMaxPrice(100000);
                }}
                className="text-xs text-violet-750 hover:underline cursor-pointer"
              >
                Restablecer todas las búsquedas
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Seller Spotlight: Rosa Elvira Moreno biography */}
      <section className="bg-white border border-violet-100 rounded-3xl p-6 sm:p-8 text-left grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4 lg:col-span-3">
          <div className="relative aspect-square rounded-2xl overflow-hidden border-2 border-amber-400 shadow shadow-amber-50">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600"
              alt="Rosa Elvira Moreno, master artisan"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="md:col-span-8 lg:col-span-9 space-y-4">
          <div className="space-y-1">
            <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">
              Foco en Nuestras Creadoras
            </span>
            <h3 className="text-xl sm:text-2xl font-serif text-gray-950 font-bold mt-1">
              "Bordar es esculpir nuestra felicidad": Sra. Rosa Elvira
            </h3>
            <p className="text-xs text-gray-500">Master Tejedora, Vereda Romeral, Sibaté</p>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Rosa Elvira ingresó al taller descentralizado de la vereda Romeral en el año 2017. Encontró en el hilo y la aguja de tejer no solo una forma de superar un rudo contexto familiar, sino todo un proyecto productivo de liderazgo. Hoy coordina su vereda, capacita a jóvenes principiantes y su marca de bolsos tradicionales es la más aclamada en el municipio.
          </p>
          <div className="flex gap-2 text-xs font-semibold text-violet-800 font-mono">
            <span>• 1 remera o chalina de Rosa financia materiales para 2 alumnas nuevas de su vereda.</span>
          </div>
        </div>
      </section>

      {/* Shopping Cart Sidebar Modal drawer (Portal implementation overlay) */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop slideover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-violet-950/50 backdrop-blur-xs"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.35 }}
                className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
              >
                {/* Drawer Header */}
                <div className="p-6 border-b border-gray-150 flex items-center justify-between bg-violet-900 text-white">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="h-5 w-5 text-amber-400" />
                    <h2 className="text-lg font-bold font-sans">
                      Bolsa de Compras Social
                    </h2>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 hover:bg-violet-850 rounded-full text-white/80 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Cart Items List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 text-left">
                  {cart.length > 0 ? (
                    cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-4 p-3 rounded-xl border border-gray-100 hover:border-violet-100 bg-slate-50/50 transition-all"
                      >
                        <img
                          src={item.product.imagen}
                          alt={item.product.nombre}
                          className="h-16 w-16 rounded-lg object-cover shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <h4 className="text-xs font-bold text-gray-900 truncate">
                            {item.product.nombre}
                          </h4>
                          <span className="block text-[10px] text-gray-500 font-medium">
                            Por: {item.product.artesana}
                          </span>
                          <span className="block text-xs font-mono font-bold text-violet-700">
                            {formatCOP(item.product.precio)}
                          </span>

                          {/* Incrementor/Decrementor */}
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="h-6 w-6 rounded border border-gray-200 bg-white flex items-center justify-center text-xs font-bold hover:bg-gray-100 cursor-pointer"
                            >
                              -
                            </button>
                            <span className="text-xs font-mono font-bold text-gray-800 w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="h-6 w-6 rounded border border-gray-200 bg-white flex items-center justify-center text-xs font-bold hover:bg-gray-100 cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Trash delete */}
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Eliminar producto"
                        >
                          <Trash2 className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="py-20 text-center text-gray-400 space-y-3.5">
                      <ShoppingBag className="h-12 w-12 mx-auto text-gray-300 animate-pulse" />
                      <p className="text-xs max-w-xs mx-auto text-gray-500">
                        Tu bolsa de compras está vacía. ¡Recorre el catálogo y llévate una pieza con historia y tejido de hermandad!
                      </p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="inline-block px-4 py-2 bg-violet-100 hover:bg-violet-200 text-violet-850 text-xs font-semibold rounded-lg"
                      >
                        Seguir Explorando
                      </button>
                    </div>
                  )}
                </div>

                {/* Subtotal & Checkout Call to Action */}
                <div className="p-6 border-t border-gray-150 bg-slate-50 space-y-4">
                  <div className="space-y-1.5 text-left">
                    <div className="flex justify-between text-xs text-gray-500 font-semibold uppercase">
                      <span>Bolsa Subtotal</span>
                      <span className="font-mono">{formatCOP(getCartTotal())}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 font-semibold uppercase">
                      <span>Envío Solidario</span>
                      <span className="text-emerald-700 font-bold">¡GRATIS EN SIBATÉ!</span>
                    </div>
                    <div className="flex justify-between text-base font-extrabold text-gray-900 border-t border-gray-200 pt-2 font-serif">
                      <span>Total Neto</span>
                      <span className="font-mono font-extrabold text-violet-800">{formatCOP(getCartTotal())}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <a
                      href={cart.length > 0 ? generateWhatsAppLink() : undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 text-white font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-2 uppercase tracking-wide ${
                        cart.length > 0
                          ? 'bg-emerald-600 hover:bg-emerald-700 hover:scale-[1.01] cursor-pointer'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <span>Comprar por WhatsApp</span>
                      <ArrowRight className="h-4.5 w-4.5" />
                    </a>
                    
                    {cart.length > 0 && (
                      <button
                        onClick={clearCart}
                        className="w-full text-center text-xs text-rose-600 hover:underline cursor-pointer"
                      >
                        Vaciar toda mi bolsa
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
