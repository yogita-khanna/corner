import { motion } from 'framer-motion';
import SectionGifts from '../components/SectionGifts';

// Reusing the letter component logic but adapted for full page
const Letter = () => {
  const lineVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 1.5 + 0.5,
        duration: 0.8,
      }
    })
  };

  const lines = [
    "To my human diary,",
    "I was sitting here trying to find the perfect words,",
    "but honestly, no words can truly capture how much",
    "you mean to me.",
    "You are my rock, my sounding board, and my joy.",
    "Thank you for existing.",
    "Thank you for choosing me as your friend.",
    "I love you more than all the stars combined."
  ];

  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-between overflow-y-auto bg-pastel-peach/30 relative pt-24 md:pt-32 px-4 pb-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="max-w-2xl w-full bg-[#FFF9F2] p-6 md:p-10 shadow-lg rounded-sm relative mx-auto my-auto max-h-[60vh] overflow-y-auto custom-scrollbar"
      >
        <div className="absolute top-0 left-0 w-full h-8 bg-[#E5E0D8]/30"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/paper.png')] opacity-30 pointer-events-none"></div>

        <div className="font-hand text-2xl md:text-3xl leading-loose text-gray-800 space-y-6">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={lineVariants}
            >
              {line}
            </motion.p>
          ))}
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: lines.length * 1.5 + 1, duration: 1 }}
             className="text-right mt-12"
          >
            <p className="text-pink-600 font-bold text-3xl"> - Yours Always</p>
          </motion.div>
        </div>
      </motion.div>

      <SectionGifts 
        title="5 Promises To You"
        gifts={[
          "To always listen 👂",
          "To be your biggest fan 📣",
          "To share my snacks 🍟",
          "To never judge 🙅‍♀️",
          "To love you forever ❤️"
        ]}
      />
    </div>
  );
};

export default Letter;
