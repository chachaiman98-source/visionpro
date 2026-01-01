
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Package, Clock, MapPin, Settings, X, Save, User as UserIcon, Mail, ShoppingBag, CreditCard, ChevronRight, Eye, Loader2, Truck, QrCode, Wallet, Image as ImageIcon, Lock } from 'lucide-react';
import { Order, PaymentMethod } from '../types';

const Profile: React.FC = () => {
  const { user, orders, updateUserInfo, formatPrice, t } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    location: user?.location || 'New York, USA',
    avatar: user?.avatar || '',
    password: user?.password || ''
  });

  const userOrders = orders.filter(o => o.customerId === user?.id);

  if (!user) return <div className="p-20 text-center font-bold text-zinc-500">{t.profile.loginPrompt}</div>;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserInfo(formData);
    setIsEditing(false);
  };

  const getMethodInfo = (method: PaymentMethod, wallet?: string) => {
    switch(method) {
      case 'bank': return { name: t.checkout.bankTransfer, icon: <CreditCard size={14}/> };
      case 'qris': return { name: t.checkout.qris, icon: <QrCode size={14}/> };
      case 'ewallet': return { name: wallet || t.checkout.ewallet, icon: <Wallet size={14}/> };
      case 'cod': return { name: t.checkout.cod, icon: <Truck size={14}/> };
      default: return { name: method, icon: <CreditCard size={14}/> };
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 flex flex-col gap-10 min-h-[80vh]">
      <div className="flex flex-col md:flex-row gap-10 items-start">
        {/* Profile Card */}
        <div className="w-full md:w-80 bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl animate-fly-left">
          <div className="relative group mx-auto w-28 h-28 mb-6">
            <div className="w-full h-full bg-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-blue-500/30 overflow-hidden border-4 border-white dark:border-zinc-800">
              {user.avatar ? (
                <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
              ) : (
                user.name[0].toUpperCase()
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-white dark:bg-zinc-950 border-2 border-zinc-200 dark:border-zinc-800 rounded-full flex items-center justify-center">
               <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
            </div>
          </div>
          
          <h2 className="text-2xl font-black text-center mb-1 tracking-tight">{user.name}</h2>
          <p className="text-zinc-500 text-center text-sm mb-8 font-medium">{user.email}</p>
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800">
              <Package size={20} className="text-blue-600" />
              <div className="flex flex-col">
                <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">{userOrders.length} {t.profile.orders}</span>
                <span className="text-sm font-black">{t.profile.shoppingHistory}</span>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800">
              <MapPin size={20} className="text-blue-600" />
              <div className="flex flex-col">
                <span className="text-xs text-zinc-400 font-bold uppercase tracking-widest">{t.profile.location}</span>
                <span className="text-sm font-black">{user.location || 'Surabaya, ID'}</span>
              </div>
            </div>
            <button 
              onClick={() => {
                setFormData({
                  name: user.name,
                  email: user.email,
                  location: user.location || '',
                  avatar: user.avatar || '',
                  password: user.password || ''
                });
                setIsEditing(true);
              }}
              className="flex items-center justify-center gap-2 w-full py-4 bg-zinc-950 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-white rounded-[1.5rem] font-bold text-sm mt-4 border border-zinc-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Settings size={16} /> {t.profile.edit}
            </button>
          </div>
        </div>

        {/* Orders History */}
        <div className="flex-1 flex flex-col gap-6 animate-fly-up">
          <h3 className="text-3xl font-black tracking-tight">{t.profile.history}</h3>
          {userOrders.length === 0 ? (
            <div className="py-24 text-center bg-zinc-50 dark:bg-zinc-900 rounded-[3rem] border border-dashed border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-zinc-300 mb-6">
                <Clock size={40} />
              </div>
              <p className="text-zinc-500 font-medium">{t.profile.noOrders}</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {userOrders.map(order => (
                <div key={order.id} className="bg-white dark:bg-zinc-900 p-8 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 flex flex-col md:flex-row gap-8 justify-between items-center shadow-lg hover:border-blue-500/30 transition-all group overflow-hidden relative">
                  
                  {order.status === 'dikirim' && (
                    <div className="absolute top-0 left-0 w-full h-1 bg-zinc-100 dark:bg-zinc-800 z-10">
                      <div className="h-full bg-blue-600 animate-progress origin-left"></div>
                    </div>
                  )}

                  <div className="flex gap-6 items-center">
                    <div className="flex -space-x-6 shrink-0">
                      {order.items.slice(0, 3).map((item, i) => (
                        <div key={i} className="w-20 h-20 rounded-2xl border-4 border-white dark:border-zinc-900 overflow-hidden bg-zinc-100 shadow-md transform group-hover:rotate-3 transition-transform">
                          <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="font-black text-xl">Order #{order.id.toUpperCase()}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{t.profile.placedOn} {new Date(order.createdAt).toLocaleDateString()}</p>
                        {order.status === 'dikirim' && <Loader2 size={12} className="animate-spin text-blue-600" />}
                      </div>
                      <div className="flex items-center gap-1.5 mt-2 bg-zinc-50 dark:bg-zinc-800 w-fit px-3 py-1 rounded-full border border-zinc-100 dark:border-zinc-700">
                        {getMethodInfo(order.paymentMethod, order.walletProvider).icon}
                        <span className="text-[9px] font-black uppercase text-zinc-500">{getMethodInfo(order.paymentMethod, order.walletProvider).name}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 ${
                      order.status === 'selesai' ? 'bg-green-100 text-green-600' :
                      order.status === 'pending' ? 'bg-orange-100 text-orange-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {order.status === 'dikirim' && <Truck size={14} className="animate-pulse" />}
                      {order.status === 'dikirim' ? t.profile.shippingStatus : order.status}
                    </span>
                    <button 
                      onClick={() => setSelectedOrder(order)}
                      className="flex items-center gap-2 px-6 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-blue-600 hover:text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-sm hover:scale-105 active:scale-95 group/btn"
                    >
                      <Eye size={14} className="group-hover/btn:scale-110" /> {t.profile.viewDetails}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-wow">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 max-h-[90vh] flex flex-col relative">
            <div className="p-8 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-950/50">
              <div>
                 <h2 className="text-3xl font-black tracking-tight">{t.profile.orderDetail}</h2>
                 <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{t.profile.orderId}: #{selectedOrder.id}</p>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)} 
                className="p-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-all text-zinc-400 hover:text-zinc-600 active:scale-90"
              >
                <X size={28} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-10 scroll-smooth">
              <div className="flex items-center justify-between p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-3xl border border-zinc-100 dark:border-zinc-800 overflow-hidden relative">
                {selectedOrder.status === 'dikirim' && (
                   <div className="absolute bottom-0 left-0 h-1 bg-blue-600 animate-progress w-full origin-left"></div>
                )}
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-2xl ${
                    selectedOrder.status === 'selesai' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {selectedOrder.status === 'dikirim' ? <Truck size={24} className="animate-pulse" /> : <ShoppingBag size={24} />}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{t.profile.currentStatus}</p>
                    <p className="font-black text-xl capitalize flex items-center gap-2">
                      {selectedOrder.status === 'dikirim' ? t.profile.shippingStatus : selectedOrder.status}
                      {selectedOrder.status === 'dikirim' && <Loader2 size={18} className="animate-spin text-blue-50" />}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{t.profile.payMethod}</p>
                  <div className="flex items-center gap-2 justify-end">
                    {getMethodInfo(selectedOrder.paymentMethod, selectedOrder.walletProvider).icon}
                    <p className="font-black">{getMethodInfo(selectedOrder.paymentMethod, selectedOrder.walletProvider).name}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">{t.profile.orderedProd}</h4>
                <div className="flex flex-col gap-3">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 bg-zinc-50 dark:bg-zinc-800/30 rounded-2xl border border-zinc-50 dark:border-zinc-800/50">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0">
                        <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                      </div>
                      <div className="flex-1">
                        <p className="font-black">{item.name}</p>
                        <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">{item.quantity} {t.profile.unit} • {formatPrice(item.price)} / {t.profile.unit}</p>
                      </div>
                      <p className="font-black text-lg">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {selectedOrder.paymentProof && (
                <div className="flex flex-col gap-4">
                   <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">{t.dashboard.paymentProof}</h4>
                   <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4">
                      <img src={selectedOrder.paymentProof} className="w-full h-full object-contain rounded-xl" alt="Bukti Transfer" />
                   </div>
                </div>
              )}

              <div className="p-10 bg-zinc-950 text-white rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl rounded-full"></div>
                 <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
                    <span className="text-zinc-500 text-sm font-bold uppercase tracking-widest">{t.profile.subtotal}</span>
                    <span className="font-bold text-lg">{formatPrice(selectedOrder.total / 1.1)}</span>
                 </div>
                 <div className="flex justify-between items-center mb-8">
                    <span className="text-zinc-500 text-sm font-bold uppercase tracking-widest">{t.profile.tax}</span>
                    <span className="font-bold text-lg text-blue-400">{formatPrice(selectedOrder.total - (selectedOrder.total / 1.1))}</span>
                 </div>
                 <div className="flex justify-between items-end">
                    <div>
                       <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1 block">{t.profile.totalPay}</span>
                       <p className="text-5xl font-black tracking-tighter">{formatPrice(selectedOrder.total)}</p>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black text-green-500 uppercase tracking-widest bg-green-500/10 px-4 py-2 rounded-full border border-green-500/20">
                       <CreditCard size={14} /> {selectedOrder.paymentMethod === 'cod' ? t.profile.pendingCod : t.profile.paid}
                    </div>
                 </div>
              </div>
            </div>
            
            <div className="p-8 bg-zinc-50 dark:bg-zinc-950/50 border-t border-zinc-100 dark:border-zinc-800">
               <button 
                 onClick={() => setSelectedOrder(null)} 
                 className="w-full py-5 bg-zinc-900 dark:bg-blue-600 text-white rounded-2xl font-black text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl"
               >
                 {t.profile.closeDetails}
               </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Edit Profile Modal Updated with Avatar & Password */}
      {isEditing && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-wow">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 max-h-[90vh] flex flex-col">
            <div className="p-10 border-b border-zinc-50 dark:border-zinc-800 flex justify-between items-center">
              <h2 className="text-3xl font-black tracking-tight">{t.profile.edit}</h2>
              <button onClick={() => setIsEditing(false)} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-400">
                <X size={24} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-10 hide-scrollbar">
              <form onSubmit={handleSave} className="flex flex-col gap-8">
                {/* Avatar Preview & URL */}
                <div className="flex flex-col md:flex-row gap-8 items-center border-b border-zinc-50 dark:border-zinc-800 pb-10">
                  <div className="w-32 h-32 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center overflow-hidden border-4 border-blue-600/20 shadow-xl shrink-0">
                    {formData.avatar ? (
                      <img src={formData.avatar} className="w-full h-full object-cover" alt="Preview" onError={(e) => (e.currentTarget.src = 'https://placehold.co/200x200?text=Invalid+URL')} />
                    ) : (
                      <ImageIcon className="text-zinc-400" size={40} />
                    )}
                  </div>
                  <div className="flex-1 flex flex-col gap-2 w-full">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">{t.profile.avatarUrl}</label>
                    <div className="relative">
                      <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                      <input 
                        type="text" 
                        value={formData.avatar}
                        onChange={e => setFormData({...formData, avatar: e.target.value})}
                        placeholder="Paste image link here (URL)"
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold text-sm"
                      />
                    </div>
                    <p className="text-[10px] text-zinc-400 italic">{t.profile.avatarInst}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">{t.auth.nameLabel}</label>
                    <div className="relative">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                      <input 
                        type="text" required 
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">{t.auth.emailLabel}</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                      <input 
                        type="email" required 
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">{t.profile.location}</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                      <input 
                        type="text" 
                        value={formData.location}
                        onChange={e => setFormData({...formData, location: e.target.value})}
                        placeholder="Surabaya, ID"
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-black uppercase tracking-widest text-zinc-400 ml-1">{t.profile.newPass}</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
                      <input 
                        type="password" 
                        value={formData.password}
                        onChange={e => setFormData({...formData, password: e.target.value})}
                        placeholder="••••••••"
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold text-sm"
                      />
                    </div>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full py-5 bg-blue-600 text-white rounded-[2rem] font-black text-xl hover:bg-blue-700 transition-all hover:scale-[1.02] active:scale-[0.98] mt-4 shadow-xl shadow-blue-500/30 flex items-center justify-center gap-3"
                >
                  <Save size={22} /> {t.profile.saveChanges}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
