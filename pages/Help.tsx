
import React from 'react';
import { Search, HelpCircle, Package, RefreshCw, CreditCard, ChevronRight } from 'lucide-react';

const Help: React.FC = () => {
  const faqs = [
    {
      q: "How do I track my order?",
      a: "Once your order ships, you will receive an email with a tracking number. You can also view status in your Profile under Order History."
    },
    {
      q: "What is the return policy?",
      a: "We offer a 30-day no-questions-asked return policy for all our standard eyewear. Custom VR lenses are subject to a small restocking fee."
    },
    {
      q: "Are the lenses prescription-ready?",
      a: "Yes, our Vision Original series can be fitted with your specific prescription by selecting the 'Minus' or 'Plus' options at checkout."
    },
    {
      q: "Is Vision Pro VR compatible with all headsets?",
      a: "Vision Pro VR is designed as a standalone computing experience, but our lenses can be customized for major VR platforms."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 flex flex-col gap-16">
      <div className="text-center max-w-3xl mx-auto flex flex-col gap-6">
        <h1 className="text-5xl font-black tracking-tight">Help Center</h1>
        <p className="text-zinc-500 text-lg">Find answers to your questions or get in touch with our specialist team.</p>
        <div className="relative mt-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <input 
            type="text" 
            placeholder="Search for help topics..." 
            className="w-full pl-12 pr-4 py-4 rounded-2xl border dark:bg-zinc-900 dark:border-zinc-800 outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Shipping & Delivery", icon: Package, desc: "Track your vision from our studio to your door." },
          { title: "Returns & Exchanges", icon: RefreshCw, desc: "Not the perfect fit? We make returns easy." },
          { title: "Payments & Billing", icon: CreditCard, desc: "Secure transactions and flexible payment options." }
        ].map((item, i) => (
          <div key={i} className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 hover:shadow-xl transition-all cursor-pointer group">
            <item.icon className="text-blue-600 mb-6 group-hover:scale-110 transition-transform" size={32} />
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-zinc-500 text-sm mb-4">{item.desc}</p>
            <span className="text-blue-600 text-sm font-bold flex items-center gap-1">Learn more <ChevronRight size={14} /></span>
          </div>
        ))}
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-900/50 p-10 rounded-[3rem] border border-zinc-100 dark:border-zinc-800">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
          <HelpCircle className="text-blue-600" /> Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {faqs.map((faq, i) => (
            <div key={i} className="flex flex-col gap-3">
              <h4 className="font-bold text-lg">{faq.q}</h4>
              <p className="text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Help;
