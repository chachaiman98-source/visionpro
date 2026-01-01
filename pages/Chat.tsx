
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Send, User as UserIcon, MessageSquare, Search, Phone, Video, Info, ShieldCheck, CheckCheck, UserCircle, Store } from 'lucide-react';

const Chat: React.FC = () => {
  const { user, chatMessages, addChatMessage, registeredUsers, t } = useAppContext();
  const [input, setInput] = useState('');
  const [selectedContactId, setSelectedContactId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Jika bukan admin, otomatis chat ke Admin (u1)
  useEffect(() => {
    if (user && user.role !== 'admin') {
      setSelectedContactId('u1');
    }
  }, [user]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatMessages, selectedContactId]);

  // Cari daftar kontak unik untuk Admin
  const contacts = useMemo(() => {
    if (!user || user.role !== 'admin') return [];
    
    // Ambil semua ID unik yang pernah kirim pesan ke admin atau dikirimi pesan oleh admin
    const contactIds = new Set<string>();
    chatMessages.forEach(msg => {
      if (msg.senderId !== user.id) contactIds.add(msg.senderId);
      if (msg.receiverId !== user.id && msg.receiverId !== 'all') contactIds.add(msg.receiverId);
    });

    return Array.from(contactIds).map(id => {
      const contactUser = registeredUsers.find(u => u.id === id);
      if (!contactUser) return null;
      return {
        id,
        name: contactUser.name,
        role: contactUser.role,
        lastMessage: chatMessages.filter(m => m.senderId === id || m.receiverId === id).pop()?.text || ''
      };
    }).filter(c => c !== null) as any[];
  }, [chatMessages, user, registeredUsers]);

  // Set kontak pertama sebagai default jika admin baru buka chat
  useEffect(() => {
    if (user?.role === 'admin' && !selectedContactId && contacts.length > 0) {
      setSelectedContactId(contacts[0].id);
    }
  }, [contacts, user, selectedContactId]);

  const filteredMessages = useMemo(() => {
    if (!user || !selectedContactId) return [];
    return chatMessages.filter(msg => 
      (msg.senderId === user.id && msg.receiverId === selectedContactId) ||
      (msg.senderId === selectedContactId && (msg.receiverId === user.id || msg.receiverId === 'all'))
    );
  }, [chatMessages, user, selectedContactId]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !user || !selectedContactId) return;

    addChatMessage({
      senderId: user.id,
      receiverId: selectedContactId,
      text: input,
    });

    setInput('');
  };

  const selectedContact = registeredUsers.find(u => u.id === selectedContactId);
  const isAdmin = user?.role === 'admin';

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl h-[85vh] flex flex-col md:flex-row gap-6 animate-page-reveal">
      {/* Sidebar Kontak - Hanya Admin yang bisa melihat daftar semua user */}
      {isAdmin && (
        <div className="flex flex-col w-full md:w-80 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-xl overflow-hidden">
          <div className="p-6 border-b border-zinc-50 dark:border-zinc-800">
            <h2 className="text-2xl font-black tracking-tight mb-4">{t.chat.inbox}</h2>
            <div className="relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input 
                className="w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-950 rounded-xl text-xs border-none outline-none focus:ring-2 focus:ring-blue-600" 
                placeholder={t.chat.searchUser} 
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2 hide-scrollbar">
            {contacts.length === 0 ? (
              <div className="text-center py-10 opacity-30">
                <MessageSquare size={32} className="mx-auto mb-2" />
                <p className="text-[10px] font-bold uppercase tracking-widest">{t.chat.noChat}</p>
              </div>
            ) : (
              contacts.map(contact => (
                <div 
                  key={contact.id}
                  onClick={() => setSelectedContactId(contact.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all border ${
                    selectedContactId === contact.id 
                    ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/20' 
                    : 'bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 border-zinc-100 dark:border-zinc-700/50'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black shadow-md ${
                    selectedContactId === contact.id ? 'bg-white text-blue-600' : 'bg-zinc-900 text-white'
                  }`}>
                    {contact.role === 'seller' ? <Store size={20} /> : contact.name[0]}
                  </div>
                  <div className="flex-1 overflow-hidden">
                     <div className="flex justify-between items-center">
                        <p className="font-black text-sm truncate">{contact.name}</p>
                        <span className={`text-[7px] font-black uppercase px-2 py-0.5 rounded-full border ${
                          selectedContactId === contact.id ? 'bg-white/20 border-white/30 text-white' : 'bg-blue-500/10 border-blue-500/20 text-blue-500'
                        }`}>
                          {contact.role}
                        </span>
                     </div>
                     <p className={`text-[10px] truncate mt-1 ${selectedContactId === contact.id ? 'text-white/70' : 'text-zinc-500'}`}>
                       {contact.lastMessage}
                     </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Jika user adalah Customer/Seller, mereka hanya punya satu sidebar yaitu "Admin Support" */}
      {!isAdmin && (
        <div className="hidden md:flex flex-col w-80 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-xl overflow-hidden p-6 gap-6">
           <h2 className="text-2xl font-black tracking-tight">{t.chat.support}</h2>
           <div className="flex items-center gap-4 p-5 bg-blue-600 text-white rounded-3xl shadow-xl shadow-blue-500/20 border border-blue-500">
              <div className="w-12 h-12 bg-white text-blue-600 rounded-full flex items-center justify-center font-black text-xl">V</div>
              <div>
                 <p className="font-black text-sm">Vision Support</p>
                 <div className="flex items-center gap-2 mt-0.5">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/80">{t.chat.online}</p>
                 </div>
              </div>
           </div>
           <div className="p-5 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800">
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-2">{t.chat.aboutChat}</p>
              <p className="text-xs text-zinc-500 leading-relaxed font-medium">{t.chat.supportDesc}</p>
           </div>
        </div>
      )}

      {/* Area Chat Utama */}
      <div className="flex-1 flex flex-col bg-white dark:bg-zinc-900 rounded-[3rem] border border-zinc-100 dark:border-zinc-800 shadow-2xl overflow-hidden relative">
        <div className="px-6 md:px-10 py-6 border-b border-zinc-50 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-900/50 backdrop-blur-md">
           <div className="flex items-center gap-3 md:gap-5">
              <div className="relative">
                 <div className="w-10 h-10 md:w-14 md:h-14 bg-zinc-900 dark:bg-zinc-50 rounded-full flex items-center justify-center text-white dark:text-zinc-950 font-black text-xl shadow-lg">
                   {selectedContact?.role === 'admin' ? 'V' : selectedContact?.name ? selectedContact.name[0] : '?'}
                 </div>
                 <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-4 border-white dark:border-zinc-900 rounded-full"></div>
              </div>
              <div>
                 <h3 className="font-black text-lg md:text-2xl flex items-center gap-3">
                   {selectedContact?.role === 'admin' ? 'Vision Support' : selectedContact?.name || 'User'}
                   <ShieldCheck size={20} className="text-blue-500" />
                 </h3>
                 <div className="flex items-center gap-3">
                   <span className="text-[9px] md:text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">{t.chat.encrypted}</span>
                   {selectedContact?.role && (
                     <span className="text-[8px] font-black text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full uppercase border border-blue-500/20">{selectedContact.role}</span>
                   )}
                 </div>
              </div>
           </div>
           <div className="hidden sm:flex items-center gap-2">
              <button className="p-4 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-2xl text-zinc-400 transition-all hover:text-blue-600"><Phone size={20} /></button>
              <button className="p-4 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-2xl text-zinc-400 transition-all hover:text-blue-600"><Video size={20} /></button>
           </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 md:p-10 flex flex-col gap-10 scroll-smooth hide-scrollbar bg-zinc-50/30 dark:bg-zinc-950/20">
          {filteredMessages.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
               <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-6">
                  <MessageSquare size={36} className="text-zinc-400" />
               </div>
               <p className="text-xl font-black">{t.chat.startNew}</p>
               <p className="text-sm font-medium text-zinc-500 mt-2">{t.chat.sayHello}</p>
            </div>
          ) : (
            filteredMessages.map((msg, idx) => {
              const isMe = msg.senderId === user?.id;
              
              return (
                <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} max-w-[80%] ${isMe ? 'ml-auto' : 'mr-auto'} animate-fly-up`}>
                   <div className={`px-6 py-4 rounded-[2.5rem] text-sm md:text-base font-medium shadow-xl relative group ${
                     isMe 
                     ? 'bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-950 rounded-tr-none' 
                     : 'bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 rounded-tl-none border border-zinc-100 dark:border-zinc-700/50'
                   }`}>
                     {msg.text}
                     <div className={`absolute top-0 ${isMe ? 'right-[-12px] border-r-transparent border-t-zinc-900 dark:border-t-zinc-50' : 'left-[-12px] border-l-transparent border-t-white dark:border-t-zinc-800'} w-0 h-0 border-[8px] border-transparent`}></div>
                   </div>
                   <div className="flex items-center gap-3 mt-3 px-4">
                      <span className="text-[9px] font-black text-zinc-400 uppercase tracking-widest opacity-60">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {isMe && <CheckCheck size={14} className="text-blue-500" />}
                   </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-6 md:p-10 bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800 backdrop-blur-xl">
           <form onSubmit={handleSend} className="flex gap-4 relative">
             <input 
               type="text" 
               value={input} 
               onChange={e => setInput(e.target.value)}
               placeholder={isAdmin ? `${t.chat.reply} ${selectedContact?.name || 'User'}...` : t.chat.typeMessage} 
               className="flex-1 px-10 py-5 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold text-sm md:text-base shadow-inner dark:text-white"
             />
             <button 
               type="submit" 
               disabled={!input.trim()}
               className="w-16 h-16 md:w-20 md:h-20 bg-blue-600 text-white rounded-[2rem] flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-blue-500/40 disabled:opacity-40 disabled:scale-100"
             >
                <Send size={28} />
             </button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;
