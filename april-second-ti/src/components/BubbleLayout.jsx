import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import { 
  Heart, Camera, Music, BookOpen, Send, Gift, Home, 
  CheckCircle, X, ChevronRight, ChevronLeft, Sparkles, 
  Star, Mail, MousePointer2
} from 'lucide-react';

const ORBS = [
  { id: 'reasons', label: 'Soul', icon: Heart, x: '20%', y: '30%', size: 160, gradient: 'from-blue-200 to-indigo-200' },
  { id: 'memories', label: 'Snaps', icon: Camera, x: '70%', y: '25%', size: 140, gradient: 'from-cyan-100 to-blue-200' },
  { id: 'music', label: 'Vibes', icon: Music, x: '45%', y: '50%', size: 180, gradient: 'from-sky-200 to-blue-300' },
  { id: 'future', label: 'Dream', icon: Send, x: '15%', y: '65%', size: 130, gradient: 'from-teal-100 to-cyan-200' },
  { id: 'letter', label: 'Note', icon: BookOpen, x: '75%', y: '70%', size: 150, gradient: 'from-indigo-100 to-purple-200' },
  { id: 'blessings', label: 'Magic', icon: Gift, x: '40%', y: '15%', size: 120, gradient: 'from-blue-100 to-sky-200' }
];

const GravityOrb = ({ id, label, icon: Icon, x, y, size, onClick }) => (
  <motion.div
    drag
    dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
    dragElastic={0.8}
    whileHover={{ scale: 1.1, cursor: 'grab' }}
    whileTap={{ scale: 0.95, cursor: 'grabbing' }}
    initial={{ x, y, opacity: 0 }}
    animate={{ x, y, opacity: 1 }}
    className="absolute z-10"
    style={{ left: x, top: y }}
  >
     <button
       onClick={() => onClick(id)}
       className="relative group flex items-center justify-center p-0"
       style={{ width: size, height: size }}
     >
        {/* Glass Sphere */}
        <div className="absolute inset-0 bg-white shadow-xl rounded-full border border-blue-50 group-hover:shadow-[0_40px_100px_rgba(30,58,138,0.2)] transition-all duration-700" />
        <div className={`absolute inset-[10%] bg-gradient-to-br ${ORBS.find(o => o.id === id).gradient} rounded-full opacity-40 group-hover:opacity-80 transition-opacity`} />
        <div className="absolute top-4 left-6 w-8 h-4 bg-white/60 blur-sm rounded-full rotate-[-45deg]" />
        
        {/* Content */}
        <div className="relative z-20 flex flex-col items-center gap-2">
           <Icon size={size * 0.25} className="text-blue-500 group-hover:scale-110 group-hover:text-blue-900 transition-all duration-700" />
           <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-blue-900/40 opacity-60 group-hover:opacity-100 group-hover:text-blue-900">{label}</span>
        </div>
     </button>
  </motion.div>
);

