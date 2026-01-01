
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, Filter, ShoppingCart, Plus, Minus, AlertTriangle, ChevronDown } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { CATEGORIES, LENS_TYPES } from '../constants';
import { LensType, Product } from '../types';

const ProductCard: React.FC<{ product: Product, onAdd: (p: Product, q: number) => void, onNavigate: (id: string) => void, formatPrice: (p: number) => string, t: any, index: number }> = ({ product, onAdd, onNavigate, formatPrice, t, index }) => {
  const [qty, setQty] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isOutOfStock = product.stock <= 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={cardRef}
      onClick={() => onNavigate(product.id)}
      className={`group flex flex-col gap-4 bg-white dark:bg-zinc-900 p-5 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 hover:shadow-2xl hover:border-blue-500/30 transition-all duration-500 cursor-none relative opacity-0 ${isVisible ? 'animate-fly-up' : ''}`}
      style={{ animationDelay: `${(index % 3) * 100}ms` }}
    >
      <div className="relative h-72 overflow-hidden rounded-[2rem] bg-zinc-50 dark:bg-zinc-800">
        <img 
          src={product.image} 
          className={`w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 ${isOutOfStock ? 'grayscale opacity-50' : ''}`} 
          alt={product.name} 
        />
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
             <span className="bg-red-600 text-white px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl">Habis Terjual</span>
          </div>
        )}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2">
           <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 5 ? 'bg-green-500' : 'bg-orange-500 animate-pulse'}`}></div>
           <span className="text-[9px] font-black text-white uppercase tracking-wider">{product.stock} Tersedia</span>
        </div>
      </div>
      
      <div className="flex flex-col gap-1 px-2">
        <div className="flex justify-between items-start gap-2">
          <h4 className="font-black text-xl text-zinc-900 dark:text-white group-hover:text-blue-600 transition-colors leading-tight">
            {product.name}
          </h4>
          <span className="shrink-0 px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-[8px] font-black uppercase tracking-widest text-zinc-400 border border-zinc-200 dark:border-zinc-700">
            {product.category}
          </span>
        </div>
        <p className="text-zinc-500 text-sm line-clamp-2 font-light leading-relaxed mt-1">
          {product.description}
        </p>
      </div>
      
      {!isOutOfStock && (
        <div className="flex items-center gap-2 px-2 mt-2" onClick={(e) => e.stopPropagation()}>
           <div className="flex items-center bg-zinc-100 dark:bg-zinc-800 rounded-xl p-1 border border-zinc-200 dark:border-zinc-800">
              <button 
                onClick={() => setQty(Math.max(1, qty - 1))} 
                className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition-colors text-zinc-900 dark:text-zinc-100"
              >
                <Minus size={12} />
              </button>
              <span className="w-8 text-center text-xs font-black text-zinc-900 dark:text-zinc-100">{qty}</span>
              <button 
                disabled={qty >= product.stock}
                onClick={() => setQty(qty + 1)} 
                className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg transition-colors disabled:opacity-20 text-zinc-900 dark:text-zinc-100"
              >
                <Plus size={12} />
              </button>
           </div>
           <span className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Qty</span>
        </div>
      )}

      <div className="flex items-center justify-between mt-auto pt-4 px-2">
        <div className="flex flex-col">
          <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">Harga</span>
          <span className="text-2xl font-black text-zinc-900 dark:text-white">{formatPrice(product.price)}</span>
        </div>
        <button 
          disabled={isOutOfStock}
          onClick={(e) => {
            e.stopPropagation();
            onAdd(product, qty);
          }} 
          className={`p-4 rounded-full transition-all shadow-lg ${
            isOutOfStock 
            ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed' 
            : 'bg-blue-600 text-white hover:scale-110 active:scale-90 shadow-blue-500/20'
          }`}
        >
          <ShoppingCart size={20} />
        </button>
      </div>
    </div>
  );
};

const Products: React.FC = () => {
  const { products, addToCart, formatPrice, currency, t } = useAppContext();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [lensType, setLensType] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(100000000);

  useEffect(() => {
    const handleHashFilter = () => {
      const hash = window.location.hash;
      if (hash.includes('?')) {
        const params = new URLSearchParams(hash.split('?')[1]);
        const catParam = params.get('category');
        if (catParam) setCategory(catParam);
      }
    };
    handleHashFilter();
    window.addEventListener('hashchange', handleHashFilter);
    return () => window.removeEventListener('hashchange', handleHashFilter);
  }, []);

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCat = category === 'all' || p.category === category;
      const matchesLens = lensType === 'all' || p.lensType.includes(lensType as LensType);
      const matchesPrice = p.price <= maxPrice;
      return matchesSearch && matchesCat && matchesLens && matchesPrice;
    });
  }, [products, search, category, lensType, maxPrice]);

  return (
    <div className="container mx-auto px-4 py-10 bg-white dark:bg-zinc-950 transition-colors min-h-screen">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Apple Style Filter Sidebar */}
        <aside className="w-full md:w-80 flex flex-col gap-8 shrink-0">
          <div className="flex flex-col gap-12 p-10 bg-zinc-50/50 dark:bg-zinc-900/50 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-sm backdrop-blur-xl">
            
            <div className="flex flex-col gap-6">
              <label className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-400 ml-1">{t.products.category}</label>
              <div className="flex flex-col gap-3">
                {['all', ...CATEGORIES].map(c => (
                  <button 
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`px-6 py-4 rounded-2xl text-[13px] font-black text-left transition-all tracking-tight ${category === c ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20 scale-[1.02]' : 'bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-100 dark:border-zinc-800'}`}
                  >
                    {c === 'all' ? t.products.allCategories : c}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <label className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-400 ml-1">{t.products.lensType}</label>
              <div className="relative">
                <select 
                  value={lensType} 
                  onChange={(e) => setLensType(e.target.value)} 
                  className="w-full pl-6 pr-12 py-5 rounded-2xl bg-zinc-900 text-white outline-none focus:ring-2 focus:ring-blue-600 transition-all font-black text-sm appearance-none cursor-pointer shadow-lg"
                >
                  <option value="all">{t.products.allLens}</option>
                  {LENS_TYPES.map(l => <option key={l} value={l}>{l.toUpperCase()}</option>)}
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                  <ChevronDown size={18} />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex justify-between items-center ml-1 mb-2">
                <label className="text-[11px] font-black uppercase tracking-[0.3em] text-zinc-400">{t.products.maxPrice}</label>
                <div className="text-right">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{currency}</p>
                  <p className="text-sm font-black text-blue-600">{formatPrice(maxPrice)}</p>
                </div>
              </div>
              <input 
                type="range" min="0" max="100000000" step="500000" value={maxPrice} 
                onChange={(e) => setMaxPrice(parseInt(e.target.value))} 
                className="w-full appearance-none h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full cursor-pointer accent-blue-600" 
              />
            </div>
            
            <button 
              onClick={() => { setCategory('all'); setLensType('all'); setMaxPrice(100000000); setSearch(''); }}
              className="mt-6 py-4 text-[11px] font-black uppercase tracking-[0.4em] text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all text-center border-t border-zinc-100 dark:border-zinc-800 pt-10"
            >
              RESET FILTERS
            </button>
          </div>
        </aside>

        {/* Products Grid Content */}
        <main className="flex-1 flex flex-col gap-10">
          <div className="relative group">
            <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={24} />
            <input 
              type="text" 
              placeholder={t.products.searchPlaceholder} 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              className="w-full pl-20 pr-8 py-6 rounded-[2.5rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-blue-600 outline-none shadow-sm transition-all text-xl font-medium" 
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={addToCart} 
                onNavigate={(id) => window.location.hash = `#/product/${id}`}
                formatPrice={formatPrice}
                t={t}
                index={index}
              />
            ))}
            
            {filtered.length === 0 && (
              <div className="col-span-full py-40 text-center flex flex-col items-center gap-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[4rem] border border-dashed border-zinc-200 dark:border-zinc-800">
                <div className="w-28 h-28 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center text-zinc-200 shadow-inner">
                  <Search size={48} />
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white">{t.products.notFound}</p>
                  <p className="text-zinc-500 font-medium max-w-xs">Coba gunakan filter atau kata kunci lain untuk menemukan vision Anda.</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Products;
