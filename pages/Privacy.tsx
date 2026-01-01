
import React from 'react';
import { Shield, Eye, Lock, Database, ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Privacy: React.FC = () => {
  const { t } = useAppContext();

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl animate-page-reveal">
      <a href="#/" className="flex items-center gap-2 text-zinc-500 hover:text-blue-600 transition-colors mb-10 group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> {t.common.backHome}
      </a>
      
      <div className="flex flex-col gap-12">
        <header className="flex flex-col gap-4">
          <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600 mb-2">
            <Shield size={32} />
          </div>
          <h1 className="text-5xl font-black tracking-tight">{t.privacy.title}</h1>
          <p className="text-zinc-500 font-bold uppercase text-xs tracking-widest">{t.privacy.updated}: 20 Mei 2025</p>
        </header>

        <section className="flex flex-col gap-8 text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{t.privacy.sec1Title}</h2>
            <p>{t.privacy.sec1Body}</p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{t.privacy.sec2Title}</h2>
            <p>{t.privacy.sec2Body}</p>
          </div>

          <div className="bg-zinc-100 dark:bg-zinc-900 p-8 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-3">
              <Eye className="text-blue-600" size={24} />
              <h4 className="font-bold text-zinc-900 dark:text-zinc-50">{t.privacy.transparency}</h4>
              <p className="text-sm">{t.privacy.transparencyDesc}</p>
            </div>
            <div className="flex flex-col gap-3">
              <Lock className="text-blue-600" size={24} />
              <h4 className="font-bold text-zinc-900 dark:text-zinc-50">{t.privacy.security}</h4>
              <p className="text-sm">{t.privacy.securityDesc}</p>
            </div>
            <div className="flex flex-col gap-3">
              <Database className="text-blue-600" size={24} />
              <h4 className="font-bold text-zinc-900 dark:text-zinc-50">{t.privacy.control}</h4>
              <p className="text-sm">{t.privacy.controlDesc}</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{t.privacy.sec3Title}</h2>
            <p>{t.privacy.sec3Body}</p>
          </div>
          
          <div className="pt-10 border-t border-zinc-200 dark:border-zinc-800">
            <p className="text-sm italic font-medium">
              {t.privacy.footer}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Privacy;
