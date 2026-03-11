import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Heart, Sparkles } from 'lucide-react';

export const LoveLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 px-4 flex flex-col items-center justify-center bg-gradient-to-b from-transparent to-romantic-purple/20">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-display font-bold text-glow mb-4">A Message From My Heart</h2>
        <p className="text-white/60">Click to open the letter</p>
      </motion.div>

      <div className="relative w-full max-w-md h-80 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="envelope"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              onClick={() => setIsOpen(true)}
              className="relative w-72 h-48 bg-[#f5f5f5] rounded-lg shadow-2xl cursor-pointer flex items-center justify-center group"
            >
              {/* Envelope Flap */}
              <div className="absolute top-0 left-0 w-full h-full border-[24px] border-transparent border-t-[#e0e0e0] z-10" />
              <Mail className="w-12 h-12 text-romantic-pink group-hover:scale-110 transition-transform" />
              <div className="absolute -top-2 -right-2">
                <Heart className="w-8 h-8 text-romantic-pink fill-romantic-pink animate-bounce" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ y: 50, opacity: 0, scale: 0.5 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              className="relative w-full max-w-lg glass p-8 md:p-12 rounded-3xl border-romantic-pink/30 shadow-[0_0_50px_rgba(255,126,179,0.3)]"
            >
              <div className="absolute -top-6 -left-6">
                <Sparkles className="w-12 h-12 text-gold-highlight animate-spin-slow" />
              </div>
              
              <div className="font-display text-xl md:text-2xl text-white/90 space-y-6 italic leading-relaxed">
                <p>My Dearest Wife,</p>
                <p>
                  Every day with you feels like a beautiful scene from a movie. Your smile is my favorite sunrise, and your love is the magic that makes my life extraordinary.
                </p>
                <p>
                  On this special day, I want you to know that you are my forever and always. Happy Birthday, my love!
                </p>
                <p className="text-right font-bold text-romantic-pink">- Your Forever Love</p>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={() => setIsOpen(false)}
                className="mt-8 text-white/40 hover:text-white/80 transition-colors text-sm underline"
              >
                Close Letter
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
