import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { Sparkles, X, Smile, Star } from 'lucide-react';

const surprises = [
  { type: 'text', content: "✨ You're light and happiness!" },
  { type: 'text', content: "☁️ Soft hugs coming your way!" },
  { type: 'emoji', content: "🍭🌈" },
  { type: 'text', content: "🌸 You make the world prettier." },
  { type: 'text', content: "🦄 Stay magical, bestie." }, 
  { type: 'text', content: "🎂 The best year is ahead!" },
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
      {showConfetti && <Confetti width={windowSize.width} height={windowSize.height} numberOfPieces={200} recycle={false} colors={['#BAE6FD', '#FCE7F3', '#ffffff', '#93C5FD']} />}
      
      <div className="fixed bottom-10 right-10 z-50">
        <motion.button
          whileHover={{ scale: 1.2, rotate: 10 }}
          whileTap={{ scale: 0.9 }}
          animate={{ 
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          onClick={triggerSurprise}
          className="bg-white/80 backdrop-blur-md p-5 rounded-full shadow-bubble border-2 border-white text-bubble-main"
        >
          <Sparkles size={32} />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-[60] bg-white/20 backdrop-blur-md p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.5, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-bubble p-12 max-w-sm w-full text-center relative overflow-hidden bg-white/90"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 text-bubble-text/30 hover:text-bubble-text"
              >
                <X size={24} />
              </button>

              <div className="py-8">
                <Smile className="w-12 h-12 text-bubble-rose mx-auto mb-6 animate-bounce" />
                {currentSurprise?.type === 'text' && (
                   <h3 className="font-bubble text-3xl text-bubble-text leading-relaxed tracking-tight">{currentSurprise.content}</h3>
                )}
                {currentSurprise?.type === 'emoji' && (
                   <div className="text-8xl animate-pulse">{currentSurprise.content}</div>
                )}
              </div>
              
              <div className="flex justify-center gap-2 mt-4 opacity-20">
                 <Star size={10} />
                 <Star size={10} />
                 <Star size={10} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SurpriseGiftBox;
