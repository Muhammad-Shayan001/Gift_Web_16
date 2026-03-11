import React from 'react';
import { motion } from 'motion/react';

interface StorySectionProps {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
  icon: React.ReactNode;
}

export const StorySection: React.FC<StorySectionProps> = ({ title, description, image, reverse, icon }) => {
  return (
    <section className="py-24 px-4 md:px-12 max-w-7xl mx-auto">
      <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}>
        {/* Image Container */}
        <motion.div 
          initial={{ opacity: 0, x: reverse ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-romantic-pink to-romantic-purple rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 glass aspect-[4/3]">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-romantic-purple/80 to-transparent opacity-60" />
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2 space-y-6"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl glass text-romantic-pink neon-border">
              {icon}
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-glow">{title}</h2>
          </div>
          <p className="text-lg md:text-xl text-white/70 leading-relaxed font-light">
            {description}
          </p>
          <div className="pt-4">
            <div className="h-1 w-24 bg-gradient-to-r from-romantic-pink to-transparent rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
