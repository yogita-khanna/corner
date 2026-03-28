import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionGifts from '../components/SectionGifts';

const Home = () => {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-between overflow-y-auto bg-gradient-to-b from-pastel-pink/30 to-pastel-lavender/30 relative pt-32 pb-4">
      {/* Animated Background Elements */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} 
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute top-[-10%] left-[-10%] w-[50vh] h-[50vh] bg-pink-300/20 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }} 
        transition={{ duration: 25, repeat: Infinity, delay: 2 }}
        className="absolute bottom-[-10%] right-[-10%] w-[60vh] h-[60vh] bg-purple-300/20 rounded-full blur-3xl pointer-events-none"
      />

      {/* Content */}
      <div className="text-center z-10 px-6 relative flex-grow flex flex-col justify-center items-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="mb-4 md:mb-8"
        >
          <span className="text-5xl md:text-7xl">🎂</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="font-header text-4xl md:text-7xl text-pastel-text mb-2 md:mb-6 drop-shadow-sm leading-relaxed"
        >
          Happy Birthday<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 mt-4 block">
            To my Human Diary
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.2 }}
          className="font-body text-md md:text-2xl text-gray-600 max-w-xl mx-auto mb-6 md:mb-12 leading-relaxed"
        >
          I made this little corner of the internet just for you. <br/>
          Are you ready to explore?
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <NavLink 
            to="/reasons"
            className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-md px-10 py-5 rounded-full text-2xl font-body text-pink-500 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-white/60 group"
          >
            Start the Journey
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </NavLink>
        </motion.div>
      </div>

      <SectionGifts 
        title="5 Birthday Wishes For You"
        gifts={[
          "May your year be full of magic ✨",
          "Finding joy in little things 🌸",
          "Endless laughter 😂",
          "Dreams coming true 🌠",
          "Peace and love 💖"
        ]}
      />
    </div>
  );
};

export default Home;
