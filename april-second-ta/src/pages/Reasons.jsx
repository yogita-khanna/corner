import { motion } from 'framer-motion';
import SectionGifts from '../components/SectionGifts';

const reasons = [
  { icon: "🌟", title: "Unstoppable", desc: "You make ordinary days feel lighter just by being there." },
  { icon: "👂", title: "Listener", desc: "You listen with your whole heart, and that is a rare gift." },
  { icon: "🏡", title: "Home", desc: "You are my safe place when the world gets too loud." },
  { icon: "🌈", title: "Vibrant", desc: "You bring color to my greyscale moments." },
  { icon: "🦋", title: "Growth", desc: "Watching you evolve is my favorite thing." },
  { icon: "👯‍♀️", title: "Forever", desc: "We are simply meant to be. Soul sisters for life." },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const Reasons = () => {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-between overflow-y-auto bg-pastel-cream relative pt-32 pb-4">
      <div className="w-full flex-grow flex flex-col items-center justify-center px-4">
        <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-header text-4xl md:text-6xl text-center text-pastel-text mb-8 md:mb-12"
        >
          Why You’re Special
        </motion.h2>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-5 w-full max-w-5xl"
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ scale: 1.02, rotate: index % 2 === 0 ? 1 : -1 }}
              className="glass-card p-8 flex flex-col items-center text-center group transition-all duration-500 hover:bg-white/60 hover:shadow-2xl"
            >
              <div className="text-4xl md:text-5xl mb-3 md:mb-5 transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                {reason.icon}
              </div>
              <h3 className="font-header text-xl md:text-2xl text-pink-500 mb-1">{reason.title}</h3>
              <p className="font-body text-gray-600 text-[10px] md:text-sm leading-tight">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <SectionGifts 
        title="5 Adjectives For You"
        gifts={[
          "Radiant ☀️",
          "Resilient 💪",
          "Kindhearted 💛",
          "Hilarious 😂",
          "Irreplaceable 🔐"
        ]}
      />
    </div>
  );
};

export default Reasons;
