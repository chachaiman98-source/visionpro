
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Product, CartItem, Order, Role, ChatMessage, SiteSettings } from '../types';
import { INITIAL_PRODUCTS } from '../constants';
import { translations } from '../translations';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  updateUserInfo: (updatedData: Partial<User>) => void;
  registeredUsers: User[];
  addRegisteredUser: (user: User) => void;
  updateRegisteredUser: (userId: string, data: Partial<User>) => void;
  deleteRegisteredUser: (userId: string) => void;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  chatMessages: ChatMessage[];
  addChatMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  siteSettings: SiteSettings;
  updateSiteSettings: (settings: SiteSettings) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  language: 'id' | 'en';
  setLanguage: (lang: 'id' | 'en') => void;
  currency: 'IDR' | 'USD';
  setCurrency: (currency: 'IDR' | 'USD') => void;
  formatPrice: (amountInIDR: number) => string;
  t: any;
}

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroImage: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2078&auto=format&fit=crop',
  categories: [
    { 
      title: "Kacamata VR", 
      img: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=2070&auto=format&fit=crop', 
      category: 'VR',
      description: 'Kacamata VR (Virtual Reality) Vision Pro adalah puncak komputasi spasial. Perangkat ini menggabungkan konten digital dengan dunia fisik Anda secara mulus.',
      features: ['Layar Micro-OLED', 'Audio Spasial', 'Pelacakan Mata']
    },
    { 
      title: "Kacamata Sepeda", 
      img: 'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?q=80&w=2070&auto=format&fit=crop', 
      category: 'Cycling',
      description: 'Didesain untuk kecepatan dan perlindungan maksimal. Kacamata sepeda kami menggunakan lensa polarized polikarbonat yang tahan benturan.',
      features: ['Lensa Polarized', 'Bingkai TR90 Ringan', 'Anti-Embun']
    },
    { 
      title: "Kacamata Vision Asli", 
      img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop', 
      category: 'Vision Original',
      description: 'Koleksi klasik yang tidak lekang oleh waktu. Vision Original menggabungkan estetika desain minimalis dengan material premium.',
      features: ['Material Titanium', 'Lensa Custom', 'Desain Ergonomis']
    }
  ]
};

const DEFAULT_USERS: User[] = [
  { id: 'u1', name: 'Admin Vision', email: 'admin@gmail.com', role: 'admin', password: '123', location: 'Jakarta, ID', status: 'active' },
  { id: 'u2', name: 'Vision Seller', email: 'seller@gmail.com', role: 'seller', password: '123', location: 'Surabaya, ID', status: 'active' },
  { id: 'u3', name: 'Chacha', email: 'customer@gmail.com', role: 'customer', password: '123', location: 'Bandung, ID', status: 'active' },
];

const EXCHANGE_RATE = 16000; // 1 USD = 16,000 IDR

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('vision_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('vision_all_users');
    return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('vision_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('vision_site_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SITE_SETTINGS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('vision_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('vision_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('vision_chats');
    return saved ? JSON.parse(saved) : [
      { id: 'initial-1', senderId: 'admin', receiverId: 'all', text: 'Halo! Saya Admin Vision. Ada yang bisa saya bantu?', timestamp: new Date().toISOString() }
    ];
  });

  const [language, setLanguage] = useState<'id' | 'en'>(() => {
    return (localStorage.getItem('vision_lang') as 'id' | 'en') || 'id';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('vision_theme') as 'light' | 'dark') || 'dark';
  });

  const [currency, setCurrency] = useState<'IDR' | 'USD'>(() => {
    return (localStorage.getItem('vision_currency') as 'IDR' | 'USD') || 'IDR';
  });

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    localStorage.setItem('vision_theme', theme);
  }, [theme]);

  // Security Check: If the current user is blocked in the global list, logout immediately
  useEffect(() => {
    if (user) {
      const currentUserInList = registeredUsers.find(u => u.id === user.id);
      if (currentUserInList && currentUserInList.status === 'blocked') {
        setUser(null);
        window.location.hash = '#/login';
      }
    }
  }, [registeredUsers, user]);

  useEffect(() => {
    localStorage.setItem('vision_user', JSON.stringify(user));
    localStorage.setItem('vision_all_users', JSON.stringify(registeredUsers));
    localStorage.setItem('vision_products', JSON.stringify(products));
    localStorage.setItem('vision_site_settings', JSON.stringify(siteSettings));
    localStorage.setItem('vision_cart', JSON.stringify(cart));
    localStorage.setItem('vision_orders', JSON.stringify(orders));
    localStorage.setItem('vision_chats', JSON.stringify(chatMessages));
    localStorage.setItem('vision_lang', language);
    localStorage.setItem('vision_currency', currency);
  }, [user, registeredUsers, products, siteSettings, cart, orders, chatMessages, language, currency]);

  const formatPrice = (amountInIDR: number) => {
    if (currency === 'USD') {
      const usdAmount = amountInIDR / EXCHANGE_RATE;
      return `$${usdAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return `Rp ${amountInIDR.toLocaleString('id-ID')}`;
  };

  const updateSiteSettings = (newSettings: SiteSettings) => setSiteSettings(newSettings);

  const addRegisteredUser = (newUser: User) => setRegisteredUsers(prev => [...prev, newUser]);

  const updateRegisteredUser = (userId: string, data: Partial<User>) => {
    setRegisteredUsers(prev => prev.map(u => u.id === userId ? { ...u, ...data } : u));
    // Also update logged in user if they are the one being edited
    if (user && user.id === userId) {
      setUser({ ...user, ...data });
    }
  };

  const deleteRegisteredUser = (userId: string) => {
    setRegisteredUsers(prev => prev.filter(u => u.id !== userId));
  };

  const updateUserInfo = (updatedData: Partial<User>) => {
    if (!user) return;
    updateRegisteredUser(user.id, updatedData);
  };

  const addToCart = (product: Product, quantity: number = 1) => {
    const actualProduct = products.find(p => p.id === product.id);
    if (!actualProduct) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      return [...prev, { ...product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity } : item));
  };

  const removeFromCart = (productId: string) => setCart(prev => prev.filter(item => item.id !== productId));
  const clearCart = () => setCart([]);
  
  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    setProducts(prevProducts => prevProducts.map(p => {
      const itemInOrder = order.items.find(item => item.id === p.id);
      return itemInOrder ? { ...p, stock: Math.max(0, p.stock - itemInOrder.quantity) } : p;
    }));
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const addChatMessage = (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    setChatMessages(prev => [...prev, { ...msg, id: Math.random().toString(36).substr(2, 9), timestamp: new Date().toISOString() }]);
  };

  const t = translations[language];

  return (
    <AppContext.Provider value={{
      user, setUser, updateUserInfo, registeredUsers, addRegisteredUser, updateRegisteredUser, deleteRegisteredUser, products, setProducts, cart, addToCart, removeFromCart, updateCartQuantity, clearCart,
      orders, addOrder, updateOrderStatus, chatMessages, addChatMessage, siteSettings, updateSiteSettings, theme, setTheme, language, setLanguage, currency, setCurrency, formatPrice, t
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
