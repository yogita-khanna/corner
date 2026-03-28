import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  Heart, Camera, Music, BookOpen, Send, Gift, Home, 
  CheckCircle, X, ChevronRight, ChevronLeft, Sparkles, 
  Quote, Star, Mail
} from 'lucide-react';

const ScrapbookLayout = () => {
  const [showGift, setShowGift] = useState(false);
  const [giftContent, setGiftContent] = useState('');

  const blessings = [
    "May your sky always be a shade of perfect periwinkle. 🌌",
    "May every calm tide bring you deeper wisdom. 🌊",
    "Wishing you the clarity of a crystal morning. 💎",
    "May your visions always reach the furthest horizon. 🔭",
    "Wishing you the steadfast strength of the deep cobalt ocean. 🛳️",
    "May your laughter be as light as a summer breeze. 🌬️",
    "Sending you the glow of a thousand blue stars. ✨",
    "May your logic always remain as sharp as a sapphire. 🗡️",
    "Wishing you a world filled with soft-blue serendipity. 🧚‍♂️",
    "May your path be paved with teal-colored joy. 🛤️"
  ];

  const memories = Array.from({ length: 15 }).map((_, i) => ({
    id: i + 1,
    title: `Blue_Moment_${1024 + i}`,
    desc: "A fragment of time we'll keep forever."
  }));

  return (
    <div className="min-h-screen bg-[#F0F8FF] text-slate-800 font-serif selection:bg-blue-100 overflow-x-hidden relative cursor-crosshair">
      
      {/* 3D Texture & Noise */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
      
      {/* FLOATING ARTISTIC ASSETS (Mouse Responsive) */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
         {Array.from({ length: 12 }).map((_, i) => (
           <motion.div
             key={i}
             animate={{ 
               y: [0, Math.random() * 40 - 20, 0],
               rotate: [0, 360],
               scale: [1, 1.2, 1]
             }}
             transition={{ duration: 10 + i, repeat: Infinity, ease: 'linear' }}
             className="absolute opacity-5 text-blue-900 font-bold"
             style={{ 
               left: Math.random() * 100 + '%', 
               top: Math.random() * 100 + '%',
               fontSize: Math.random() * 100 + 40 + 'px'
             }}
           >
              {['✧', '★', '✻', '❂', '✦'][i % 5]}
           </motion.div>
         ))}
      </div>

      {/* Floating Status Bar */}
      <nav className="fixed top-8 left-10 z-[100] flex items-center gap-6 opacity-30 pointer-events-none">
         <div className="text-[10px] font-bold tracking-[0.5em] uppercase text-slate-500">Volume_Yukta.4.0</div>
         <div className="w-12 h-px bg-slate-300" />
         <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 italic">"The Muse"</div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center text-center relative px-6">
         <motion.div 
           initial={{ opacity: 0, scale: 0.9, y: 50 }} 
           whileInView={{ opacity: 1, scale: 1, y: 0 }}
           transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
           className="relative"
         >
            <div className="absolute -inset-20 bg-blue-100/20 blur-[100px] rounded-full -z-10" />
            <p className="text-[11px] font-bold tracking-[2em] uppercase text-blue-300 mb-10 pl-[2em]">— The Blue Symphony —</p>
            <h1 className="font-vibes text-[10rem] md:text-[16rem] leading-none mb-4 text-blue-900 drop-shadow-[0_20px_50px_rgba(30,58,138,0.2)] lowercase tracking-tighter">yukta.</h1>
            <motion.p 
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="font-playfair italic text-3xl text-blue-400 font-light"
            >
              Masterpiece in Motion.
            </motion.p>
         </motion.div>
         <div className="absolute bottom-16 flex flex-col items-center gap-4 opacity-20">
            <div className="w-px h-24 bg-gradient-to-b from-slate-900 to-transparent" />
         </div>
      </section>

      {/* Reasons Section */}
      <section className="min-h-screen py-32 px-6 md:px-20 relative bg-white/30 backdrop-blur-sm">
         <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="flex flex-col justify-center">
               <h2 className="font-vibes text-8xl mb-8 text-indigo-400">Her Essence.</h2>
               <p className="font-playfair text-xl text-slate-400 italic leading-relaxed max-w-sm mb-12">
                  "In a world of noise, you are the most beautiful quiet. A few reasons why you guide my orbit."
               </p>
               <div className="w-20 h-px bg-indigo-100" />
            </div>
            <div className="space-y-8">
               {[
                 { t: "The Cobalt Calm", d: "In this loud world, you are our cobalt sanctuary. Your ability to bring stillness to chaos is a superpower we all lean on." },
                 { t: "Visionary Blue", d: "You see the ocean where we only see drops. Your perspective is the blueprint for our collective growth and success." },
                 { t: "Azure Authenticity", d: "You are the most genuine shade of yourself. No filters, just pure, brilliant Azure sincerity in everything you do." },
                 { t: "Teal Twilight", d: "That magical hour between day and night? That's your energy. Mysterious, comforting, and absolutely stunning." },
                 { t: "Sapphire Sharpness", d: "Your wit is as sharp as a gemstone. You cut through the nonsense with such elegant precision that it's artistic." },
                 { t: "Lapis Loyalty", d: "A bond with you is older and deeper than any ocean. Your loyalty is the foundation we all build our lives upon." }
               ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 100, rotate: i % 2 === 0 ? 5 : -5 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="p-16 bg-white border-2 border-blue-50/50 rounded-[4rem] shadow-[0_30px_60px_rgba(30,58,138,0.05)] hover:shadow-[0_50px_100px_rgba(30,58,138,0.1)] transition-all group relative overflow-hidden"
                  >
                     <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/20 rounded-full -mr-16 -mt-16 blur-xl group-hover:bg-blue-200/30 transition-all" />
                     <div className="w-16 h-16 rounded-3xl bg-blue-50 text-blue-500 flex items-center justify-center mb-10 group-hover:scale-110 shadow-inner transition-transform"><Sparkles size={28} /></div>
                     <h3 className="text-5xl font-vibes mb-6 text-blue-900 underline decoration-blue-100 underline-offset-8">"{item.t}"</h3>
                     <p className="text-slate-400 font-playfair italic text-xl leading-relaxed">{item.d}</p>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Memories Gallery */}
      <section className="py-32 px-6 bg-slate-50/50">
         <div className="max-w-6xl mx-auto">
            <h2 className="font-vibes text-center text-7xl text-slate-400 mb-20 italic underline decoration-indigo-100 underline-offset-8">The Archive.</h2>
            <div className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
               {[1,2,3,4,5,6,7,8].map(i => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.02 }}
                    className="bg-white p-4 rounded-[2.5rem] shadow-sm border border-slate-50 inline-block w-full"
                  >
                     <div className="aspect-[3/4] rounded-[2rem] bg-indigo-50/30 flex items-center justify-center relative overflow-hidden group">
                        <Camera size={24} className="text-slate-200 group-hover:scale-150 transition-all duration-1000" />
                        <div className="absolute inset-0 bg-gradient-to-t from-pink-50/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                     </div>
                     <p className="mt-6 text-[9px] font-bold tracking-[0.4em] uppercase text-slate-300 ml-4">Moment_{2024 - i}</p>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Music Section */}
      <section className="py-40 text-center bg-white relative">
         <div className="max-w-2xl mx-auto">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              animate={{ 
                boxShadow: ["0 0 20px rgba(59,130,246,0.1)", "0 0 60px rgba(59,130,246,0.3)", "0 0 20px rgba(59,130,246,0.1)"]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-80 h-80 rounded-full border-4 border-blue-100 mx-auto mb-16 relative flex items-center justify-center bg-white shadow-2xl"
            >
               <Music size={64} className="text-blue-500" />
               <motion.div 
                 animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                 className="absolute inset-[5%] border-t-2 border-blue-400 rounded-full" 
               />
            </motion.div>
            <h3 className="font-vibes text-8xl text-blue-900 mb-6 lowercase">the yukta radio.</h3>
            <p className="text-[12px] uppercase font-bold tracking-[1.5em] text-blue-300 mb-16 italic underline decoration-blue-200 underline-offset-8">Curated_Deep_Blues_Active</p>
            <div className="flex items-center justify-center gap-20">
               <motion.button whileTap={{ scale: 1.2 }} className="text-blue-200 hover:text-blue-500 transition-colors"><ChevronLeft size={48} /></motion.button>
               <motion.div 
                 animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}
                 className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-[0_0_30px_rgba(37,99,235,0.4)]"
               >
                  <Star size={40} fill="currentColor" />
               </motion.div>
               <motion.button whileTap={{ scale: 1.2 }} className="text-blue-200 hover:text-blue-500 transition-colors"><ChevronRight size={48} /></motion.button>
            </div>
         </div>
      </section>

      {/* Blessings Grid */}
      <section className="py-32 px-6 md:px-20 bg-indigo-50/10">
         <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-vibes text-8xl text-indigo-400 mb-20 italic lowercase tracking-tight">Rain of Luck.</h2>
            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
               {blessings.map(b => (
                  <motion.button
                    key={b.id}
                    whileHover={{ scale: 1.1, y: -5, background: 'rgba(255,255,255,1)' }}
                    onClick={() => { setGiftContent(b.content); setShowGift(true); }}
                    className="aspect-square bg-white border border-blue-50 rounded-2xl flex items-center justify-center text-blue-200 hover:text-blue-500 transition-all relative overflow-hidden group shadow-sm"
                  >
                     <Sparkles size={20} />
                     <span className="absolute top-1 right-2 text-[8px] font-bold text-slate-100 group-hover:text-blue-300 transition-colors uppercaseTracking-[0.2em]">{b.id}</span>
                  </motion.button>
               ))}
            </div>
         </div>
      </section>

      {/* Floating Letter Trigger */}
      <motion.button
        animate={{ scale: [1, 1.1, 1] }} 
        transition={{ duration: 4, repeat: Infinity }}
        onClick={() => { setGiftContent("🎁 SURPRISE: You are the masterpiece in this story's gallery."); setShowGift(true); }}
        className="fixed bottom-12 right-12 z-[100] w-20 h-20 bg-white rounded-full shadow-2xl border border-indigo-50 flex items-center justify-center text-pink-400 hover:bg-indigo-400 hover:text-white transition-all group"
      >
         <Mail size={28} />
      </motion.button>

      {/* Gift Modal */}
      <AnimatePresence>
        {showGift && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-indigo-900/10 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setShowGift(false)}
          >
             <motion.div 
               initial={{ y: 50, scale: 0.8 }} animate={{ y: 0, scale: 1 }}
               className="bg-white p-16 max-w-sm w-full text-center relative border border-slate-50 shadow-2xl rounded-[4rem]"
               onClick={e => e.stopPropagation()}
             >
                <div className="w-16 h-px bg-pink-100 mx-auto mb-10" />
                <h3 className="font-vibes text-4xl text-slate-800 leading-snug italic lowercase">"{giftContent}"</h3>
                <div className="w-16 h-px bg-indigo-100 mx-auto mt-10" />
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final Chapter */}
      <section className="py-60 text-center bg-[#F0F7FF] relative overflow-hidden">
         <motion.div 
           initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
           className="absolute inset-0 z-0 flex items-center justify-center opacity-5"
         >
            <h2 className="text-[30rem] font-vibes text-blue-900 select-none">Y</h2>
         </motion.div>
         <div className="relative z-10 max-w-2xl mx-auto px-6">
            <h2 className="font-vibes text-9xl text-slate-800 mb-8">Farewell, for now.</h2>
            <p className="font-playfair italic text-3xl text-blue-400/60 leading-relaxed mb-16">
               "May your blue-toned journey be filled with endless horizons and absolute brilliance."
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-16 py-6 bg-white border border-blue-100 rounded-full text-[10px] font-bold tracking-[0.5em] text-blue-400 uppercase shadow-2xl hover:bg-blue-600 hover:text-white transition-all"
            >
               Back to Chapter One
            </motion.button>
         </div>
      </section>

      <style jsx>{`
        .font-vibes { font-family: 'Great Vibes', cursive; }
        .font-playfair { font-family: 'Playfair Display', serif; }
        .paper-texture { background-image: url('https://www.transparenttextures.com/patterns/natural-paper.png'); }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default ScrapbookLayout;
