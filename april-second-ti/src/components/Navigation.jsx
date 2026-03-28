import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Heart, Camera, Music, Plane, Mail, Gift, BookOpen } from 'lucide-react';

const navItems = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/reasons", icon: Heart, label: "Reasons" },
  { path: "/memories", icon: Camera, label: "Memories" },
  { path: "/music", icon: Music, label: "Playlist" },
  { path: "/lessons", icon: BookOpen, label: "Lessons" },
  { path: "/future", icon: Plane, label: "Bucket List" },
  { path: "/letter", icon: Mail, label: "Letter" },
  { path: "/celebrate", icon: Gift, label: "Party" },
];

const Navigation = () => {
  return (
    <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-md px-4">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="bg-white/90 backdrop-blur-lg px-4 py-3 rounded-full shadow-2xl border border-white/50 flex justify-between items-center overflow-x-auto no-scrollbar"
      >
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `relative p-2 flex-shrink-0 rounded-full transition-colors duration-300 ${
                isActive ? "text-pink-500 bg-pink-50" : "text-gray-400 hover:text-pink-400"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} />
                {isActive && (
                  <motion.div
                    layoutId="nav-dot"
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-pink-500 rounded-full"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </motion.div>
    </div>
  );
};

export default Navigation;
