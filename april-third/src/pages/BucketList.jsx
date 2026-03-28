import { motion } from 'framer-motion';
import SectionGifts from '../components/SectionGifts';
import { Plane } from 'lucide-react';

const dreams = [
  "Road trip with no destination",
  "Start a business together",
  "Live in the same city",
  "Watch the aurora lights together",
  "Grow old on a porch somewhere",
  "Go to a Tomatina festival",
];

const BucketList = () => {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-between overflow-y-auto bg-blue-50 relative pt-32 pb-4 px-4">
      <div className="flex-grow flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <Plane className="w-16 h-16 text-blue-400 mx-auto mb-4" />
        <h2 className="font-header text-3xl md:text-5xl text-pastel-text">Our Future</h2>
        <p className="font-body text-xs md:text-base text-gray-500 mt-1">Things we still have to do.</p>
      </motion.div>

      <div className="w-full max-w-xl space-y-2 md:space-y-4 mb-4 md:mb-8">
        {dreams.map((dream, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-4"
          >
            <div className="w-4 h-4 md:w-6 md:h-6 border-2 border-blue-300 rounded-full flex-shrink-0" />
            <p className="font-hand text-lg md:text-2xl text-gray-700 border-b border-blue-100 w-full pb-1">
              {dream}
            </p>
          </motion.div>
        ))}
      </div>
      </div>

      <SectionGifts 
        title="5 Dream Destinations"
        gifts={[
          "Paris, France 🗼",
          "Tokyo, Japan 🌸",
          "Santorini, Greece 🌊",
          "New York City 🗽",
          "Swiss Alps 🏔️"
        ]}
      />
    </div>
  );
};

export default BucketList;
