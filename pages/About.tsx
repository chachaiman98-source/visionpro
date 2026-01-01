
import React from 'react';
import { ShoppingBag, Target, Globe, Eye, Award, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const About: React.FC = () => {
  const { t } = useAppContext();
  
  const navigateToProducts = () => {
    window.location.hash = '#/products';
  };

  return (
    <div className="container mx-auto px-4 py-16 flex flex-col gap-24">
      {/* Hero Section */}
      <section className="text-center flex flex-col items-center gap-8 animate-wow">
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter bg-gradient-to-b from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-600 bg-clip-text text-transparent">
          {t.about.title}
        </h1>
        <p className="text-xl md:text-2xl text-zinc-500 max-w-3xl font-light leading-relaxed">
          {t.about.sub}
        </p>
        
        {/* Prominent Back to Products Button */}
        <button 
          onClick={navigateToProducts}
          className="group relative flex items-center gap-3 px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-blue-500/20"
        >
          <ShoppingBag size={22} />
          {t.about.explore}
          <ChevronRight size={20} className="transition-transform group-hover:translate-x-1" />
        </button>
      </section>

      {/* Philosophy Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="rounded-[3rem] overflow-hidden aspect-square bg-zinc-100 dark:bg-zinc-900 animate-wow">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
            alt="Vision Studio" 
          />
        </div>
        <div className="flex flex-col gap-10 animate-wow [animation-delay:200ms]">
          <div className="flex flex-col gap-4">
            <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-xs">{t.about.purpose}</span>
            <h2 className="text-4xl font-bold tracking-tight">{t.about.crafting}</h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
              {t.home.opticDesc}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600">
                <Target size={24} />
              </div>
              <h4 className="font-bold">{t.about.precision}</h4>
              <p className="text-sm text-zinc-500">{t.about.precisionDesc}</p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-blue-600">
                <Globe size={24} />
              </div>
              <h4 className="font-bold">{t.about.global}</h4>
              <p className="text-sm text-zinc-500">{t.about.globalDesc}</p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-blue-600">
                <Eye size={24} />
              </div>
              <h4 className="font-bold">{t.about.nextgen}</h4>
              <p className="text-sm text-zinc-500">{t.about.nextgenDesc}</p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-2xl flex items-center justify-center text-blue-600">
                <Award size={24} />
              </div>
              <h4 className="font-bold">{t.about.qualityFirst}</h4>
              <p className="text-sm text-zinc-500">{t.about.qualityFirstDesc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Action */}
      <section className="text-center py-10 animate-wow">
        <p className="text-zinc-400 mb-6 italic">{t.about.believing}</p>
        <button 
          onClick={navigateToProducts}
          className="text-blue-600 font-bold hover:underline flex items-center gap-2 mx-auto transition-all hover:scale-105"
        >
          {t.about.viewCollection} <ChevronRight size={16} />
        </button>
      </section>
    </div>
  );
};

export default About;
