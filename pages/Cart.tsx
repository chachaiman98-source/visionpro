
import React from 'react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity, clearCart, formatPrice, t } = useAppContext();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center gap-6 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 min-h-[80vh]">
        <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center text-zinc-300">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-3xl font-bold">{t.cart.empty}</h2>
        <a href="#/products" onClick={navigateTo('#/products')} className="px-8 py-3 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-colors">
          {t.home.shopNow}
        </a>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 min-h-screen transition-colors">
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-4xl font-bold mb-10 tracking-tight">{t.cart.title}</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items List */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {cart.map(item => (
              <div key={item.id} className="flex gap-6 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
                <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 bg-zinc-50 dark:bg-zinc-800">
                  <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 capitalize">{item.category} • {item.lensType[0]}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-zinc-400 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4 bg-zinc-100 dark:bg-zinc-800 rounded-full px-4 py-1.5">
                      <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="p-1 hover:text-blue-600 transition-colors"><Minus size={16} /></button>
                      <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="p-1 hover:text-blue-600 transition-colors"><Plus size={16} /></button>
                    </div>
                    <span className="font-black text-xl">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}
            <button onClick={clearCart} className="text-sm text-zinc-400 hover:text-zinc-600 underline text-left px-4">Clear All</button>
          </div>

          {/* Summary */}
          <div className="bg-zinc-50 dark:bg-zinc-900/50 p-8 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 h-fit shadow-lg backdrop-blur-sm">
            <h3 className="text-xl font-bold mb-6 tracking-tight">{t.cart.summary}</h3>
            <div className="flex flex-col gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6 mb-6">
              <div className="flex justify-between">
                <span className="text-zinc-500 dark:text-zinc-400">{t.cart.subtotal}</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500 dark:text-zinc-400">Shipping</span>
                <span className="font-medium text-green-600">FREE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500 dark:text-zinc-400">{t.cart.tax}</span>
                <span className="font-medium">{formatPrice(tax)}</span>
              </div>
            </div>
            <div className="flex justify-between text-2xl font-black mb-8">
              <span>{t.cart.total}</span>
              <span>{formatPrice(total)}</span>
            </div>
            <a href="#/checkout" onClick={navigateTo('#/checkout')} className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue-700 transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-blue-500/20">
              {t.cart.checkout} <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
