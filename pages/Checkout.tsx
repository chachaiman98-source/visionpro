
import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, Upload, CreditCard, ChevronRight, ArrowLeft, ShoppingBag, QrCode, Wallet, Truck, Info, Check, ExternalLink, Printer, Download, Share2, FileText, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { PaymentMethod, Order } from '../types';

const Checkout: React.FC = () => {
  const { cart, user, addOrder, clearCart, formatPrice, t } = useAppContext();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postal, setPostal] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bank');
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const [paymentProof, setPaymentProof] = useState<string | null>(null);
  const [finalOrder, setFinalOrder] = useState<Order | null>(null);

  const orderSummary = useMemo(() => {
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }, [cart]);

  useEffect(() => {
    if (cart.length === 0 && !finalOrder) {
      const timer = setTimeout(() => {
        if (window.location.hash === '#/checkout') window.location.hash = '#/products';
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [cart, finalOrder]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPaymentProof(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handlePlaceOrder = () => {
    if (!user) {
      alert(t.language === 'id' ? 'Silakan login terlebih dahulu.' : 'Please login first.');
      window.location.hash = '#/login';
      return;
    }
    
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(),
      customerId: user.id,
      sellerId: cart[0]?.sellerId || 'seller1',
      items: [...cart],
      total: orderSummary.total,
      status: 'pending',
      paymentMethod,
      walletProvider: paymentMethod === 'ewallet' ? (selectedWallet || undefined) : undefined,
      paymentProof: paymentProof || undefined,
      createdAt: new Date().toISOString()
    };

    setFinalOrder(newOrder);
    addOrder(newOrder);
    setStep(3);
    clearCart();
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadInvoice = () => {
    if (!finalOrder) return;

    const invoiceContent = `
      VISION PREMIUM EYEWEAR
      INVOICE: #${finalOrder.id}
      DATE: ${new Date(finalOrder.createdAt).toLocaleString()}
      CUSTOMER: ${user?.name}
      EMAIL: ${user?.email}
      
      -----------------------------------------
      ITEMS:
      ${finalOrder.items.map(item => `- ${item.name} (${item.quantity}x): ${formatPrice(item.price * item.quantity)}`).join('\n')}
      
      -----------------------------------------
      SUBTOTAL: ${formatPrice(finalOrder.total / 1.1)}
      TAX (10%): ${formatPrice(finalOrder.total - (finalOrder.total / 1.1))}
      TOTAL: ${formatPrice(finalOrder.total)}
      
      PAYMENT METHOD: ${finalOrder.paymentMethod.toUpperCase()}
      STATUS: PAID
      
      Thank you for choosing Vision.
    `;

    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice_VISION_${finalOrder.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const paymentMethods: { id: PaymentMethod; name: string; icon: React.ReactNode; desc: string }[] = [
    { id: 'bank', name: t.checkout.bankTransfer, icon: <CreditCard size={20} />, desc: t.language === 'id' ? 'Transfer antar bank manual' : 'Manual bank transfer' },
    { id: 'qris', name: t.checkout.qris, icon: <QrCode size={20} />, desc: t.language === 'id' ? 'Scan barcode bayar instan' : 'Instant scan to pay' },
    { id: 'ewallet', name: t.checkout.ewallet, icon: <Wallet size={20} />, desc: t.language === 'id' ? 'GoPay, OVO, Dana' : 'GoPay, OVO, Dana' },
    { id: 'cod', name: t.checkout.cod, icon: <Truck size={20} />, desc: t.language === 'id' ? 'Bayar saat barang sampai' : 'Pay when arrives' },
  ];

  // STEP 3: SUCCESS & INVOICE VIEW
  if (step === 3 && finalOrder) {
    return (
      <div className="container mx-auto px-4 py-12 flex flex-col items-center gap-10 animate-page-reveal min-h-screen">
        <div className="w-full max-w-xl flex flex-col gap-8">
          
          {/* Invoice Card - Premium Dark Aesthetics */}
          <div className="bg-[#0e0e0e] rounded-[3.5rem] border border-zinc-800/40 shadow-2xl overflow-hidden animate-fly-up">
            <div className="p-12 flex flex-col gap-12">
              {/* Ringkasan Header */}
              <div>
                 <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-10 border-b border-zinc-800/50 pb-5">
                   RINGKASAN
                 </h3>
                 <div className="flex flex-col gap-8">
                    {finalOrder.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center group">
                        <div className="flex items-center gap-5">
                           <div className="w-9 h-9 rounded-xl bg-zinc-800/50 border border-zinc-700/30 flex items-center justify-center text-[11px] font-black text-zinc-500">
                             {item.quantity}x
                           </div>
                           <span className="font-black text-white text-xl tracking-tight">
                             {item.name}
                           </span>
                        </div>
                        <span className="font-black text-white text-xl">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Totals Section */}
              <div className="flex flex-col gap-5 pt-10 border-t border-zinc-800/50">
                 <div className="flex justify-between items-center text-zinc-500">
                    <span className="font-bold text-base tracking-tight">Subtotal</span>
                    <span className="font-bold text-base">{formatPrice(finalOrder.total / 1.1)}</span>
                 </div>
                 <div className="flex justify-between items-center text-zinc-500">
                    <span className="font-bold text-base tracking-tight">Tax (10%)</span>
                    <span className="font-bold text-base">{formatPrice(finalOrder.total - (finalOrder.total / 1.1))}</span>
                 </div>
                 <div className="flex justify-between items-end mt-6">
                    <span className="text-3xl font-black text-white tracking-tighter">Total</span>
                    <span className="text-[2.75rem] font-black text-blue-500 tracking-tighter">
                      {formatPrice(finalOrder.total)}
                    </span>
                 </div>
              </div>
            </div>

            {/* Actions Bar inside card */}
            <div className="p-12 bg-zinc-900/40 border-t border-zinc-800/50 flex gap-6">
               <button 
                onClick={handlePrint}
                className="flex-1 py-6 bg-zinc-800/60 hover:bg-zinc-800 text-white rounded-[1.8rem] font-black text-[10px] uppercase tracking-[0.3em] flex items-center justify-center gap-3 transition-all active:scale-95 border border-zinc-700/20 shadow-lg"
               >
                 <Printer size={18} className="text-zinc-400" /> PRINT
               </button>
               <button 
                onClick={handleDownloadInvoice}
                className="flex-1 py-6 bg-transparent border-2 border-zinc-800 hover:border-zinc-700 text-white rounded-[1.8rem] font-black text-[10px] uppercase tracking-[0.3em] flex items-center justify-center gap-3 transition-all active:scale-95"
               >
                 <Download size={18} className="text-zinc-400" /> SAVE PDF
               </button>
            </div>
          </div>

          {/* Large Navigation Buttons at bottom */}
          <div className="flex flex-col gap-4 mt-6 px-4">
             <button 
               onClick={() => window.location.hash = '#/profile'} 
               className="w-full py-7 bg-blue-600 text-white rounded-[2.2rem] font-black text-xl md:text-2xl shadow-[0_25px_60px_rgba(0,113,227,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all"
             >
               View Order Status
             </button>
             <button 
               onClick={() => window.location.hash = '#/'} 
               className="w-full py-7 bg-zinc-900/60 hover:bg-zinc-900 text-zinc-200 rounded-[2.2rem] font-black text-xl md:text-2xl transition-all active:scale-[0.98] border border-zinc-800/50 backdrop-blur-md"
             >
               Back to Home
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl animate-page-reveal">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Checkout Steps 1 & 2 */}
        <div className="flex-1">
          <div className="flex items-center gap-6 mb-12">
            <div className="flex flex-col items-center gap-2">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-zinc-100 text-zinc-400'}`}>1</div>
              <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">{t.checkout.details}</span>
            </div>
            <div className="h-px w-20 bg-zinc-200 dark:bg-zinc-800"></div>
            <div className="flex flex-col items-center gap-2">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-zinc-100 text-zinc-400'}`}>2</div>
              <span className="text-[9px] font-black uppercase tracking-widest text-zinc-400">{t.checkout.payment}</span>
            </div>
          </div>

          {step === 1 ? (
            <div className="bg-white dark:bg-zinc-900 p-10 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl flex flex-col gap-8">
              <h2 className="text-4xl font-black tracking-tighter">{t.checkout.details}</h2>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">{t.checkout.address}</label>
                  <textarea 
                    className="w-full p-6 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium text-sm"
                    rows={3} placeholder={t.checkout.addressPlaceholder} value={address} onChange={e => setAddress(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">{t.checkout.city}</label>
                    <input className="p-5 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 font-bold" value={city} onChange={e => setCity(e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-400 ml-1">{t.checkout.postal}</label>
                    <input className="p-5 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 font-bold" value={postal} onChange={e => setPostal(e.target.value)} />
                  </div>
                </div>
              </div>
              <button disabled={!address || !city} onClick={() => setStep(2)} className="w-full py-6 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 disabled:opacity-30 shadow-xl transition-all active:scale-95">
                {t.checkout.continue} <ChevronRight size={24} />
              </button>
            </div>
          ) : (
            <div className="bg-white dark:bg-zinc-900 p-10 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl flex flex-col gap-10">
              <h2 className="text-4xl font-black tracking-tighter">{t.checkout.payment}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {paymentMethods.map(m => (
                  <button key={m.id} onClick={() => setPaymentMethod(m.id)} className={`flex items-center gap-4 p-5 rounded-[1.8rem] border transition-all text-left ${paymentMethod === m.id ? 'bg-blue-600 text-white border-blue-500 shadow-xl shadow-blue-500/30 scale-[1.02]' : 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-100 dark:border-zinc-800 hover:bg-zinc-100'}`}>
                    <div className={`p-3 rounded-2xl ${paymentMethod === m.id ? 'bg-white/20' : 'bg-white dark:bg-zinc-700 text-blue-600'}`}>{m.icon}</div>
                    <div><p className="font-black text-sm">{m.name}</p><p className={`text-[9px] font-bold ${paymentMethod === m.id ? 'text-white/70' : 'text-zinc-400'}`}>{m.desc}</p></div>
                  </button>
                ))}
              </div>

              {/* Instructions Box */}
              <div className="p-8 bg-zinc-50 dark:bg-zinc-950 rounded-[2rem] border border-zinc-100 dark:border-zinc-800">
                {paymentMethod === 'bank' && (
                  <div className="flex flex-col gap-4">
                    <p className="text-[10px] font-black uppercase text-blue-600 tracking-widest">Vision Bank Transfer</p>
                    <div className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-50 dark:border-zinc-800 shadow-sm">
                      <p className="text-2xl font-black tracking-tighter">1234-5678-9012</p>
                      <p className="text-xs text-zinc-500 mt-2">PT VISION GLOBAL INDONESIA</p>
                    </div>
                  </div>
                )}
                {paymentMethod === 'qris' && (
                  <div className="flex flex-col items-center gap-4 py-4">
                    <div className="p-4 bg-white rounded-3xl shadow-xl"><img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" className="w-48 h-48" alt="QRIS" /></div>
                    <p className="text-xs text-zinc-400 font-medium">Scan QRIS Vision via any digital bank app.</p>
                  </div>
                )}
                {paymentMethod === 'cod' && (
                  <div className="flex flex-col items-center text-center gap-4 py-4">
                    <Truck size={48} className="text-blue-600" />
                    <p className="text-sm font-medium text-zinc-500">{t.checkout.codDesc}</p>
                  </div>
                )}
                {paymentMethod === 'ewallet' && (
                   <div className="flex flex-col gap-6">
                      <div className="grid grid-cols-3 gap-3">
                        {['GoPay', 'OVO', 'Dana'].map(w => (
                          <button key={w} onClick={() => setSelectedWallet(w)} className={`py-4 rounded-2xl border font-black text-xs transition-all ${selectedWallet === w ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-zinc-900' : 'bg-white dark:bg-zinc-900 border-zinc-100 text-zinc-400'}`}>{w}</button>
                        ))}
                      </div>
                   </div>
                )}
              </div>

              {paymentMethod !== 'cod' && (
                <label className="relative border-4 border-dashed border-zinc-100 dark:border-zinc-800 rounded-[2.5rem] h-60 flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-zinc-50 transition-all overflow-hidden group">
                  <input type="file" className="hidden" onChange={handleFileChange} />
                  {paymentProof ? (
                    <img src={paymentProof} className="w-full h-full object-contain p-4" />
                  ) : (
                    <>
                      <Upload size={32} className="text-zinc-300 group-hover:text-blue-600 group-hover:scale-110 transition-all" />
                      <p className="text-xs font-black uppercase tracking-widest text-zinc-400">{t.checkout.uploadClick}</p>
                    </>
                  )}
                </label>
              )}

              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="flex-1 py-6 bg-zinc-100 dark:bg-zinc-800 rounded-[2rem] font-black text-sm uppercase tracking-widest transition-all">Back</button>
                <button disabled={paymentMethod !== 'cod' && !paymentProof} onClick={handlePlaceOrder} className="flex-[2] py-6 bg-blue-600 text-white rounded-[2rem] font-black text-xl shadow-2xl shadow-blue-500/30 transition-all active:scale-95 disabled:opacity-30">Place Order</button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Summary */}
        <div className="w-full lg:w-96 flex flex-col gap-8">
          <div className="bg-white dark:bg-zinc-900 p-10 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl h-fit sticky top-24">
            <h3 className="text-2xl font-black tracking-tighter mb-8">{t.checkout.summary}</h3>
            <div className="flex flex-col gap-6 max-h-[300px] overflow-y-auto mb-8 pr-4 hide-scrollbar">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-zinc-50 dark:bg-zinc-800 border border-zinc-100 shrink-0"><img src={item.image} className="w-full h-full object-cover" /></div>
                  <div className="flex-1"><p className="font-black text-sm leading-tight">{item.name}</p><p className="text-[10px] text-zinc-400 font-bold uppercase mt-1">{item.quantity} Unit</p></div>
                  <p className="font-bold text-sm">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-4 pt-8 border-t border-zinc-50 dark:border-zinc-800">
              <div className="flex justify-between text-xs font-bold text-zinc-400 uppercase tracking-widest"><span>Subtotal</span><span className="text-zinc-900 dark:text-zinc-100">{formatPrice(orderSummary.subtotal)}</span></div>
              <div className="flex justify-between text-xs font-bold text-zinc-400 uppercase tracking-widest"><span>{t.checkout.shipping}</span><span className="text-green-600">{t.checkout.free}</span></div>
              <div className="flex justify-between text-xs font-bold text-zinc-400 uppercase tracking-widest"><span>Tax (10%)</span><span className="text-zinc-900 dark:text-zinc-100">{formatPrice(orderSummary.tax)}</span></div>
              <div className="flex justify-between items-end mt-4 pt-4 border-t border-zinc-50 dark:border-zinc-800">
                <span className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-1">{t.cart.total}</span>
                <span className="text-3xl font-black tracking-tighter">{formatPrice(orderSummary.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
