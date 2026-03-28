import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Heart, Star, Cloud, Camera, Send, Sparkles, Smile } from 'lucide-react';

const BubbleCard = ({ children, title, icon: Icon, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    whileHover={{ y: -10, scale: 1.02 }}
    viewport={{ once: true }}
    transition={{ type: "spring", stiffness: 100, delay }}
    className="glass-bubble p-8 shadow-bubble border-white/20 group"
  >
    <div className="flex items-center gap-4 mb-6">
       <div className="p-3 bg-bubble-blue rounded-2xl text-bubble-text group-hover:bg-bubble-pink transition-colors">
          <Icon size={24} />
       </div>
       <h3 className="font-bubble text-xl text-bubble-text">{title}</h3>
    </div>
    <div className="text-bubble-text/70 font-sans">{children}</div>
  </motion.div>
);

const SkyLayout = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <div className="bubble-bg min-h-screen py-20 px-4">
      {/* Background Bubbles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -40, 0],
              x: [0, 15, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 6 + i, 
              repeat: Infinity, 
              delay: i * 0.7 
            }}
            style={{ 
              left: `${(i * 30) % 100}%`, 
              top: `${(i * 20) % 100}%`,
              width: `${100 + i * 50}px`,
              height: `${100 + i * 50}px`
            }}
            className="absolute rounded-full bg-white/20 blur-3xl opacity-30"
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-32"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="inline-block mb-8"
          >
            <div className="w-24 h-24 bg-gradient-to-tr from-bubble-main to-bubble-rose rounded-[2.5rem] flex items-center justify-center shadow-lg">
               <Heart size={40} className="text-white fill-white/20" />
            </div>
          </motion.div>
          <h1 className="text-5xl md:text-8xl font-bubble text-bubble-text mb-6 tracking-tight">
            Sweetest <span className="text-bubble-gradient">Moments</span>
          </h1>
          <p className="font-sans text-xl text-bubble-text/40 tracking-widest uppercase italic">For A One In A Million Friend</p>
        </motion.section>

        {/* Content Bubbles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
           <BubbleCard title="The Vibe" icon={Smile} delay={0.1}>
              <p className="text-lg italic leading-relaxed">"You are the literal human version of a warm sunny day. Everything just feels better when you're around."</p>
           </BubbleCard>
           
           <BubbleCard title="Archive" icon={Camera} delay={0.2}>
              <div className="grid grid-cols-2 gap-3">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="aspect-square bg-white/50 rounded-2xl flex items-center justify-center border border-white/40 group-hover:scale-105 transition-transform">
                      <Star size={16} className="text-bubble-main opacity-30" />
                   </div>
                 ))}
              </div>
              <p className="mt-4 text-[10px] font-bubble uppercase tracking-widest opacity-40">Tap to browse</p>
           </BubbleCard>

           <BubbleCard title="Reasons" icon={Heart} delay={0.3}>
              <ul className="space-y-3 text-sm font-sans font-medium">
                 <li className="flex items-center gap-2"><span className="text-bubble-main">✦</span> You listen to my non-stop rants.</li>
                 <li className="flex items-center gap-2"><span className="text-bubble-main">✦</span> You're always down for dessert.</li>
                 <li className="flex items-center gap-2"><span className="text-bubble-main">✦</span> Your music taste is top-tier.</li>
                 <li className="flex items-center gap-2"><span className="text-bubble-main">✦</span> You make me a better person.</li>
              </ul>
           </BubbleCard>
        </div>

        {/* The Letter Bubble */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-bubble p-10 md:p-20 shadow-bubble border-white/60 mb-32 bg-white/30 relative overflow-hidden"
        >
           <div className="absolute top-0 right-0 p-10 opacity-5">
              <Cloud size={120} />
           </div>
           <div className="flex justify-center mb-10">
              <div className="p-5 bg-white rounded-full shadow-md">
                 <Send size={40} className="text-bubble-main" />
              </div>
           </div>
           <h2 className="text-4xl md:text-5xl font-bubble text-center mb-12 text-bubble-text">A Little Sparkle For You</h2>
           <div className="font-sans text-xl md:text-2xl leading-relaxed text-bubble-text/80 space-y-8 italic text-center max-w-3xl mx-auto">
              <p>"Dear Bestiiiii, I wanted to make something that feels as light and happy as our friendship. Thank you for being the person who knows my silence and my chaos."</p>
              <p>"You're not just a friend; you're the family I got to choose. May your year be filled with as much joy as you give everyone else."</p>
              <p className="font-bubble text-4xl not-italic text-bubble-gradient pt-10">Happy Birthday! 🎂</p>
           </div>
        </motion.div>

        {/* Footer Wishes */}
        <div className="text-center pb-20">
           <motion.div
             animate={{ scale: [1, 1.1, 1] }}
             transition={{ duration: 2, repeat: Infinity }}
             className="inline-block p-4 bg-white/40 backdrop-blur-md rounded-full shadow-bubble mb-6"
           >
              <Sparkles className="text-bubble-rose" />
           </motion.div>
           <p className="font-bubble text-bubble-text/50">There's a little magic in the corner...</p>
        </div>
      </div>

      {/* Floating Sparkles that follow mouse */}
      <motion.div 
        animate={{ x: mousePos.x - 20, y: mousePos.y - 20 }}
        className="fixed w-10 h-10 pointer-events-none z-50 opacity-40"
      >
        <Sparkles className="text-pink-300 fill-pink-200" />
      </motion.div>
    </div>
  );
};

export default SkyLayout;
