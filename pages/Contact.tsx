
import React, { useState } from 'react';
import { Mail, MessageSquare, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Contact: React.FC = () => {
  const { t } = useAppContext();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-32 text-center flex flex-col items-center gap-6 animate-page-reveal">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-500 shadow-xl shadow-green-500/20">
          <CheckCircle size={48} />
        </div>
        <h1 className="text-4xl font-black tracking-tight">{t.contact.successTitle}</h1>
        <p className="text-zinc-500 max-w-md font-medium">{t.contact.successSub}</p>
        <button 
          onClick={() => setSubmitted(false)} 
          className="px-8 py-3 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 rounded-full font-black shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          {t.contact.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl flex flex-col gap-16 animate-page-reveal">
      <div className="flex flex-col md:flex-row gap-16 items-start">
        <div className="flex-1 flex flex-col gap-8">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter">{t.contact.title}</h1>
          <p className="text-zinc-500 text-lg font-light leading-relaxed">
            {t.contact.sub}
          </p>
          
          <div className="flex flex-col gap-6 mt-4">
            <div className="flex items-center gap-4 p-2">
              <div className="w-14 h-14 bg-zinc-100 dark:bg-zinc-900 rounded-2xl flex items-center justify-center text-blue-600 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-black">{t.contact.emailLabel}</p>
                <p className="font-black text-lg">hello@vision-eyewear.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-2">
              <div className="w-14 h-14 bg-zinc-100 dark:bg-zinc-900 rounded-2xl flex items-center justify-center text-blue-600 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-black">{t.contact.phoneLabel}</p>
                <p className="font-black text-lg">+1 (800) VISION-01</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-2">
              <div className="w-14 h-14 bg-zinc-100 dark:bg-zinc-900 rounded-2xl flex items-center justify-center text-blue-600 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-black">{t.contact.visitLabel}</p>
                <p className="font-black text-lg">78 Vision Plaza, New York, NY 10001</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 p-10 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl flex flex-col gap-6">
            <h3 className="text-3xl font-black tracking-tight mb-2">{t.contact.formTitle}</h3>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">{t.contact.labelName}</label>
              <input 
                type="text" required 
                placeholder={t.contact.placeholderName}
                className="w-full px-6 py-4 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">{t.contact.labelEmail}</label>
              <input 
                type="email" required 
                placeholder={t.contact.placeholderEmail}
                className="w-full px-6 py-4 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">{t.contact.labelMessage}</label>
              <textarea 
                required rows={5}
                placeholder={t.contact.placeholderMessage}
                className="w-full px-6 py-4 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all resize-none font-bold"
              ></textarea>
            </div>
            <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-blue-700 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-blue-500/30">
              {t.contact.submit} <Send size={22} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
