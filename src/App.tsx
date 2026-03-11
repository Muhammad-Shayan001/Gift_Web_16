/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Heart, Stars, Sparkles, BookHeart, Camera, Gift } from 'lucide-react';
import { FloatingParticles, StarsBackground } from './components/BackgroundEffects';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { MemoryCard } from './components/MemoryCard';
import { LoveLetter } from './components/LoveLetter';
import { Celebration } from './components/Celebration';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const memories = [
    {
      frontImage: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
      backText: "Under the beautiful painted sky, our story began.",
      date: "July 10, 2018"
    },
    {
      frontImage: "https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=800&auto=format&fit=crop",
      backText: "A sunset straight out of an anime, shared with you.",
      date: "August 15, 2018"
    },
    {
      frontImage: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop",
      backText: "Walking through blooming cherry blossoms, hand in hand.",
      date: "December 24, 2019"
    },
    {
      frontImage: "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=800&auto=format&fit=crop",
      backText: "Every moment with you is an adventure I hold dear.",
      date: "May 12, 2021"
    },
    {
      frontImage: "https://images.saymedia-content.com/.image/t_share/MTc2MzYxNTk1MDMzNjkxMzA5/memory-memories-and-remember-quotes-and-sayings.jpg",
      backText: "Happy Birthday to my partner in everything magical.",
      date: "Today"
    },
    {
      frontImage: "https://images.unsplash.com/photo-1522383225653-ed111181a951?q=80&w=800&auto=format&fit=crop",
      backText: "Watching the stars fall, knowing I already found my wish.",
      date: "September 20, 2022"
    },
    {
      frontImage: "https://tse1.mm.bing.net/th/id/OIP.GHIUgwCIVT8x-WEAniVnlAHaE-?rs=1&pid=ImgDetMain&o=7&rm=3",
      backText: "The day we illuminated the sky with our love.",
      date: "June 10, 2023"
    },
    {
      frontImage: "https://images.unsplash.com/photo-1505322022379-7c3353ee6291?q=80&w=800&auto=format&fit=crop",
      backText: "Forever sparkling, just like the day I met you.",
      date: "October 05, 2024"
    }
  ];

  return (
    <main className="relative bg-[#0f0a1a] min-h-screen selection:bg-romantic-pink selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-romantic-pink z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Backgrounds */}
      <StarsBackground />
      <FloatingParticles />

      {/* Hero Section */}
      <Hero />

      {/* Story Sections */}
      <div className="relative z-20">
        <StorySection 
          title="Our Love Story"
          description="From the moment our paths crossed, my world transformed into a vibrant anime masterpiece. Every conversation, every laugh, and every quiet moment we've shared has been a chapter in the most beautiful story ever told."
          image="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=1200&auto=format&fit=crop"
          icon={<BookHeart className="w-6 h-6" />}
        />

        <StorySection 
          title="Why You Are Special"
          description="It's not just your beauty that captivates me, but the kindness in your heart and the strength in your soul. You make the ordinary feel extraordinary, and you turn every challenge into a shared adventure."
          image="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1200&auto=format&fit=crop"
          reverse
          icon={<Stars className="w-6 h-6" />}
        />

        {/* Memory Grid */}
        <section className="py-24 px-4 max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-glow mb-4">Beautiful Memories</h2>
            <div className="flex justify-center gap-2">
              <Camera className="w-5 h-5 text-romantic-pink" />
              <p className="text-white/60">Hover to reveal the message</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {memories.map((memory, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <MemoryCard {...memory} />
              </motion.div>
            ))}
          </div>
        </section>

        <StorySection 
          title="My Promise to You"
          description="I promise to be your biggest fan, your strongest support, and your most faithful companion. I will love you through every season of life, creating a future that's even more magical than our past."
          image="data:image/webp;base64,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"
          icon={<Gift className="w-6 h-6" />}
        />

        {/* Love Letter */}
        <LoveLetter />

        {/* Final Celebration */}
        <Celebration />
      </div>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-white/5 relative z-20">
        <p className="text-white/40 flex items-center justify-center gap-2">
          Made with <Heart className="w-4 h-4 text-romantic-pink fill-romantic-pink" /> for my beautiful wife
        </p>
      </footer>
    </main>
  );
}
