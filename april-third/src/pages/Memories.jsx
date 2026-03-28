import { motion } from 'framer-motion';
import SectionGifts from '../components/SectionGifts';
import { useRef } from 'react';

// Import all images from the assets/memories folder
const memoryImages = import.meta.glob('../assets/memories/*.{png,jpg,jpeg,svg}', { eager: true });
const images = Object.values(memoryImages).map(img => img.default);

const photos = [
  { id: 1, color: "bg-red-100", rotate: -5, caption: "Crazy Adventures" },
  { id: 2, color: "bg-blue-100", rotate: 3, caption: "Late Night Talks" },
  { id: 3, color: "bg-green-100", rotate: -2, caption: "Food Dates" },
  { id: 4, color: "bg-yellow-100", rotate: 6, caption: "Just Us" },
  { id: 5, color: "bg-purple-100", rotate: -4, caption: "Best Memories" },
];

const Memories = () => {
  // If no images are found, show a placeholder or empty state
  const photos = images.length > 0 ? images.map((src, i) => ({
      id: i + 1,
      src: src,
      rotation: Math.random() * 20 - 10,
      x: Math.random() * 40 - 20, // Tight centered bunch
      y: Math.random() * 40 - 20,
  })) : [
      { id: 1, src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&auto=format&fit=crop&q=60", rotation: -5, x: 0, y: 0 },
      { id: 2, src: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500&auto=format&fit=crop&q=60", rotation: 5, x: 10, y: -10 },
      { id: 3, src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&auto=format&fit=crop&q=60", rotation: -3, x: -10, y: 10 },
      { id: 4, src: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500&auto=format&fit=crop&q=60", rotation: 5, x: 10, y: -10 },
      { id: 5, src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&auto=format&fit=crop&q=60", rotation: -3, x: -10, y: 10 },
  ];

  const constraintsRef = useRef(null);

  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-between overflow-y-auto bg-[#FFFEF4] relative pt-32 pb-4">
      <div>
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-header text-5xl md:text-6xl text-center text-pastel-text mb-8 md:mb-12 pointer-events-none"
        >
          Unforgettable Moments
        </motion.h2>

        <motion.div 
          ref={constraintsRef} 
          className="relative h-[60vh] w-full max-w-6xl mx-auto overflow-hidden touch-none 
          bg-[#FFE8CC] rounded-2xl shadow-lg border border-[#FFD1A4] p-4"
        >
          {photos.map((photo) => (
            <motion.div
              key={photo.id}
              drag
              dragConstraints={constraintsRef}
              whileDrag={{ scale: 1.1, rotate: 0, zIndex: 50 }}
              initial={{ rotate: photo.rotation, x: photo.x, y: photo.y, opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="absolute top-1/2 left-1/2 w-40 md:w-56 bg-white p-3 md:p-4 shadow-xl transform -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing border border-gray-100"
              style={{ rotate: photo.rotation }}
            >
              <div className="aspect-[4/5] overflow-hidden bg-gray-100 mb-2 md:mb-3">
                <img 
                  src={photo.src} 
                  alt="Memory" 
                  className="w-full h-full object-cover pointer-events-none" 
                  draggable={false}
                />
              </div>
              <div className="font-hand text-center text-gray-500 text-sm md:text-lg">
                <span>❤️</span>
              </div>
            </motion.div>
          ))}
          {photos.length === 0 && (
             <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-body">
                 Add photos to src/assets/memories to see them here!
             </div>
          )}
        </motion.div>
      </div>

      <div className="relative z-10">
        <SectionGifts 
          title="5 Moments I'll Never Forget"
          gifts={[
            "Your sudden “IMY” texts that hit out of nowhere 💌",
            "Crying over nothing 😂",
            "Hours of serious talks that felt like therapy 🌙",
            "That very first hangout at Ophelia 🎉",
            "Those moments together at Saraswati 🤍"
          ]}
        />
      </div>
    </div>
  );
};

export default Memories;
