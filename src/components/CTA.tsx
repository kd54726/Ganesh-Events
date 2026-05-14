import React from 'react';
import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-32 bg-dark flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2669&auto=format&fit=crop" 
          alt="Celebration" 
          className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-primary/95 to-dark" />
      </div>
      
      <div className="floral-pattern opacity-5 mix-blend-screen scale-150"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="h-[1px] w-6 bg-secondary"></div>
            <span className="text-secondary font-bold tracking-[0.3em] uppercase text-[10px]">
              Ready to Celebrate?
            </span>
            <div className="h-[1px] w-6 bg-secondary"></div>
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-serif text-cream mb-8 leading-[1.1] drop-shadow-md">
            Let’s Turn Your Event Into A <br className="hidden md:block"/> 
            <span className="italic text-gradient">Memory Everyone Remembers</span>
          </h2>
          <p className="text-sm md:text-lg text-cream/80 max-w-2xl mx-auto mb-10 font-light drop-shadow-md">
            Dates fill up fast during the wedding and festive seasons. 
            Reach out today to discuss your vision and secure your booking.
          </p>
          
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-secondary text-primary font-bold text-xs uppercase tracking-widest rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_10px_30px_rgba(212,163,115,0.4)] hover:shadow-[0_15px_35px_rgba(212,163,115,0.6)]"
          >
            <Calendar size={16} />
            Book Your Event
          </a>
        </motion.div>
      </div>
      
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 border border-secondary/20 rounded-full -translate-y-1/2 translate-x-1/3 blur-[2px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 border border-secondary/20 rounded-full translate-y-1/3 -translate-x-1/3 blur-[2px]" />
    </section>
  );
}
