
import React, { useState } from 'react';
import { ShoppingCart, ArrowLeft, Plus, Minus, Check, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

interface ProductDetailProps {
  productId?: string;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ productId }) => {
  const { products, addToCart, formatPrice, t } = useAppContext();
  const product = products.find(p => p.id === productId);
  const [quantity, setQuantity] = useState(1);

  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  if (!product) return (
    <div className="p-32 text-center flex flex-col items-center gap-6">
      <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center text-zinc-400">
        <ShoppingCart size={40} />
      </div>
      <h2 className="text-3xl font-bold">{t.products.notFound}</h2>
      <a href="#/products" onClick={navigateTo('#/products')} className="text-blue-600 font-bold hover:underline">
        {t.products.back}
      </a>
    </div>
  );

  // Map internal spec labels to localized strings
  const getLocalizedSpecLabel = (label: string) => {
    const key = label.toLowerCase().replace('.', '').replace(' ', '');
    return t.productDetail.specs[key] || label;
  };

  // Map category to localized string
  const getLocalizedCategory = (cat: string) => {
    if (cat === 'VR') return t.home.catVr;
    if (cat === 'Cycling') return t.home.catCycle;
    if (cat === 'Vision Original') return t.home.catOrig;
    return cat;
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl animate-page-reveal bg-white dark:bg-zinc-950 transition-colors">
      {/* Top Header Navigation */}
      <div className="flex justify-between items-center mb-10 py-4 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-4">
          <a 
            href="#/products" 
            onClick={navigateTo('#/products')}
            className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
          >
            <ArrowLeft size={20} className="text-zinc-400" /> 
          </a>
          <h2 className="font-bold text-lg tracking-tight dark:text-white uppercase tracking-widest">{product.name}</h2>
        </div>
        <div className="flex items-center gap-6">
          <p className="text-sm font-medium text-zinc-500 hidden sm:block">{t.products.from} {formatPrice(product.price)}</p>
          <button 
            onClick={() => addToCart(product, quantity)}
            className="px-6 py-2 bg-blue-600 text-white rounded-full text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all active:scale-95 shadow-lg shadow-blue-500/20"
          >
            {t.products.buy}
          </button>
        </div>
      </div>
      
      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center min-h-[70vh]">
        
        {/* Left Side: Product Explanation */}
        <div className="lg:col-span-5 flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs">
                {t.productDetail.visionary}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9] text-zinc-900 dark:text-zinc-50">
              {t.productDetail.masterpiece.split('.').map((part, i) => (
                <React.Fragment key={i}>
                   {part}{i === 0 && part.trim() && <br />}
                </React.Fragment>
              ))}
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl font-light leading-relaxed max-w-lg mt-4">
              {product.description}
            </p>
          </div>

          {/* Technical Specs Grid */}
          <div className="grid grid-cols-2 gap-y-12 gap-x-8 mt-4 border-t border-zinc-100 dark:border-zinc-800 pt-10">
            {(product.specs || []).map((spec, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="text-3xl md:text-4xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase">
                  {spec.value}
                </span>
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-zinc-400">
                  {getLocalizedSpecLabel(spec.label)}
                </span>
              </div>
            ))}
          </div>

          {/* Action Area */}
          <div className="flex flex-col gap-8 pt-10 mt-auto border-t border-zinc-100 dark:border-zinc-800">
             <div className="flex items-end justify-between">
                <div className="flex flex-col gap-1">
                   <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{t.productDetail.totalPrice}</span>
                   <p className="text-5xl font-light tracking-tighter dark:text-white">{formatPrice(product.price * quantity)}</p>
                </div>
                
                <div className="flex flex-col items-end gap-3">
                   <div className="flex items-center gap-2 mb-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{product.stock} {t.productDetail.unitsAvailable}</span>
                   </div>
                   <div className="flex items-center gap-6 bg-zinc-100 dark:bg-zinc-900/50 p-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 flex items-center justify-center hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors dark:text-white"
                      >
                        <Minus size={20} />
                      </button>
                      <span className="w-10 text-center font-black text-2xl dark:text-white">{quantity}</span>
                      <button 
                        disabled={quantity >= product.stock}
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 flex items-center justify-center hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl transition-colors disabled:opacity-20 dark:text-white"
                      >
                        <Plus size={20} />
                      </button>
                   </div>
                </div>
             </div>

             <button 
              disabled={product.stock <= 0}
              onClick={() => addToCart(product, quantity)}
              className="w-full py-7 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 rounded-[2.5rem] font-black text-xl flex items-center justify-center gap-4 transition-all hover:scale-[1.01] active:scale-[0.99] shadow-2xl group disabled:opacity-50 disabled:scale-100 uppercase tracking-widest"
            >
              <ShoppingCart size={24} /> 
              {product.stock > 0 ? t.products.addToCart : t.products.outOfStock}
            </button>
          </div>
        </div>

        {/* Right Side: Product Visuals */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="relative rounded-[4rem] overflow-hidden bg-zinc-100 dark:bg-zinc-900 h-[500px] md:h-[700px] shadow-2xl border border-zinc-100 dark:border-zinc-800 group perspective-container">
            <img 
              src={product.image} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              alt={product.name} 
            />
            
            <div className="absolute top-8 left-8 flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
               <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
               <span className="text-[10px] font-black uppercase tracking-widest text-white">
                 {getLocalizedCategory(product.category)} • {product.stock > 0 ? t.products.available : t.products.outOfStock}
               </span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 flex flex-col gap-2">
              <Sparkles className="text-blue-600 mb-2" size={24} />
              <h4 className="font-black text-sm uppercase tracking-widest dark:text-white">Premium Care</h4>
              <p className="text-xs text-zinc-500 font-medium">Includes premium protective case and microfiber cloth.</p>
            </div>
            <div className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 flex flex-col gap-2">
              <Check className="text-green-600 mb-2" size={24} />
              <h4 className="font-black text-sm uppercase tracking-widest dark:text-white">Warranty</h4>
              <p className="text-xs text-zinc-500 font-medium">Official 2-year Vision global coverage included.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Ready to Evolve Section */}
      <section className="mt-40 mb-20 flex flex-col items-center gap-12 animate-wow text-zinc-900 dark:text-white">
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] dark:shadow-[0_25px_60px_-15px_rgba(255,255,255,0.05)] border border-zinc-200 dark:border-zinc-800 group relative">
          <img src={product.image} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-125" alt="Circle Preview" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
        </div>
        
        <div className="text-center flex flex-col gap-6 max-w-2xl px-4">
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none uppercase">
            {t.productDetail.readyTitle}
          </h2>
          <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 font-light leading-relaxed max-w-lg mx-auto">
            {t.productDetail.readySub.replace('{name}', product.name)}
          </p>
        </div>

        <button 
          onClick={() => addToCart(product, 1)}
          className="group relative flex items-center justify-center px-16 py-7 bg-blue-600 text-white rounded-[2.5rem] font-black text-xl md:text-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(0,113,227,0.4)]"
        >
          {t.productDetail.addWithPrice.replace('{price}', formatPrice(product.price))}
          <div className="absolute -inset-1 rounded-[2.6rem] border border-blue-400/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>
      </section>
    </div>
  );
};

export default ProductDetail;
