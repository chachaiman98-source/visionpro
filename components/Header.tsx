
import React, { useState, useEffect } from 'react';
import { ShoppingCart, LogOut, ArrowLeft, Globe, LayoutDashboard, Sun, Moon, DollarSign } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Header: React.FC = () => {
  const { user, setUser, cart, language, setLanguage, theme, setTheme, currency, setCurrency, t } = useAppContext();
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');
  
  const isHome = currentHash === '#/' || currentHash === '#' || currentHash === '';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleLogout = () => {
    setUser(null);
    window.location.hash = '#/';
  };

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    window.history.back();
    setTimeout(() => {
      if (window.location.hash === currentHash) {
        window.location.hash = '#/';
      }
    }, 100);
  };

  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const toggleLanguage = () => setLanguage(language === 'id' ? 'en' : 'id');
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  const toggleCurrency = () => setCurrency(currency === 'IDR' ? 'USD' : 'IDR');

  const headerClasses = `
    fixed top-0 left-0 right-0 z-[100] w-full transition-all duration-700 ease-in-out
    ${isScrolled 
      ? 'py-2 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-2xl border-b border-zinc-200 dark:border-zinc-800/50 shadow-lg' 
      : isHome 
        ? 'py-6 bg-transparent border-b border-transparent' 
        : 'py-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800/20'
    }
  `;

  const NavLink = ({ href, onClick, children, className = "" }: { href: string, onClick: any, children?: React.ReactNode, className?: string }) => (
    <a 
      href={href} 
      onClick={onClick} 
      className={`relative py-1 group flex flex-col items-center text-[9px] md:text-[11px] font-black uppercase tracking-wider md:tracking-[0.2em] ${isScrolled || !isHome ? 'text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:white' : 'text-zinc-400 hover:text-white'} transition-all duration-500 ${className}`}
    >
      <span className="group-hover:-translate-y-0.5 transition-transform duration-300">{children}</span>
      <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-blue-600 group-hover:w-full group-hover:left-0 transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) shadow-[0_0_8px_rgba(37,99,235,0.8)]"></span>
    </a>
  );

  return (
    <>
      <header className={headerClasses}>
        <div className="container mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-10">
            <div className="flex items-center gap-2 md:gap-3">
              {!isHome && (
                <button 
                  onClick={handleBack} 
                  className="p-1.5 md:p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full text-blue-600 transition-colors group relative z-[110]"
                >
                  <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform md:w-[18px]" />
                </button>
              )}
              <a 
                href="#/" 
                onClick={navigateTo('#/')} 
                className={`text-xl md:text-2xl font-black tracking-tighter logo-glow inline-block animate-logo-flex ${isScrolled || !isHome ? 'text-zinc-900 dark:text-white' : 'text-white'}`}
              >
                VISION
              </a>
            </div>
            
            <nav className="flex items-center gap-4 md:gap-8">
              <NavLink href="#/products" onClick={navigateTo('#/products')}>
                {t.nav.products}
              </NavLink>
              <NavLink href="#/studio" onClick={navigateTo('#/studio')} className="hidden xs:flex">
                {t.nav.studio}
              </NavLink>
              <NavLink href="#/about" onClick={navigateTo('#/about')} className="hidden sm:flex">
                {t.nav.about}
              </NavLink>
              <NavLink href="#/chat" onClick={navigateTo('#/chat')}>
                Chat
              </NavLink>
              
              {user && (user.role === 'seller' || user.role === 'admin') && (
                <a 
                  href={user.role === 'seller' ? "#/seller/dashboard" : "#/admin/dashboard"} 
                  onClick={navigateTo(user.role === 'seller' ? "#/seller/dashboard" : "#/admin/dashboard")} 
                  className="flex items-center gap-1.5 px-2 md:px-4 py-1.5 bg-blue-600 text-white rounded-lg md:rounded-full text-[8px] md:text-[9px] font-black uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20 border border-blue-400/30"
                >
                  <LayoutDashboard size={10} className="md:w-[12px]" />
                  <span className="hidden lg:inline">{t.nav.dashboard}</span>
                </a>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-1 md:gap-4">
            <button onClick={toggleCurrency} className="p-1.5 md:p-2 flex items-center gap-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-all group">
               <span className={`text-[9px] md:text-[10px] font-black ${isScrolled || !isHome ? 'text-zinc-900 dark:text-zinc-200' : 'text-zinc-200'}`}>
                 {currency === 'IDR' ? 'Rp' : '$'}
               </span>
            </button>

            <button onClick={toggleTheme} className="p-1.5 md:p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-all group">
              {theme === 'dark' ? <Sun size={16} className="text-zinc-400 group-hover:text-blue-600 md:w-[18px]" /> : <Moon size={16} className="text-zinc-500 group-hover:text-blue-600 md:w-[18px]" />}
            </button>

            <button onClick={toggleLanguage} className="p-1.5 md:p-2 flex items-center gap-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-all group">
              <Globe size={16} className="text-zinc-500 group-hover:text-blue-600 md:w-[18px]" />
              <span className={`text-[9px] md:text-[10px] font-black ${isScrolled || !isHome ? 'text-zinc-900 dark:text-zinc-200' : 'text-zinc-200'}`}>{language.toUpperCase()}</span>
            </button>
            
            <a href="#/cart" onClick={navigateTo('#/cart')} className={`p-1.5 md:p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full relative group ${isScrolled || !isHome ? 'text-zinc-900 dark:text-white' : 'text-white'}`}>
              <ShoppingCart size={16} className="group-hover:text-blue-600 transition-colors md:w-[18px]" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-blue-600 text-white text-[7px] md:text-[8px] w-3.5 h-3.5 md:w-4 md:h-4 flex items-center justify-center rounded-full font-black animate-wow">
                  {cart.length}
                </span>
              )}
            </a>

            {user ? (
              <div className="flex items-center gap-1">
                <a href="#/profile" onClick={navigateTo('#/profile')} className="flex items-center p-0.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-all group border border-zinc-200 dark:border-zinc-800">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-600 rounded-full flex items-center justify-center text-[10px] md:text-[12px] text-white font-black shadow-lg overflow-hidden">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                    ) : (
                      user.name[0].toUpperCase()
                    )}
                  </div>
                </a>
                <button onClick={handleLogout} className="p-1.5 text-zinc-500 hover:text-red-500 transition-colors">
                  <LogOut size={14} className="md:w-[16px]" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <a href="#/login" onClick={navigateTo('#/login')} className={`hidden sm:block text-[10px] font-black uppercase px-4 py-2 hover:text-blue-600 transition-colors ${isScrolled || !isHome ? 'text-zinc-900 dark:text-white' : 'text-white'}`}>
                  {t.nav.login}
                </a>
                <a href="#/register" onClick={navigateTo('#/register')} className="text-[9px] md:text-[10px] font-black uppercase px-3 md:px-5 py-2 md:py-2.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 rounded-lg md:rounded-xl hover:scale-105 transition-all shadow-lg">
                  Daftar
                </a>
              </div>
            )}
          </div>
        </div>
      </header>
      <div className={`${isHome ? '' : 'h-14'}`} />
    </>
  );
};

export default Header;
