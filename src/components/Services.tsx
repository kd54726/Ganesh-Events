import React from 'react';
import { motion } from 'motion/react';
import { 
  Crown, Flower2, Baby, Home, PartyPopper, 
  Palette, Tent, Sparkles 
} from 'lucide-react';

const services = [
  { id: 'wedding', icon: Crown, title: 'Wedding Decor', desc: 'Grand floral mandaps, luxurious stage setups, and majestic entrances.' },
  { id: 'haldi', icon: Palette, title: 'Haldi & Mehendi', desc: 'Vibrant yellow and pink themes with marigolds and quirky props.' },
  { id: 'baby', icon: Baby, title: 'Baby Shower', desc: 'Soft pastel setups, floral swings, and elegant backdrop designs.' },
  { id: 'stage', icon: Tent, title: 'Stage Decoration', desc: 'Cinematic viewing experiences with ambient lighting and drapes.' },
  { id: 'floral', icon: Flower2, title: 'Floral Decoration', desc: 'Exquisite fresh and artificial flower arrangements for any venue.' },
  { id: 'engagement', icon: PartyPopper, title: 'Engagement Events', desc: 'Romantic and sophisticated setups for ring ceremonies.' },
  { id: 'welcome', icon: Home, title: 'Welcome Home', desc: 'Beautiful pathway decor and doorway designs for new beginnings.' },
  { id: 'custom', icon: Sparkles, title: 'Custom Themes', desc: 'Bespoke event styling tailored exactly to your imagination.' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-primary text-cream relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23D4A373\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      <div className="mandala-bg -top-1/4 -left-10 opacity-5 mix-blend-screen scale-150"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <div className="h-[1px] w-6 bg-secondary"></div>
            <span className="text-secondary font-bold tracking-[0.3em] uppercase text-[10px]">
              Our Expertise
            </span>
            <div className="h-[1px] w-6 bg-secondary"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif mb-6 text-cream"
          >
            Crafting Your <span className="italic text-gradient">Perfect Setting</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-cream/80 font-light text-sm md:text-base max-w-2xl mx-auto"
          >
            From intimate traditional ceremonies to grand luxurious weddings, 
            we provide complete styling and decoration solutions tailored to your culture and taste.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              style={{ transition: 'background-color 300ms, border-color 300ms, box-shadow 300ms' }}
              className="group relative bg-[#4A1724]/60 border border-secondary/20 rounded-2xl p-8 hover:bg-[#5B1E2D] hover:border-secondary/40 overflow-hidden hover:shadow-xl"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 rounded-full border border-secondary/30 flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-primary transition-colors duration-300">
                  <service.icon size={20} />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3 text-cream group-hover:text-secondary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-cream/70 font-light text-xs leading-relaxed flex-grow">
                  {service.desc}
                </p>
              </div>
              
              {/* Decorative corner element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/5 border border-secondary/10 rounded-full group-hover:bg-secondary/10 transition-colors duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
