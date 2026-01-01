
import React, { useState, useEffect } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import Header from './components/Header';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import { Login, Register, SellerLogin, AdminLogin } from './pages/Auth';
import { SellerDashboard, AdminDashboard } from './pages/Dashboards';
import About from './pages/About';
import Help from './pages/Help';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Studio from './pages/Studio';
import Chat from './pages/Chat';

const AppContent: React.FC = () => {
  const { user } = useAppContext();
  const [hash, setHash] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const renderPage = () => {
    const route = hash.replace('#', '');
    
    if (route === '/' || route === '') return <Home />;
    if (route === '/products') return <Products />;
    if (route.startsWith('/product/')) {
      const parts = route.split('/');
      return <ProductDetail productId={parts[2]} />;
    }
    if (route === '/cart') return <Cart />;
    if (route === '/checkout') return <Checkout />;
    if (route === '/login') return <Login />;
    if (route === '/seller/login') return <SellerLogin />;
    if (route === '/admin/login') return <AdminLogin />;
    if (route === '/register') return <Register />;
    
    if (route === '/about') return <About />;
    if (route === '/help') return <Help />;
    if (route === '/contact') return <Contact />;
    if (route === '/privacy') return <Privacy />;
    if (route === '/studio') return <Studio />;

    if (!user) {
      if (['/profile', '/checkout', '/studio', '/chat'].includes(route)) {
        window.location.hash = '#/login';
        return <Login />;
      }
    } else {
      if (route === '/profile') return <Profile />;
      if (route === '/chat') return <Chat />;

      if (route === '/seller/dashboard') {
        if (user.role === 'seller' || user.role === 'admin') return <SellerDashboard />;
        window.location.hash = '#/';
        return <Home />;
      }
      if (route === '/admin/dashboard') {
        if (user.role === 'admin') return <AdminDashboard />;
        window.location.hash = '#/';
        return <Home />;
      }
    }
    
    return <Home />;
  };

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-500 overflow-x-hidden">
      <CustomCursor />
      <Header />
      
      <div className="perspective-container">
        <main key={hash} className="min-h-[calc(100vh-64px)] animate-page-reveal">
          {renderPage()}
        </main>
      </div>

      <footer className="relative z-10 border-t border-zinc-200 dark:border-zinc-800 py-20 bg-white dark:bg-zinc-950">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6">
            <h4 className="text-3xl font-black tracking-tighter cursor-pointer logo-glow" onClick={navigateTo('#/')}>VISION</h4>
            <p className="text-sm text-zinc-500 font-medium leading-relaxed">Mentransformasi cara Anda melihat dunia, satu lensa premium dalam satu waktu.</p>
          </div>
          <div className="flex flex-col gap-4">
            <h5 className="font-black text-xs uppercase tracking-widest text-zinc-400">Belanja</h5>
            <a href="#/products" onClick={navigateTo('#/products')} className="text-sm font-bold hover:text-blue-600 transition-colors">Semua Kacamata</a>
            <a href="#/products?category=VR" onClick={navigateTo('#/products?category=VR')} className="text-sm font-bold hover:text-blue-600 transition-colors">Vision Pro VR</a>
            <a href="#/products?category=Cycling" onClick={navigateTo('#/products?category=Cycling')} className="text-sm font-bold hover:text-blue-600 transition-colors">Edisi Balap Sepeda</a>
          </div>
          <div className="flex flex-col gap-4">
            <h5 className="font-black text-xs uppercase tracking-widest text-zinc-400">Perusahaan</h5>
            <a href="#/about" onClick={navigateTo('#/about')} className="text-sm font-bold hover:text-blue-600 transition-colors">Tentang Kami</a>
            <a href="#/studio" onClick={navigateTo('#/studio')} className="text-sm font-bold hover:text-blue-600 transition-colors">Vision Lab</a>
            <a href="#/chat" onClick={navigateTo('#/chat')} className="text-sm font-bold hover:text-blue-600 transition-colors">Pusat Bantuan</a>
            <a href="#/privacy" onClick={navigateTo('#/privacy')} className="text-sm font-bold hover:text-blue-600 transition-colors">Kebijakan Privasi</a>
          </div>
          <div className="flex flex-col gap-4">
            <h5 className="font-black text-xs uppercase tracking-widest text-zinc-400">Akses Khusus</h5>
            <div className="flex flex-col gap-2 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800">
               <a href="#/seller/login" onClick={navigateTo('#/seller/login')} className="text-xs font-black text-zinc-500 hover:text-blue-600 flex items-center gap-2 transition-all group">
                 <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                 Pusat Seller
               </a>
               <a href="#/admin/login" onClick={navigateTo('#/admin/login')} className="text-xs font-black text-zinc-500 hover:text-blue-600 flex items-center gap-2 transition-all group">
                 <div className="w-1.5 h-1.5 rounded-full bg-zinc-400 group-hover:bg-blue-600 transition-colors"></div>
                 Panel Admin
               </a>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-20 pt-8 border-t border-zinc-100 dark:border-zinc-900 text-center text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
          © 2025 Vision Eyewear Inc. Dibuat dengan presisi dan kecerdasan buatan.
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => (
  <AppProvider>
    <AppContent />
  </AppProvider>
);

export default App;
