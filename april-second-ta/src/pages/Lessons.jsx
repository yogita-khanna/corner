import { motion } from 'framer-motion';
import SectionGifts from '../components/SectionGifts';
import { BookOpen } from 'lucide-react';

const lessons = [
  "Never trust anyone other than me 🤨",
  "If it costs your peace, it's too expensive 💸",
  "Always buy the shoes (and the matching bag) 👠",
  "Calories absolutely do not count on your birthday 🍰",
  "I am always right (eventually) 😌"
];

const Lessons = () => {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-between overflow-y-auto bg-rose-50 relative pt-32 pb-4 px-4">
      <div className="flex-grow flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6 md:mb-12"
      >
        <BookOpen className="w-16 h-16 text-rose-400 mx-auto mb-4" />
        <h2 className="font-header text-4xl md:text-5xl text-pastel-text">Life Questions</h2>
        <p className="font-body text-sm md:text-base text-gray-500 mt-2">Wisdom from me to you.</p>
      </motion.div>

      <div className="w-full max-w-xl space-y-3 md:space-y-5 mb-8 md:mb-12">
        {lessons.map((lesson, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-4"
          >
            <div className="mt-1 w-6 h-6 bg-rose-200 rounded-full flex-shrink-0 flex items-center justify-center text-rose-500 text-xs font-bold">
                {i + 1}
            </div>
            <p className="font-hand text-xl md:text-2xl text-gray-700 w-full border-b border-rose-100 pb-2">
              {lesson}
            </p>
          </motion.div>
        ))}
      </div>
      </div>

      <SectionGifts 
        title="5 Nuggets of Wisdom"
        gifts={[
          "Sleep is the best medicine 😴",
          "Drink more water 💧",
          "You are enough 💖",
          "Laugh loudly 😂",
          "I love you mostest 👯‍♀️"
        ]}
      />
    </div>
  );
};

export default Lessons;
