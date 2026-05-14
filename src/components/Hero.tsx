import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ChevronDown } from 'lucide-react';

export default function Hero() {
  // Generate random particles
  const particles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    size: Math.random() * 4 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream pt-20 pb-12">
      <div className="mandala-bg -top-20 -right-20"></div>

      {/* Content Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 mt-16">
          
          {/* Main Content Area */}
          <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start z-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex justify-center lg:justify-start mb-6"
            >
              <div className="flex items-center gap-2">
                <div className="h-[1px] w-12 bg-secondary"></div>
                <span className="text-secondary text-xs font-bold tracking-[0.3em] uppercase">
                  Premium Event Decorators
                </span>
                <div className="h-[1px] w-12 bg-secondary lg:hidden"></div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-5xl sm:text-6xl md:text-7xl font-serif text-primary leading-[1.05] mb-6 drop-shadow-sm"
            >
              Crafting <br className="hidden md:block" />
              <span className="italic text-gradient">Celebrations</span> That Feel Magical
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-6 text-sm sm:text-base text-dark/80 max-w-md font-light leading-relaxed mx-auto lg:mx-0"
            >
              Luxury wedding and event decoration experiences designed with emotion, 
              elegance, and unforgettable detail. We transform venues into sanctuaries of celebration.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#gallery"
                className="px-8 py-4 bg-primary text-cream font-bold text-xs uppercase tracking-widest rounded-full hover:brightness-110 transition-all duration-300 shadow-[0_10px_25px_rgba(91,30,45,0.3)]"
              >
                View Our Work
              </a>
              <a
                href="#contact"
                className="px-8 py-4 bg-transparent border-2 border-primary text-primary font-bold text-xs uppercase tracking-widest rounded-full hover:bg-primary/5 transition-colors duration-300"
              >
                Book Consultation
              </a>
            </motion.div>
          </div>
          
          {/* Hero Arch Graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="hidden lg:flex flex-1 w-full max-w-sm lg:max-w-md relative justify-center"
          >
            <div className="hero-arch w-full aspect-[3/4] relative flex flex-col justify-end p-8 text-center text-cream">
              <div className="floral-pattern"></div>
              <div className="glow-effect"></div>
              
              <img 
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop" 
                alt="Indian Wedding Decoration" 
                className="absolute inset-0 w-full h-full object-cover object-center opacity-40 mix-blend-overlay"
              />
              
              {/* Floating Particles in Arch */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {particles.map((p) => (
                  <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-secondary/80 blur-[1px]"
                    style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%`, boxShadow: `0 0 ${p.size}px var(--color-secondary)` }}
                    animate={{ y: [0, -50, 0], opacity: [0, 1, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "linear" }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                <span className="font-serif text-champagne text-2xl italic">Royal Mandap Series</span>
                <div className="h-[1px] w-full bg-secondary/30 my-4"></div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-secondary font-bold">Winter Collection {new Date().getFullYear()}</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-secondary text-[10px] uppercase tracking-[0.2em] font-bold">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-primary" size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
