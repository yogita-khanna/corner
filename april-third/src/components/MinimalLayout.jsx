import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  Heart, Camera, Music, BookOpen, Send, Gift, Home, 
  CheckCircle, X, Star, Sparkles, LayoutGrid, Search, 
  User, Settings, Bell, Globe, Command
} from 'lucide-react';

const SECTIONS = [
  { id: 'reasons', label: 'Essence', icon: Heart },
  { id: 'memories', label: 'Photos', icon: Camera },
  { id: 'music', label: 'Vibes', icon: Music },
  { id: 'future', label: 'Goals', icon: Send },
  { id: 'letter', label: 'Letter', icon: BookOpen },
  { id: 'blessings', label: 'Wishes', icon: Gift }
];

const AyushiLayout = () => {
  const [activeTab, setActiveTab] = useState('reasons');
  const [showGift, setShowGift] = useState(false);
  const [giftContent, setGiftContent] = useState('');
  
  const blessings = [
    "May your core logic always be as resilient as a sapphire. 💎",
    "Sending you a high-bandwidth blessing for every dream you build. 📶",
    "May your life's architecture be as elegant as your mind. 🏗️",
    "Wishing you zero-latency joy in every single moment. ⚡",
    "May your internal compiler always find the most beautiful solutions. 💻",
    "Wishing you the clarity of a crystal-clear blue interface. 🖥️",
    "May your path be optimized for the absolute maximum happiness. 📈",
    "Sending you the serenity of a perfectly synced cloud. ☁️",
    "May your heart's data always be backed up by love. 💾",
    "Wishing you a world filled with high-fidelity blue vibes. 🌌"
  ];

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  return (
    <div 
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
      className="h-screen w-screen bg-[#F0F8FF] text-slate-800 font-sans overflow-hidden relative flex selection:bg-blue-100 cursor-none"
    >
      
      {/* ARTISTIC DIGITAL MOUSE */}
      <motion.div 
        animate={{ x: mousePos.x - 10, y: mousePos.y - 10 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed w-6 h-6 border-2 border-blue-500 z-[999] pointer-events-none flex items-center justify-center opacity-40"
      >
         <div className="w-1 h-1 bg-cyan-400 rounded-full" />
      </motion.div>

      {/* BACKGROUND DATA FLOW (Artistic Lines) */}
      <div className="absolute inset-0 pointer-events-none opacity-10 z-0">
         {Array.from({ length: 15 }).map((_, i) => (
           <motion.div
             key={i}
             initial={{ x: -100, opacity: 0 }}
             animate={{ x: 2000, opacity: [0, 1, 0] }}
             transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.5 }}
             className="absolute h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent w-80"
             style={{ top: (i * 7) + '%' }}
           />
         ))}
      </div>

      {/* Background Mesh (Blue Only) */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <motion.div 
           animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
           transition={{ duration: 15, repeat: Infinity }}
           className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-200 blur-[120px] rounded-full" 
        />
        <motion.div 
           animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
           transition={{ duration: 20, repeat: Infinity }}
           className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-teal-100 blur-[150px] rounded-full" 
        />
        <motion.div 
           animate={{ opacity: [0.1, 0.3, 0.1] }}
           transition={{ duration: 10, repeat: Infinity }}
           className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-indigo-100 blur-[100px] rounded-full" 
        />
      </div>

      {/* SIDE DOCK (No Top Bars) */}
      <nav className="relative z-[100] h-full w-24 flex flex-col items-center py-12 gap-8 bg-white/40 backdrop-blur-3xl border-r border-indigo-50/50">
         <div className="w-12 h-12 bg-indigo-400 rounded-2xl flex items-center justify-center text-white shadow-lg mb-8"><Command size={24} /></div>
         
         {SECTIONS.map((s) => (
           <button
             key={s.id}
             onClick={() => setActiveTab(s.id)}
             className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 relative group ${
               activeTab === s.id ? 'bg-indigo-50 text-indigo-500 shadow-sm' : 'text-slate-300 hover:text-indigo-300'
             }`}
           >
              <s.icon size={22} className="group-hover:scale-110 transition-transform" />
              {activeTab === s.id && (
                <motion.div layoutId="dock-dot" className="absolute -right-2 w-1 h-3 bg-indigo-400 rounded-full" />
              )}
           </button>
         ))}

         <div className="mt-auto flex flex-col gap-8 pb-10">
            <motion.button 
              whileHover={{ scale: 1.2, rotate: 15 }}
              className="text-slate-200 hover:text-blue-500 transition-colors"
            >
               <Bell size={24} />
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.2, boxShadow: '0 0 30px rgba(59,130,246,0.3)' }}
              onClick={() => {setGiftContent("🎁 SURPRISE: You are the CEO of this digital universe."); setShowGift(true);}}
              className="w-14 h-14 rounded-2xl border-2 border-blue-100 flex items-center justify-center text-blue-500 hover:bg-blue-600 hover:text-white transition-all shadow-xl"
            >
              <Star size={24} fill="currentColor" />
            </motion.button>
         </div>
      </nav>

      {/* MAIN VIEWPORT */}
      <main className="flex-grow relative z-10 p-10 md:p-20 overflow-hidden">
         <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full flex flex-col"
            >
               {/* Artistic Dashboard Heading */}
               <div className="mb-20">
                  <motion.span 
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-[10px] font-bold tracking-[2em] text-blue-300 uppercase mb-4 block pl-[1em]"
                  >
                    Ayushi.Digital.Entity / B.2026
                  </motion.span>
                  <h1 className="font-vibes text-[10rem] text-blue-900 lowercase tracking-tighter drop-shadow-[0_20px_50px_rgba(30,58,138,0.2)] leading-none">
                    ayushi.
                  </h1>
               </div>

               {/* Content Area */}
               <div className="flex-grow overflow-y-auto custom-scrollbar pr-6">
                  {activeTab === 'reasons' && (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                          { t: "The Group Architect", d: "You're the one who builds the plans and makes sure we all stick together. Your vision is the blueprint of our best memories." },
                          { t: "Hyper-Efficient Logic", d: "The way you solve complex emotional or logistical puzzles. You have a brain that's sharper than any compiler." },
                          { t: "Deep System Trust", d: "Knowing you is having a safety net. We always know that if Ayushi is there, everything is under control." },
                          { t: "Visionary Empathy", d: "You don't just see the 'now'; you see the 'what could be'. Your foresight and kindness are unmatched." }
                        ].map((item, i) => (
                           <div key={i} className="p-12 bg-white/40 backdrop-blur-xl border border-blue-100 rounded-[4rem] shadow-sm hover:shadow-xl transition-all group lg:odd:translate-y-6">
                              <div className="w-12 h-12 rounded-3xl bg-blue-50 text-blue-300 flex items-center justify-center mb-10 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner"><Star size={24} fill="currentColor" /></div>
                              <h3 className="text-4xl font-playfair italic mb-6 tracking-tight text-slate-700">"{item.t}"</h3>
                              <p className="text-slate-400 font-light leading-relaxed">{item.d}</p>
                           </div>
                        ))}
                     </div>
                  )}

                  {activeTab === 'memories' && (
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-20">
                        {Array.from({ length: 12 }).map((_, i) => (
                           <div key={i} className="aspect-[3/4] bg-white border border-blue-50 rounded-[2.5rem] p-4 group hover:shadow-2xl transition-all cursor-pointer overflow-hidden">
                              <div className="w-full h-full bg-blue-50/40 rounded-[2rem] flex items-center justify-center overflow-hidden relative">
                                 <Camera size={32} className="text-blue-100 group-hover:scale-150 transition-all duration-1000" />
                                 <div className="absolute inset-0 bg-gradient-to-t from-cyan-50/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                           </div>
                        ))}
                     </div>
                  )}

                  {activeTab === 'music' && (
                     <div className="h-full flex flex-col items-center justify-center text-center">
                        <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} className="w-80 h-80 rounded-full border-2 border-dashed border-indigo-100 flex items-center justify-center mb-16 p-6">
                           <div className="w-full h-full bg-indigo-400 rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden group">
                              <Music size={80} className="text-white" />
                              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                           </div>
                        </motion.div>
                        <h3 className="text-5xl font-playfair italic text-slate-700 mb-12">Lofi Ayushi.fm</h3>
                        <div className="flex items-center gap-24">
                           <motion.button whileTap={{ scale: 0.8 }} className="text-blue-200 hover:text-blue-600 cursor-pointer transition-colors"><ChevronLeft size={64} /></motion.button>
                           <motion.div 
                             animate={{ 
                               rotate: [0, 5, -5, 0],
                               scale: [1, 1.1, 1]
                             }}
                             transition={{ duration: 5, repeat: Infinity }}
                             className="w-32 h-32 rounded-3xl bg-white shadow-[0_30px_100px_rgba(30,58,138,0.2)] flex items-center justify-center text-blue-600 border border-blue-50"
                           >
                              <Star size={48} fill="currentColor" />
                           </motion.div>
                           <motion.button whileTap={{ scale: 0.8 }} className="text-blue-200 hover:text-blue-600 cursor-pointer transition-colors"><ChevronRight size={64} /></motion.button>
                        </div>
                     </div>
                  )}

                  {activeTab === 'blessings' && (
                     <div className="grid grid-cols-4 md:grid-cols-5 gap-10">
                        {blessings.map((b, i) => (
                           <motion.button
                              whileHover={{ scale: 1.1, y: -10, boxShadow: '0 20px 50px rgba(30,58,138,0.1)' }}
                              onClick={() => { setGiftContent(b); setShowGift(true); }}
                              className="aspect-square bg-white border-2 border-blue-50 rounded-[3rem] flex items-center justify-center text-blue-300 hover:text-blue-600 transition-all relative group"
                           >
                              <Gift size={32} />
                              <span className="absolute top-2 right-4 text-[10px] font-bold text-slate-200 group-hover:text-blue-400 transition-colors uppercase pl-[1em]">{i + 1}</span>
                           </motion.button>
                        ))}
                     </div>
                  )}
               </div>
            </motion.div>
         </AnimatePresence>
      </main>

      {/* Gift Modal */}
      <AnimatePresence>
        {showGift && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-indigo-900/10 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setShowGift(false)}
          >
             <motion.div 
               initial={{ scale: 0.8 }} animate={{ scale: 1 }}
               className="bg-white p-12 max-w-sm w-full text-center relative border border-slate-50 shadow-2xl rounded-[4rem]"
               onClick={e => e.stopPropagation()}
             >
                <div className="w-16 h-px bg-pink-100 mx-auto mb-10" />
                <h3 className="font-playfair text-4xl text-slate-800 leading-snug italic lowercase">"{giftContent}"</h3>
                <div className="w-16 h-px bg-indigo-100 mx-auto mt-10" />
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .font-playfair { font-family: 'Playfair Display', serif; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default AyushiLayout;
