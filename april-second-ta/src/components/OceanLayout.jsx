import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Heart, Star, Camera, MessageCircle, Sparkles, BookOpen, Music, Calendar } from 'lucide-react';

const ScrapbookCard = ({ title, children, rotation = 0, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, rotate: rotation - 5 }}
    whileInView={{ opacity: 1, y: 0, rotate: rotation }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    className="paper-card group hover:shadow-2xl transition-all duration-500"
  >
    <div className="tape" />
    <h3 className="text-2xl font-serif mb-6 text-pastel-text/80">{title}</h3>
    <div className="text-pastel-text/70">{children}</div>
  </motion.div>
);

const OceanLayout = () => {
  const [activeTab, setActiveTab] = useState('memories');

  const reasons = [
    "You always know how to make me laugh.",
    "Your kindness knows no bounds.",
    "You're the best listener I know.",
    "You inspire me every day."
  ];

  return (
    <div className="scrapbook-bg min-h-screen py-20 px-4 md:px-8">
      {/* Floating Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -30, 0],
              x: [0, 20, 0],
              rotate: [0, 10, 0]
            }}
            transition={{ 
              duration: 5 + i, 
              repeat: Infinity, 
              delay: i * 0.5 
            }}
            style={{ 
              left: `${10 + i * 15}%`, 
              top: `${20 + (i % 3) * 20}%` 
            }}
            className="absolute opacity-20 text-pastel-accent"
          >
            {i % 2 === 0 ? <Heart size={40} /> : <Sparkles size={32} />}
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header Section */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <Heart className="w-12 h-12 text-pink-300 fill-pink-100" />
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-hand text-soft-blue mb-4">Happy Birthday</h1>
          <p className="text-xl font-serif tracking-widest text-pastel-text/40 uppercase">To My Dearest Friend</p>
        </motion.header>

        {/* Introduction Card */}
        <div className="mb-32">
          <ScrapbookCard title="A Little Note" rotation={-1}>
            <p className="text-2xl font-hand leading-relaxed mb-6">
              "Today is all about you. I wanted to create something soft and beautiful, just like the impact you've had on my life."
            </p>
            <div className="flex items-center gap-4 text-sm font-serif italic opacity-50">
              <Calendar size={14} />
              <span>March 28, 2024</span>
            </div>
          </ScrapbookCard>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <ScrapbookCard title="Why You're Special" rotation={2} delay={0.2}>
            <ul className="space-y-4 font-hand text-2xl">
              {reasons.map((r, i) => (
                <motion.li 
                  key={i}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-pink-300">✦</span>
                  {r}
                </motion.li>
              ))}
            </ul>
          </ScrapbookCard>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
            viewport={{ once: true }}
            className="paper-card p-4 bg-pastel-pink/50 border-dashed border-2 border-pink-200"
          >
            <div className="aspect-square bg-white/80 rounded-sm flex items-center justify-center relative overflow-hidden group">
               <Camera size={48} className="text-pink-200 group-hover:scale-110 transition-transform" />
               <div className="absolute inset-0 bg-gradient-to-t from-pink-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
               <p className="absolute bottom-4 text-xs font-serif text-pink-300 opacity-0 group-hover:opacity-100 transition-opacity">PICTURE_PERFECT</p>
            </div>
            <p className="mt-4 text-center font-hand text-xl text-pink-400">Captured Moments</p>
          </motion.div>
        </div>

        {/* Letter Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-32 relative"
        >
          <div className="absolute -top-10 -left-10 opacity-10">
            <BookOpen size={120} className="text-pastel-accent" />
          </div>
          <div className="paper-card md:p-20 bg-white">
            <div className="tape w-32 -rotate-1 bg-pastel-blue/40" />
            <h2 className="text-4xl font-serif text-center mb-12 text-soft-blue">A Letter for You</h2>
            <div className="font-hand text-3xl leading-loose space-y-8 text-pastel-text/80">
              <p>Dear Bestie,</p>
              <p>I was looking through all our memories when making this, and I realized how lucky I am to have you. You've been there through every high and every low, always with a kind word and a warm smile.</p>
              <p>You deserve all the happiness in the world today. I hope this little corner brings a smile to your face, just like you always do for me.</p>
              <p className="text-center pt-8">Stay beautiful, stay you.</p>
            </div>
          </div>
        </motion.div>

        {/* Interactive Element: Music */}
        <ScrapbookCard title="Our Playlist" rotation={1}>
           <div className="flex items-center gap-6 p-6 bg-pastel-light rounded-2xl border border-pastel-blue/30">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm"
              >
                 <Music size={24} className="text-pastel-accent" />
              </motion.div>
              <div>
                 <p className="font-serif text-sm uppercase tracking-widest opacity-40">Now Playing</p>
                 <p className="font-hand text-2xl text-pastel-text">Life with my Best Friend</p>
              </div>
           </div>
        </ScrapbookCard>

        {/* Footer */}
        <footer className="mt-32 text-center pb-20">
           <motion.div
             animate={{ y: [0, -10, 0] }}
             transition={{ duration: 3, repeat: Infinity }}
             className="inline-block"
           >
              <Sparkles className="text-pink-300 w-8 h-8 mb-4" />
           </motion.div>
           <p className="font-hand text-3xl text-pastel-text/60">Made with love, forever.</p>
           <div className="flex justify-center gap-4 mt-8 opacity-20">
              <Heart size={16} />
              <Star size={16} />
              <Heart size={16} />
           </div>
        </footer>
      </div>
    </div>
  );
};

export default OceanLayout;
