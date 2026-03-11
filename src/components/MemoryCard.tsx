import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

interface MemoryCardProps {
  frontImage: string;
  backText: string;
  date: string;
}

export const MemoryCard: React.FC<MemoryCardProps> = ({ frontImage, backText, date }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-full aspect-[3/4] cursor-pointer perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        className="w-full h-full relative preserve-3d"
      >
        {/* Front */}
        <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden glass border border-white/20 shadow-2xl">
          <img 
            src={frontImage} 
            alt="Memory" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <p className="text-romantic-pink font-medium text-sm">{date}</p>
          </div>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 backface-hidden rounded-2xl glass border border-romantic-pink/30 p-8 flex flex-col items-center justify-center text-center rotate-y-180 shadow-[0_0_30px_rgba(255,126,179,0.2)]"
        >
          <Heart className="w-8 h-8 text-romantic-pink mb-4 animate-pulse" />
          <p className="text-lg font-display italic text-white/90 leading-relaxed">
            "{backText}"
          </p>
          <div className="absolute top-4 right-4">
            <div className="w-2 h-2 rounded-full bg-romantic-pink animate-ping" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
