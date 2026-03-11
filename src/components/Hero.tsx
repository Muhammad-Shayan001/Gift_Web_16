import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const fullText = "You are the most special person in my life.";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: 'url(https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=1920&auto=format&fit=crop)',
          filter: 'brightness(0.4) saturate(1.2)'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-romantic-purple/40 via-transparent to-[#0f0a1a] z-0" />

      {/* Content */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-20 text-center px-4"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="inline-block mb-6"
        >
          <Heart className="w-12 h-12 text-romantic-pink fill-romantic-pink drop-shadow-[0_0_15px_rgba(255,126,179,0.8)]" />
        </motion.div>

        <h1 className="text-5xl md:text-8xl font-display font-bold mb-6 text-glow tracking-tighter">
          Happy Birthday <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-romantic-pink via-white to-gold-highlight">
            My Beautiful Wife
          </span>
        </h1>

        <div className="h-8 mb-12">
          <p className="text-xl md:text-2xl font-light text-white/80 italic">
            {text}<span className="animate-pulse">|</span>
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          className="px-8 py-4 rounded-full glass neon-border text-white font-semibold flex items-center gap-2 group transition-all"
        >
          Begin Our Story
          <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
        </motion.button>
      </motion.div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full z-10"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: window.innerHeight + 10,
            opacity: 0 
          }}
          animate={{ 
            y: -10,
            opacity: [0, 1, 0],
            x: `+=${Math.sin(i) * 50}`
          }}
          transition={{ 
            duration: 5 + Math.random() * 5, 
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        />
      ))}
    </section>
  );
};
