import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { Heart, X, Sparkles } from 'lucide-react';

const surprises = [
  { type: 'text', content: "✨ You're the heart of this scrapbook!" },
  { type: 'text', content: "💖 Sending you a virtual hug!" },
  { type: 'emoji', content: "🌸🎀" },
  { type: 'text', content: "⭐ Thank you for being you." },
  { type: 'text', content: "🦋 Stay magical, bestie." }, 
  { type: 'text', content: "🎈 Happy Birthday once again!" },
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
      {showConfetti && <Confetti width={windowSize.width} height={windowSize.height} numberOfPieces={200} recycle={false} colors={['#7DD3FC', '#FDF2F8', '#BAe6FD', '#ffffff']} />}
      
      <div className="fixed bottom-10 right-10 z-50">
        <motion.button
          whileHover={{ scale: 1.1, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          animate={{ 
            y: [0, -10, 0],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          onClick={triggerSurprise}
          className="bg-white p-4 rounded-full shadow-2xl border-2 border-pastel-accent/20 text-pastel-accent"
        >
          <Heart size={32} fill="currentColor" className="opacity-20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Heart size={32} className="text-pastel-accent" />
          </div>
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-[60] bg-white/40 backdrop-blur-md p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.5, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              className="paper-card p-10 max-w-sm w-full text-center relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="tape" />
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 text-pastel-text/30 hover:text-pastel-text"
              >
                <X size={24} />
              </button>

              <div className="py-8">
                <Sparkles className="w-12 h-12 text-pastel-accent mx-auto mb-6 opacity-30" />
                {currentSurprise?.type === 'text' && (
                   <h3 className="font-hand text-4xl text-pastel-text leading-relaxed">{currentSurprise.content}</h3>
                )}
                {currentSurprise?.type === 'emoji' && (
                   <div className="text-8xl animate-bounce">{currentSurprise.content}</div>
                )}
              </div>
              
              <p className="font-serif text-[10px] text-pastel-text/30 mt-4 tracking-widest uppercase italic">Tap anywhere to close</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SurpriseGiftBox;
