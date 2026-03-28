import React from 'react';
import { motion } from 'framer-motion';
import SectionGifts from '../components/SectionGifts';
import { Music } from 'lucide-react';

const songs = [
  { title: "Dancing Queen", artist: "ABBA", trackId: "0GjEhVFGZW8afUYGChu3Rr" },
  { title: "Umbrella", artist: "Rihanna ft. Jay-Z", trackId: "49FYlytm3dAAraYgpoJZux" },
  { title: "Count on Me", artist: "Bruno Mars", trackId: "7l1qvxWjxcKpB9PCtBuTbU" },
  { title: "Unwritten", artist: "Natasha Bedingfield", trackId: "3U5JVgI2x4rDyHGObzJfNf" },
];

const Playlist = () => {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-between overflow-y-auto bg-purple-50 relative pt-28 px-2">
      <div className="flex-grow flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <Music className="w-16 h-16 text-purple-400 mx-auto" />
        <h2 className="font-header text-3xl md:text-5xl text-pastel-text">Our Playlist</h2>
        <p className="font-body text-xs md:text-base text-gray-500 mt-1">Songs that sound like us.</p>
      </motion.div>

      <div className="w-full max-w-2xl space-y-4 mb-3">
        {songs.map((song, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="w-full"
          >
            <div className="w-full shadow-sm rounded-xl overflow-hidden bg-white border-4 border-purple-100">
              <iframe
                src={`https://open.spotify.com/embed/track/${song.trackId}?utm_source=generator`}
                width="100%"
                height="80"
                style={{ borderRadius: "8px", border: "none", backgroundColor: "white" }}
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title={`Spotify embed for ${song.title}`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      </div>

      <SectionGifts 
        title="5 Lyrics For You"
        gifts={[
          "You are the dancing queen 💃",
          "That's my best friend 👯‍♀️",
          "You can count on me 1, 2, 3 🔢",
          "Live your life with arms wide open ☀️",
          "Shine bright like a diamond 💎"
        ]}
      />
    </div>
  );
};

export default Playlist;
