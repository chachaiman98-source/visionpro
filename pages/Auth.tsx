
import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User as UserIcon, ShieldAlert, Store, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Role } from '../types';

interface LoginFormProps {
  role: Role;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
}

const BaseLogin: React.FC<LoginFormProps> = ({ role, title, subtitle, icon }) => {
  const { setUser, registeredUsers, t } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const foundUser = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      setError(t.auth.userNotFound);
      return;
    }

    if (foundUser.status === 'blocked') {
      setError(t.auth.blockedError);
      return;
    }

    if (foundUser.role !== role) {
      setError(`Account registered as ${foundUser.role}, not ${role}.`);
      return;
    }

    if (foundUser.password && foundUser.password !== password) {
      setError(t.auth.loginError);
      return;
    }

    setUser(foundUser);
    
    if (role === 'seller') window.location.hash = '#/seller/dashboard';
    else if (role === 'admin') window.location.hash = '#/admin/dashboard';
    else window.location.hash = '#/';
  };

  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const roleTitle = role === 'admin' ? t.auth.admin : role === 'seller' ? t.auth.seller : t.auth.customer;

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-500">
      <div className="w-full max-w-[480px] bg-white dark:bg-zinc-900/50 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-800 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] dark:shadow-none animate-page-reveal backdrop-blur-xl">
        <div className="text-center mb-12 flex flex-col items-center gap-4">
          {icon ? (
            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600 mb-2">
              {icon}
            </div>
          ) : (
            <div className="h-2 w-12 bg-blue-600 rounded-full mb-2"></div>
          )}
          <h1 className="text-5xl font-black tracking-tight text-zinc-900 dark:text-white leading-tight">{title}</h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg font-medium">{subtitle}</p>
        </div>
        
        {error && (
          <div className="mb-8 p-5 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold animate-wow">
            <AlertCircle size={18} />
            {error}
          </div>
        )}
        
        <form onSubmit={handleLogin} className="flex flex-col gap-8">
          <div className="flex flex-col gap-2.5">
            <label className="text-sm font-black text-zinc-800 dark:text-zinc-200 ml-1 uppercase tracking-wider">{t.auth.emailLabel}</label>
            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={20} />
              <input 
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="email@vision.com"
                className="w-full pl-16 pr-6 py-5 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 border-2 border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all text-zinc-900 dark:text-white font-bold"
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-2.5">
            <label className="text-sm font-black text-zinc-800 dark:text-zinc-200 ml-1 uppercase tracking-wider">{t.auth.passLabel}</label>
            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={20} />
              <input 
                type={showPassword ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-16 pr-16 py-5 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 border-2 border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all text-zinc-900 dark:text-white font-bold"
              />
              <button 
                type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          
          <button type="submit" className={`w-full py-6 rounded-[1.8rem] font-black text-lg transition-all hover:scale-[1.02] active:scale-[0.98] mt-4 shadow-xl uppercase tracking-widest ${
            role === 'admin' ? 'bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950' : 
            role === 'seller' ? 'bg-blue-600 text-white shadow-blue-600/20' : 
            'bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 shadow-zinc-900/10'
          }`}>
            {t.auth.loginAs} {roleTitle}
          </button>
        </form>

        <div className="mt-12 pt-10 border-t border-zinc-100 dark:border-zinc-800/50 flex flex-col gap-6 text-center">
          {role === 'customer' && (
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {t.auth.noAccount} <a href="#/register" onClick={navigateTo('#/register')} className="text-blue-600 font-black hover:underline ml-1">{t.nav.register}</a>
            </p>
          )}
          
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
            {role !== 'customer' && <a href="#/login" onClick={navigateTo('#/login')} className="hover:text-blue-600 transition-colors">{t.auth.customer}</a>}
            {role !== 'seller' && <a href="#/seller/login" onClick={navigateTo('#/seller/login')} className="hover:text-blue-600 transition-colors">{t.auth.sellerHub}</a>}
            {role !== 'admin' && <a href="#/admin/login" onClick={navigateTo('#/admin/login')} className="hover:text-blue-600 transition-colors">{t.auth.adminControl}</a>}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Login: React.FC = () => {
  const { t } = useAppContext();
  return (
    <BaseLogin 
      role="customer" 
      title={t.auth.welcome} 
      subtitle={t.auth.loginSub} 
    />
  );
};

export const SellerLogin: React.FC = () => {
  const { t } = useAppContext();
  return (
    <BaseLogin 
      role="seller" 
      title={t.auth.sellerHub} 
      subtitle={t.auth.manageBusiness} 
      icon={<Store size={32} />}
    />
  );
};

export const AdminLogin: React.FC = () => {
  const { t } = useAppContext();
  return (
    <BaseLogin 
      role="admin" 
      title={t.auth.adminControl} 
      subtitle={t.auth.systemPortal} 
      icon={<ShieldAlert size={32} />}
    />
  );
};

export const Register: React.FC = () => {
  const { setUser, addRegisteredUser, registeredUsers, t } = useAppContext();
  const [role, setRole] = useState<Role>('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const exists = registeredUsers.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      setError(t.auth.alreadyExists);
      return;
    }

    const newUser = { 
      id: 'u' + Math.random().toString(36).substr(2, 9), 
      name, 
      email, 
      role, 
      password,
      status: 'active' as const
    };
    
    addRegisteredUser(newUser);
    setUser(newUser);
    
    window.location.hash = role === 'seller' ? '#/seller/dashboard' : '#/';
  };

  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-zinc-50 dark:bg-zinc-950 transition-colors duration-500">
      <div className="w-full max-w-[520px] bg-white dark:bg-zinc-900/50 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-800 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] animate-page-reveal backdrop-blur-xl">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black tracking-tight text-zinc-900 dark:text-white mb-3 leading-tight">{t.auth.createAccount}</h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-lg font-medium">{t.auth.registerSub}</p>
        </div>

        {error && (
          <div className="mb-8 p-5 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30 rounded-2xl flex items-center gap-3 text-red-600 text-sm font-bold animate-wow">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        <div className="flex gap-2 p-2 bg-zinc-100 dark:bg-zinc-800 rounded-3xl mb-10">
          {(['customer', 'seller'] as Role[]).map(r => (
            <button 
              key={r} 
              type="button"
              onClick={() => setRole(r)}
              className={`flex-1 py-4 text-xs font-black uppercase tracking-widest rounded-2xl transition-all ${role === r ? 'bg-white dark:bg-zinc-700 shadow-md scale-100 text-zinc-900 dark:text-white' : 'text-zinc-400 scale-95 opacity-60'}`}
            >
              {r === 'customer' ? t.auth.customer : t.auth.seller}
            </button>
          ))}
        </div>

        <form onSubmit={handleRegister} className="flex flex-col gap-8">
          <div className="flex flex-col gap-2.5">
            <label className="text-xs font-black text-zinc-800 dark:text-zinc-200 ml-1 uppercase tracking-widest">{t.auth.nameLabel}</label>
            <div className="relative group">
              <UserIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={20} />
              <input 
                type="text" required value={name} onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-16 pr-6 py-5 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 border-2 border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all text-zinc-900 dark:text-white font-bold"
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-2.5">
            <label className="text-xs font-black text-zinc-800 dark:text-zinc-200 ml-1 uppercase tracking-widest">{t.auth.emailLabel}</label>
            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={20} />
              <input 
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full pl-16 pr-6 py-5 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 border-2 border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all text-zinc-900 dark:text-white font-bold"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <label className="text-xs font-black text-zinc-800 dark:text-zinc-200 ml-1 uppercase tracking-widest">{t.auth.passLabel}</label>
            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={20} />
              <input 
                type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-16 pr-16 py-5 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 border-2 border-transparent focus:border-blue-600 focus:bg-white dark:focus:bg-zinc-800 outline-none transition-all text-zinc-900 dark:text-white font-bold"
              />
              <button 
                type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-[1.8rem] font-black text-lg hover:bg-blue-700 transition-all hover:scale-[1.02] active:scale-[0.98] mt-4 shadow-xl shadow-blue-500/20 uppercase tracking-widest">
            {t.nav.register} {role === 'customer' ? t.auth.customer : t.auth.seller}
          </button>
        </form>
        
        <div className="mt-12 pt-10 border-t border-zinc-100 dark:border-zinc-800/50 text-center">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {t.auth.haveAccount} <a href="#/login" onClick={navigateTo('#/login')} className="text-blue-600 font-black hover:underline ml-1">{t.nav.login}</a>
          </p>
        </div>
      </div>
    </div>
  );
};
