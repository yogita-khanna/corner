import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X, PackageOpen } from 'lucide-react';

const SectionGifts = ({ gifts, title = "Hidden Surprises" }) => {
  const [unlocked, setUnlocked] = useState(new Array(gifts.length).fill(false));
  const [selectedGift, setSelectedGift] = useState(null);

  useEffect(() => {
    setUnlocked(new Array(gifts.length).fill(false));
  }, [gifts]);

  const handleUnlock = (index) => {
    const newUnlocked = [...unlocked];
    newUnlocked[index] = true;
    setUnlocked(newUnlocked);
    setSelectedGift({ index, content: gifts[index] });
  };

  const handleOpen = (index) => {
      // If already unlocked, just open it
      if (unlocked[index]) {
          setSelectedGift({ index, content: gifts[index] });
      } else {
          handleUnlock(index);
      }
  }

  return (
    <>
      <div className="w-full py-2 px-2 mt-auto z-20 mb-2 flex-shrink-0">
        <h3 className="text-center font-header text-2xl md:text-3xl text-pastel-text mb-4 opacity-90 drop-shadow-sm">
          ✨ {title} ✨
        </h3>
        <div className="flex flex-wrap justify-center gap-3 md:gap-6 px-2">
          {gifts.map((content, index) => (
            <motion.button
              key={index}
              layout
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.05, rotate: unlocked[index] ? 0 : [0, -5, 5, 0] }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleOpen(index)}
              className={`relative w-16 h-16 md:w-20 md:h-20 rounded-xl shadow-md border-2 flex items-center justify-center transition-all ${
                unlocked[index] 
                  ? "bg-white border-pink-100" 
                  : "bg-pink-100 border-pink-200"
              }`}
            >
              {unlocked[index] ? (
                 <PackageOpen size={32} className="text-pink-500" />
              ) : (
                <>
                  <Gift size={24} className="text-pink-400 md:w-8 md:h-8" />
                  <span className="absolute -top-2 -right-2 bg-white text-[10px] rounded-full w-5 h-5 flex items-center justify-center border border-pink-100 shadow-sm font-bold text-pink-400">
                    {index + 1}
                  </span>
                </>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
            onClick={() => setSelectedGift(null)}
          >
            <motion.div
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, y: 50 }}
              className="bg-white/95 backdrop-blur-xl w-full max-w-lg p-8 rounded-3xl shadow-2xl border-4 border-pink-100 relative text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedGift(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-pink-500 transition-colors"
              >
                <X size={32} />
              </button>

              <div className="mb-6">
                  <span className="text-6xl filter drop-shadow-md">🎁</span>
              </div>
              
              <h4 className="font-header text-3xl md:text-5xl text-pink-500 mb-6 leading-tight">
                  Gift #{selectedGift.index + 1}
              </h4>
              
              <p className="font-body text-2xl md:text-4xl text-gray-700 leading-relaxed font-medium">
                {selectedGift.content}
              </p>

              <p className="mt-8 text-sm text-gray-400 font-body">
                  (Tap outside to close)
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SectionGifts;
