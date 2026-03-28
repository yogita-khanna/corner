import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { Heart, X, Sparkles, Smile } from 'lucide-react';

const surprises = [
  { type: 'text', content: "Authentic and refined." },
  { type: 'text', content: "A soul of pure elegance." },
  { type: 'text', content: "Radiate your inner light." },
  { type: 'text', content: "Timeless friendship." },
  { type: 'text', content: "Sophisticated joy." }, 
  { type: 'text', content: "Classic. Beautiful. You." },
];

const SurpriseGiftBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentSurprise, setCurrentSurprise] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const triggerSurprise = () => {
    const random = surprises[Math.floor(Math.random() * surprises.length)];
    setCurrentSurprise(random);
    setIsOpen(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <>
      {showConfetti && <Confetti width={windowSize.width} height={windowSize.height} numberOfPieces={80} gravity={0.1} recycle={false} colors={['#94A3B8', '#CBD5E1', '#E2E8F0', '#ffffff']} />}
      
      <div className="fixed bottom-10 left-10 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={triggerSurprise}
          className="bg-white/80 backdrop-blur-md p-6 rounded-full shadow-lg border border-slate-100 text-slate-400 hover:text-minimal-main transition-colors"
        >
          <div className="relative">
             <Heart size={24} />
             <div className="absolute -top-1 -right-1 w-2 h-2 bg-minimal-main rounded-full animate-pulse" />
          </div>
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-[60] bg-white/60 backdrop-blur-md p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-16 max-w-md w-full text-center relative shadow-[0_40px_100px_rgba(0,0,0,0.05)] border border-slate-100"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-8 right-8 text-slate-300 hover:text-slate-800 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="py-8">
                <div className="text-[10px] tracking-[0.4em] uppercase text-minimal-muted mb-8 italic">Brief Reflection</div>
                <h3 className="font-serif text-4xl text-slate-800 leading-tight italic">
                   "{currentSurprise?.content}"
                </h3>
              </div>
              
              <div className="mt-12 w-12 h-px bg-slate-200 mx-auto" />
              <p className="mt-8 text-[9px] tracking-widest uppercase text-slate-400 italic">Dismiss to continue</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SurpriseGiftBox;
