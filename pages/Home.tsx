
import React, { useState } from 'react';
import { ArrowRight, Box, Zap, ShieldCheck, X, Sparkles, Layout } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { CategoryDetail } from '../types';

const Home: React.FC = () => {
  const { products, siteSettings, formatPrice, t } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<CategoryDetail | null>(null);
  
  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const handleCategoryClick = (cat: CategoryDetail) => (e: React.MouseEvent) => {
    e.preventDefault();
    setSelectedCategory(cat);
  };

  const goToProducts = (categoryName: string) => {
    window.location.hash = `#/products?category=${encodeURIComponent(categoryName)}`;
    setSelectedCategory(null);
  };

  const latestProducts = [...products].reverse().slice(0, 4);

  return (
    <div className="flex flex-col gap-20 pb-20 overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-500">
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-black text-white">
        <div className="absolute inset-0 opacity-60">
           <img 
             src={siteSettings.heroImage} 
             className="w-full h-full object-cover animate-bg-pan" 
             alt="VR Glasses Hero" 
           />
           <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-black/70"></div>
        </div>
        <div className="relative z-10 text-center flex flex-col items-center gap-6 px-4">
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter opacity-0 animate-fly-down drop-shadow-2xl">
            {t.home.heroTitle}
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 max-w-2xl font-light opacity-0 animate-fly-up [animation-delay:300ms]">
            {t.home.heroSub}
          </p>
          <div className="flex gap-4 opacity-0 animate-fly-up [animation-delay:600ms]">
            <a href="#/products" onClick={navigateTo('#/products')} className="px-12 py-5 bg-blue-600 text-white rounded-2xl font-bold flex items-center gap-3 transition-all glow-on-hover active:scale-95 group shadow-2xl shadow-blue-500/20">
              {t.home.shopNow} <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#/about" onClick={navigateTo('#/about')} className="px-12 py-5 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md rounded-2xl font-bold transition-all border border-white/20">
              {t.home.learnMore}
            </a>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-24 relative z-20">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-container">
          {siteSettings.categories.map((cat, idx) => (
            <div 
              key={idx} 
              onClick={handleCategoryClick(cat)}
              className="group relative h-[650px] overflow-hidden rounded-[3.5rem] bg-zinc-900 shadow-2xl border border-zinc-800/50 cursor-pointer opacity-0 animate-fly-up"
              style={{ animationDelay: `${800 + (idx * 200)}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10"></div>
              <img 
                src={cat.img} 
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                alt={cat.title} 
              />
              <div className="absolute inset-0 flex flex-col justify-end p-12 text-white z-20">
                <div className="overflow-hidden mb-2">
                   <span className="block text-blue-500 font-black text-xs uppercase tracking-[0.4em] translate-y-full group-hover:translate-y-0 transition-transform duration-500 delay-100">
                     Premium Series
                   </span>
                </div>
                <h3 className="text-5xl font-black tracking-tighter leading-none mb-6 group-hover:text-blue-50 transition-colors">
                  {cat.title.split(' ').map((word, i) => (
                    <span key={i} className="block">{word}</span>
                  ))}
                </h3>
                <div className="flex items-center gap-4 mt-2 overflow-hidden">
                  <div className="h-0.5 w-0 bg-blue-600 group-hover:w-16 transition-all duration-700 ease-in-out"></div>
                  <p className="flex items-center gap-3 translate-y-12 group-hover:translate-y-0 transition-transform duration-700 font-black text-[10px] uppercase tracking-[0.3em] text-zinc-400 group-hover:text-blue-500">
                    BACA PENJELASAN <ArrowRight size={18} />
                  </p>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>

      <section className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-xs">New Arrivals</span>
            <h2 className="text-5xl font-black tracking-tighter">Koleksi Terbaru.</h2>
          </div>
          <a href="#/products" onClick={navigateTo('#/products')} className="flex items-center gap-2 text-zinc-500 hover:text-blue-600 font-bold transition-all group">
            Lihat Semua Produk <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {latestProducts.map((p, idx) => (
            <div 
              key={p.id}
              onClick={() => window.location.hash = `#/product/${p.id}`}
              className="group flex flex-col gap-4 bg-white dark:bg-zinc-900 p-4 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 hover:shadow-2xl transition-all cursor-none opacity-0 animate-fly-up"
              style={{ animationDelay: `${1500 + (idx * 150)}ms` }}
            >
              <div className="relative h-64 overflow-hidden rounded-[2rem] bg-zinc-50 dark:bg-zinc-800">
                <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={p.name} />
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white border border-white/10">
                  {p.category}
                </div>
              </div>
              <div className="px-2">
                <h4 className="font-black text-xl group-hover:text-blue-600 transition-colors line-clamp-1">{p.name}</h4>
                <p className="text-2xl font-light text-blue-600 mt-2">{formatPrice(p.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedCategory && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-2xl animate-wow">
          <div className="bg-white dark:bg-zinc-950 w-full max-w-6xl rounded-[4rem] shadow-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 flex flex-col md:flex-row animate-fly-up relative max-h-[90vh]">
            <button 
              onClick={() => setSelectedCategory(null)}
              className="absolute top-8 right-8 z-50 p-4 bg-black/5 dark:bg-white/5 hover:bg-red-500 hover:text-white rounded-full transition-all active:scale-90"
            >
              <X size={28} />
            </button>
            <div className="w-full md:w-[45%] h-72 md:h-auto overflow-hidden relative">
              <img src={selectedCategory.img} className="w-full h-full object-cover" alt={selectedCategory.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden"></div>
            </div>
            <div className="p-10 md:p-20 flex flex-col gap-10 flex-1 overflow-y-auto hide-scrollbar">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-600">
                      <Layout size={20} />
                   </div>
                   <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px]">Product Insight</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.85]">{selectedCategory.title}</h2>
              </div>
              <div className="flex flex-col gap-6">
                <p className="text-zinc-500 dark:text-zinc-400 text-xl font-light leading-relaxed">
                  {selectedCategory.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedCategory.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 bg-zinc-50 dark:bg-zinc-900 rounded-[1.5rem] border border-zinc-100 dark:border-zinc-800 group/feat">
                      <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover/feat:scale-110 transition-transform">
                        <Sparkles size={18} />
                      </div>
                      <span className="text-sm font-black uppercase tracking-widest text-zinc-700 dark:text-zinc-200">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-auto pt-10 border-t border-zinc-100 dark:border-zinc-800/50">
                <button 
                  onClick={() => goToProducts(selectedCategory.category)}
                  className="w-full py-7 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 rounded-[2.5rem] font-black text-2xl flex items-center justify-center gap-6 transition-all hover:scale-[1.02] active:scale-95 shadow-2xl group shadow-black/10 dark:shadow-white/5"
                >
                  JELAJAHI KOLEKSI <ArrowRight size={32} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="container mx-auto px-4 py-16 border-t border-zinc-100 dark:border-zinc-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {[
            { icon: Box, title: t.home.shippingTitle, desc: t.home.shippingDesc },
            { icon: Zap, title: t.home.opticTitle, desc: t.home.opticDesc },
            { icon: ShieldCheck, title: t.home.qualityTitle, desc: t.home.qualityDesc }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center gap-4 group">
              <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-900 rounded-[2.5rem] flex items-center justify-center text-blue-600 transition-all group-hover:bg-blue-600 group-hover:text-white shadow-sm">
                <feature.icon size={42} />
              </div>
              <h4 className="text-2xl font-black transition-colors">{feature.title}</h4>
              <p className="text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
