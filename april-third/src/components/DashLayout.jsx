import { motion } from 'framer-motion';
import { useState } from 'react';
import { Heart, Star, Camera, MessageSquare, Quote, ArrowRight, User, Settings } from 'lucide-react';

const RevealText = ({ children, delay = 0 }) => (
  <div className="overflow-hidden">
    <motion.span
      initial={{ y: "100%" }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1], delay }}
      className="inline-block"
    >
      {children}
    </motion.span>
  </div>
);

const DashLayout = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const highlights = [
    { title: "The Heart", desc: "Your empathy is unrivaled.", icon: Heart },
    { title: "The Mind", desc: "Brilliant, sharp, and kind.", icon: Star },
    { title: "The Spirit", desc: "Always lifting others up.", icon: Quote },
  ];

  return (
    <div className="minimal-bg min-h-screen text-slate-800 font-sans selection:bg-minimal-blue selection:text-minimal-main">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full p-8 flex justify-between items-center z-50 mix-blend-difference hover:mix-blend-normal transition-all duration-500 bg-white/0 hover:bg-white/80 hover:backdrop-blur-md">
        <div className="text-sm font-semibold tracking-widest uppercase">EDITION_01</div>
        <div className="flex gap-8 text-[10px] tracking-[0.3em] uppercase opacity-40">
           <span className="hover:opacity-100 cursor-pointer">Archive</span>
           <span className="hover:opacity-100 cursor-pointer">Protocol</span>
           <span className="hover:opacity-100 cursor-pointer">Contact</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center px-8 md:px-24">
        <div className="max-w-4xl">
           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 2 }}
             className="text-xs tracking-[0.5em] uppercase text-minimal-muted mb-6"
           >
             Celebrating a Life
           </motion.div>
           <h1 className="text-7xl md:text-[10rem] font-serif italic leading-[0.8] mb-12">
             <RevealText delay={0.2}>Elegance</RevealText><br />
             <RevealText delay={0.4}>& Grace.</RevealText>
           </h1>
           <motion.p 
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 1, duration: 1 }}
             className="max-w-md text-lg text-minimal-muted font-light leading-relaxed"
           >
             "The beauty of our friendship isn't in what we say, but in the silence we share comfortably."
           </motion.p>
        </div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-20"
        >
           <div className="w-px h-12 bg-slate-800" />
        </motion.div>
      </section>

      {/* Editorial Grid */}
      <section className="content-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
           <div className="md:col-span-8">
              <motion.div 
                initial={{ opacity: 0, scale: 1.05 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                className="aspect-[16/9] bg-slate-50 relative overflow-hidden group border border-slate-100"
              >
                 <div className="absolute inset-0 flex items-center justify-center">
                    <Camera size={64} className="text-slate-200 group-hover:scale-110 transition-transform duration-1000" />
                 </div>
                 <div className="absolute top-8 left-8 text-[10px] tracking-widest uppercase opacity-40">Featured_Memory</div>
                 <div className="absolute bottom-8 right-8 text-sm font-serif italic text-slate-400">Captured: Forever.</div>
              </motion.div>
           </div>
           <div className="md:col-span-4 flex flex-col justify-center gap-8">
              <h2 className="text-4xl font-serif">Core <br /> Pillars</h2>
              <div className="space-y-12">
                 {highlights.map((item, i) => (
                   <div key={i} className="border-accent">
                      <h3 className="text-sm font-semibold uppercase tracking-widest mb-2 flex items-center gap-3">
                         <item.icon size={14} className="text-minimal-main" />
                         {item.title}
                      </h3>
                      <p className="text-minimal-muted font-light">{item.desc}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>
      </section>

      {/* The Letter Section */}
      <section className="bg-slate-50 py-32">
         <div className="max-w-3xl mx-auto px-6">
            <Quote size={48} className="text-minimal-main/20 mb-12 mx-auto" />
            <div className="text-center font-serif text-3xl md:text-5xl leading-tight mb-20">
               "To the person who makes the world feel a little more sophisticated just by being in it."
            </div>
            <div className="space-y-8 text-lg font-light leading-relaxed text-minimal-muted text-center italic">
               <p>Happy Birthday. You are the embodiment of calm in a chaotic world. Your presence is like a perfectly brewed cup of tea—warm, comforting, and elegant.</p>
               <p>I hope this journey reflects even a fraction of the beauty you carry within you. Thank you for being my constant.</p>
               <div className="pt-12 text-slate-800 not-italic font-semibold tracking-widest uppercase text-xs">Always, Your Best Friend</div>
            </div>
         </div>
      </section>

      {/* Final Call to Action */}
      <section className="h-[70vh] flex items-center justify-center">
         <div className="text-center group cursor-pointer">
            <motion.div
              whileHover={{ x: 20 }}
              className="flex items-center justify-center gap-6"
            >
               <span className="text-7xl md:text-9xl font-serif italic hover:text-minimal-main transition-colors duration-500">Celebrate</span>
               <ArrowRight size={80} className="text-minimal-main opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
            <p className="mt-8 text-xs tracking-[0.5em] uppercase opacity-40">Protocol Initialized: Friendship_V4</p>
         </div>
      </section>

      {/* Footer */}
      <footer className="p-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] tracking-widest uppercase opacity-30">
         <div>© 2024 Minimalist Edition</div>
         <div className="flex gap-8">
            <span>Lat: 28.6139° N</span>
            <span>Lon: 77.2090° E</span>
         </div>
         <div className="flex items-center gap-2">
            Status: <span className="text-green-500">Perfected</span>
         </div>
      </footer>
    </div>
  );
};

export default DashLayout;
