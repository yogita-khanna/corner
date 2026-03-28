import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { useState, useEffect } from 'react';
import SectionGifts from '../components/SectionGifts';

const Celebrate = () => {
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    
      useEffect(() => {
        const handleResize = () => {
          setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
      }, []);

  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-between overflow-y-auto bg-gradient-to-t from-pastel-pink via-purple-100 to-pastel-blue relative pt-32 pb-4 px-4 text-center">
      <Confetti width={windowSize.width} height={windowSize.height} numberOfPieces={300} recycle={true} className="pointer-events-none" />
      
      {/* Balloons */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "110vh" }}
          animate={{ y: "-110vh" }}
          transition={{ 
            duration: 8 + Math.random() * 5, 
            repeat: Infinity, 
            delay: Math.random() * 5,
            ease: "linear"
          }}
          className="absolute text-7xl opacity-80 z-0 pointer-events-none"
          style={{ left: `${Math.random() * 90}%` }}
        >
          🎈
        </motion.div>
      ))}

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
        className="z-10 bg-white/60 backdrop-blur-xl p-8 md:p-12 rounded-[3rem] shadow-2xl border-4 border-white/70 max-w-3xl mt-10 mb-8 mx-auto"
      >
        <h1 className="font-header text-5xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-6 animate-pulse-slow">
          Happy Birthday!
        </h1>
        <p className="font-body text-lg md:text-2xl text-gray-700 max-w-lg mx-auto leading-relaxed">
          May your year be filled with as much magic, love, and light as you bring into my life.
        </p>
        <div className="mt-4 md:mt-6 text-3xl md:text-5xl space-x-4">
            🥂 🎂 🎁
        </div>
      </motion.div>

      <div className="z-10 w-full max-w-4xl mx-auto flex-shrink-0">
         <SectionGifts 
          title="5 Little Wishes For You"
          gifts={[
             "A jar of endless giggles 🍯",
             "A box of warm sunshine ☀️",
             "A ticket to your wildest dream 🎫",
             "A lifetime of hugs 🫂",
             "A pocketful of stardust ✨"
          ]}
        />
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 2 }}
            className="text-gray-500 font-body text-lg"
        >
            Made with all my ❤️
        </motion.div>
      </div>
    </div>
  );
};

export default Celebrate;
