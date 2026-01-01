
import React from 'react';
import { Cpu, Palette, Sparkles, Binary, ChevronRight, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Studio: React.FC = () => {
  const { t } = useAppContext();
  
  const navigateToProducts = () => {
    window.location.hash = '#/products';
  };

  return (
    <div className="flex flex-col gap-0 pb-20">
      {/* Immersive Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-zinc-950 text-white">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale" 
            alt="Studio Lab" 
          />
        </div>
        <div className="relative z-10 text-center flex flex-col items-center gap-6 px-4">
          <span className="text-blue-500 font-black uppercase tracking-[0.4em] text-xs animate-fly-down">{t.studio.lab}</span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter opacity-0 animate-fly-up [animation-delay:200ms]">
            {t.studio.title}
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-xl font-light opacity-0 animate-fly-up [animation-delay:400ms]">
            {t.studio.sub}
          </p>
        </div>
      </section>

      {/* Innovation Grid */}
      <section className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: t.studio.aiTitle,
              desc: t.studio.aiDesc,
              icon: Binary,
              img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop"
            },
            {
              title: t.studio.materialTitle,
              desc: t.studio.materialDesc,
              icon: Cpu,
              img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2040&auto=format&fit=crop"
            }
          ].map((item, i) => (
            <div key={i} className="group flex flex-col bg-white dark:bg-zinc-900 rounded-[3rem] overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-2xl transition-all hover:-translate-y-2">
              <div className="h-80 overflow-hidden">
                <img src={item.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={item.title} />
              </div>
              <div className="p-10 flex flex-col gap-4">
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600">
                  <item.icon size={24} />
                </div>
                <h3 className="text-3xl font-bold">{item.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Behind the Scenes */}
      <section className="container mx-auto px-4 py-32 flex flex-col gap-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-6">{t.studio.location}</h2>
            <p className="text-zinc-500 text-lg font-light">
              {t.studio.obsession}
            </p>
          </div>
          <button 
            onClick={navigateToProducts}
            className="group flex items-center gap-3 px-8 py-4 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95"
          >
            <ShoppingBag size={20} />
            {t.home.explore}
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Prototype Lab", icon: Palette, val: "0.01mm", label: t.studio.precision },
            { title: "Optical Testing", icon: Sparkles, val: "100%", label: t.studio.uvRate },
            { title: "AI Integration", icon: Binary, val: "24/7", label: t.studio.neuralSync }
          ].map((stat, i) => (
            <div key={i} className="p-10 bg-zinc-50 dark:bg-zinc-900 rounded-[2.5rem] flex flex-col gap-4 border border-zinc-100 dark:border-zinc-800">
              <stat.icon className="text-blue-600" size={32} />
              <h4 className="text-xl font-bold">{stat.title}</h4>
              <div className="mt-4">
                <p className="text-4xl font-black text-zinc-900 dark:text-zinc-50">{stat.val}</p>
                <p className="text-sm text-zinc-400 font-medium uppercase tracking-widest mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="bg-blue-600 rounded-[4rem] p-16 md:p-24 flex flex-col items-center gap-8 text-white shadow-2xl shadow-blue-500/30">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight">{t.studio.ready}</h2>
          <p className="text-xl text-blue-100 max-w-2xl font-light">
            {t.studio.readySub}
          </p>
          <button 
            onClick={navigateToProducts}
            className="px-12 py-5 bg-white text-blue-600 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-xl"
          >
            {t.home.shopNow}
          </button>
        </div>
      </section>
    </div>
  );
};

export default Studio;