const BubbleLayout = () => {
  const [activeOrb, setActiveOrb] = useState(null);
  const [showGift, setShowGift] = useState(false);
  const [giftContent, setGiftContent] = useState('');
  const constraintsRef = useRef(null);

  const blessings = [
    "May your heart always be as buoyant as these bubbles. 🫧",
    "Sending you a blue-sky blessing for every day of the year. ☀️",
    "May your energy remains as infinite as the blue ocean. 🌊",
    "Wishing you the sparkle of a sapphire soul. 💎",
    "May your loyalties be as deep as the cobalt sea. 🦁",
    "Wishing you a thousand laughs in every shade of teal. 😂",
    "May your dreams fly as high as a blue jay. 🐦",
    "Sending you the serenity of a moonlit lake. 🌙",
    "May your path be lined with periwinkle petals. 🌸",
    "Wishing you the constant glow of a neon-blue night. 🌃"
  ];

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  return (
    <div 
      ref={constraintsRef} 
      onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
      className="h-screen w-screen bg-[#F0F8FF] text-slate-800 font-sans overflow-hidden relative gravity-space selection:bg-blue-100 cursor-none"
    >
      
      {/* ARTISTIC MOUSE TRAIL */}
      <motion.div 
        animate={{ x: mousePos.x - 20, y: mousePos.y - 20 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
        className="fixed w-10 h-10 border-2 border-blue-400 rounded-full pointer-events-none z-[999] opacity-50 flex items-center justify-center"
      >
         <div className="w-1 h-1 bg-blue-500 rounded-full animate-ping" />
      </motion.div>

      {/* FLOATERS (Artistic Crystals & Flowers) */}
      <div className="absolute inset-0 pointer-events-none z-10">
         {Array.from({ length: 8 }).map((_, i) => (
           <motion.div
             key={i}
             animate={{ 
               y: [0, -100, 0],
               rotate: [0, 360],
               opacity: [0.1, 0.3, 0.1]
             }}
             transition={{ duration: 15 + i, repeat: Infinity }}
             className="absolute"
             style={{ 
               left: (i * 15) + '%', 
               top: (i * 10) + 20 + '%',
             }}
           >
              {['❄️', '🧊', '🧴', '💎'][i % 4]}
           </motion.div>
         ))}
      </div>

      {/* Floating Sparkles/Dots (Blue) */}
      <div className="absolute inset-0 pointer-events-none">
         <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity }} className="absolute -top-20 -left-20 opacity-5 text-blue-400 font-bold text-9xl">★</motion.div>
         <motion.div animate={{ rotate: -360 }} transition={{ duration: 50, repeat: Infinity }} className="absolute -bottom-20 -right-20 opacity-5 text-cyan-400 font-bold text-9xl">✧</motion.div>
      </div>

      {/* Artistic Space Header */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center z-[100] pointer-events-none">
         <motion.h2 
           animate={{ letterSpacing: ['0.5em', '1.5em', '0.5em'] }}
           transition={{ duration: 5, repeat: Infinity }}
           className="text-[10px] font-bold uppercase text-blue-400 mb-2"
         >
           The Blue Odyssey of TI
         </motion.h2>
         <h1 className="font-vibes text-[10rem] text-blue-900 drop-shadow-[0_20px_50px_rgba(30,58,138,0.2)] lowercase tracking-tighter">yukti.</h1>
      </div>

      {/* THE ORBS GRID (Free Floating) */}
      <div className="absolute inset-0">
         {ORBS.map((orb) => (
            <GravityOrb key={orb.id} {...orb} onClick={setActiveOrb} />
         ))}
      </div>

      {/* MOUSE GUIDE */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center opacity-30 flex items-center gap-3">
         <MousePointer2 size={16} />
         <span className="text-[10px] uppercase font-bold tracking-widest">Drag to drift • Click to dive deeper</span>
      </div>

      {/* APP OVERLAY / FULLSCREEN SECTIONS */}
      <AnimatePresence>
        {activeOrb && (
          <motion.div
            initial={{ opacity: 0, scale: 1.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[200] bg-[#FDF9FF]/95 backdrop-blur-3xl flex flex-col"
          >
             {/* Artistic Header */}
             <div className="p-16 flex justify-between items-center bg-blue-50/30 backdrop-blur-md">
                <motion.button 
                  whileHover={{ x: -10 }}
                  onClick={() => setActiveOrb(null)} 
                  className="text-blue-900 group flex items-center gap-6"
                >
                   <div className="w-14 h-14 rounded-full border-2 border-blue-900 flex items-center justify-center group-hover:bg-blue-900 group-hover:text-white transition-all">
                      <ChevronLeft size={24} />
                   </div>
                   <span className="text-[10px] font-bold tracking-[0.5em] uppercase">Close Portal</span>
                </motion.button>
                <div className="text-center">
                   <h3 className="text-7xl font-vibes text-blue-900 lowercase">{ORBS.find(o => o.id === activeOrb).label}.</h3>
                </div>
                <div className="w-14 h-14" />
             </div>

             {/* Content */}
             <div className="flex-grow overflow-y-auto p-12 md:p-24 custom-scrollbar">
                 {activeOrb === 'reasons' && (
                    <div className="max-w-4xl mx-auto space-y-8">
                       {[
                         { t: "The Magnetic Spark", d: "You have a natural energy that doesn't just draw people in—it lights them up. Your presence is pure magic." },
                         { t: "Unfailing Loyalty", d: "In a world of temporary people, you're the permanent one. Your loyalty is the rarest blue diamond." },
                         { t: "Boundless Laughter", d: "How you find the humor in the smallest things. Your laugh is the soundtrack of our best days." },
                         { t: "Infinite Curiosity", d: "A soul that never stops asking 'what if?' and 'why not?'. You make life an adventure." }
                       ].map((item, i) => (
                         <div key={i} className="p-12 bg-white/40 backdrop-blur-xl border border-blue-100 rounded-[4rem] flex gap-10 items-center group hover:bg-white transition-all shadow-sm">
                            <div className="w-24 h-24 rounded-full bg-blue-50 text-blue-400 border border-blue-100 flex items-center justify-center shrink-0 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all"><Star size={32} fill="currentColor" /></div>
                            <div>
                               <h4 className="text-4xl font-playfair italic mb-3 tracking-tight text-slate-700">"{item.t}"</h4>
                               <p className="text-slate-400 leading-relaxed font-light">{item.d}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                 )}

                {activeOrb === 'memories' && (
                   <div className="max-w-6xl mx-auto columns-2 md:columns-4 gap-6 space-y-6">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div key={i} className="bg-white shadow-sm border border-indigo-50 p-6 rounded-[2.5rem] break-inside-avoid hover:shadow-xl transition-all cursor-pointer group">
                           <div className="aspect-[3/4] rounded-[1.5rem] bg-indigo-50/50 overflow-hidden relative mb-4">
                              <Camera size={24} className="text-indigo-200 group-hover:scale-150 transition-all duration-1000" />
                           </div>
                           <p className="text-[10px] font-bold tracking-widest text-indigo-300 uppercase">Fractal_{2024 - i}</p>
                        </div>
                      ))}
                   </div>
                )}

                 {activeOrb === 'music' && (
                   <div className="flex flex-col items-center py-20">
                      <motion.div 
                        animate={{ 
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0]
                        }} 
                        transition={{ duration: 6, repeat: Infinity }} 
                        className="w-80 h-80 rounded-full border-8 border-blue-100 shadow-[0_0_100px_rgba(30,58,138,0.2)] flex items-center justify-center mb-16 relative bg-white"
                      >
                         <Music size={100} className="text-blue-600 drop-shadow-[0_0_30px_rgba(30,58,138,0.3)]" />
                         <motion.div className="absolute inset-0 border border-blue-200 rounded-full animate-ping" />
                      </motion.div>
                      <h4 className="text-7xl font-vibes mb-12 text-blue-900">yukti logic radio.</h4>
                      <div className="flex gap-20 items-center">
                         <ChevronLeft size={48} className="text-blue-200 hover:text-blue-600 cursor-pointer" />
                         <motion.div 
                           whileTap={{ scale: 0.8 }}
                           className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl text-white hover:scale-110 transition-transform"
                         >
                            <Star fill="currentColor" size={40} />
                         </motion.div>
                         <ChevronRight size={48} className="text-blue-200 hover:text-blue-600 cursor-pointer" />
                      </div>
                   </div>
                )}

                {activeOrb === 'future' && (
                   <div className="max-w-3xl mx-auto py-10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {["Ride a solar wind", "Map the multiverse", "Capture the first light", "Dance in zero gravity"].map((text, i) => (
                           <div key={i} className="p-10 bg-white/5 border border-white/5 rounded-[3rem] hover:bg-white/10 transition-all flex flex-col gap-6">
                              <div className="w-8 h-8 rounded-full border border-blue-500/40 flex items-center justify-center"><CheckCircle size={16} className="text-blue-500/20" /></div>
                              <p className="text-3xl font-playfair italic leading-tight">"{text}"</p>
                           </div>
                        ))}
                      </div>
                   </div>
                )}

                {activeOrb === 'letter' && (
                   <div className="max-w-3xl mx-auto py-20 text-center space-y-16">
                      <p className="text-[10px] tracking-[1.5em] text-blue-500/40 uppercase">Ethereal Transmission</p>
                      <div className="font-playfair text-4xl md:text-5xl italic leading-relaxed text-slate-300 space-y-12">
                         <p>“They say energy can't be created or destroyed, only transformed. Knowing you has transformed my entire universe.”</p>
                         <p>“You are the light years that separate the mundane from the extraordinary.”</p>
                      </div>
                      <div className="pt-20 text-[10px] font-bold tracking-[0.5em] uppercase text-blue-400">— End of Signal —</div>
                   </div>
                )}

                {activeOrb === 'blessings' && (
                   <div className="grid grid-cols-4 md:grid-cols-7 gap-4 max-w-4xl mx-auto">
                      {blessings.map(b => (
                        <motion.button
                          key={b.id}
                          whileHover={{ scale: 1.1, y: -5, background: 'rgba(59,130,246,0.2)' }}
                          onClick={() => { setGiftContent(b.content); setShowGift(true); }}
                          className="aspect-square bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-blue-400/20 hover:text-blue-400 transition-all relative overflow-hidden group"
                        >
                           <Sparkles size={24} />
                           <span className="absolute top-1 right-2 text-[8px] font-bold text-white/20 group-hover:text-white/60 transition-colors uppercase">{b.id}</span>
                        </motion.button>
                      ))}
                   </div>
                )}
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gift Modal */}
      <AnimatePresence>
        {showGift && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[300] bg-blue-900/10 backdrop-blur-2xl flex items-center justify-center p-4" 
            onClick={() => setShowGift(false)}
          >
             <motion.div 
               initial={{ scale: 0.8, rotate: 10 }} animate={{ scale: 1, rotate: 0 }} 
               className="bg-white/10 backdrop-blur-3xl p-16 max-w-sm w-full text-center rounded-[4rem] border border-white/20 shadow-2xl relative" 
               onClick={e => e.stopPropagation()}
             >
                <X size={24} className="absolute top-10 right-10 text-white/20 cursor-pointer hover:text-white" onClick={() => setShowGift(false)} />
                <div className="py-10">
                   <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-10 text-blue-400 shadow-[0_0_50px_rgba(59,130,246,0.2)]">
                      <Gift size={40} />
                   </div>
                   <h3 className="text-3xl font-playfair italic leading-snug">"{giftContent}"</h3>
                </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .gravity-space { background: radial-gradient(circle at 50% 50%, #FDF9FF 0%, #F0F7FF 100%); }
        .font-playfair { font-family: 'Playfair Display', serif; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default BubbleLayout;
