import React from 'react';
import { motion } from 'motion/react';
import { HeartHandshake, Sparkles, Clock } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative floral/mandala pattern hint */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 text-primary"></div>
      <div className="mandala-bg top-auto bottom-0 right-0 translate-x-1/3 translate-y-1/3 opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="mt-8 md:mt-12"
            >
              <img 
                src="https://images.unsplash.com/photo-1604017011826-d3b4c23f8914?q=80&w=1000&auto=format&fit=crop" 
                alt="Mandap Setup" 
                className="w-full h-56 md:h-80 object-cover rounded-t-full rounded-b-xl shadow-2xl border-2 border-secondary/30"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1724847665541-46d65d4a27ec?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Floral Decor" 
                className="w-full h-56 md:h-96 object-cover rounded-t-xl rounded-b-full shadow-2xl border-2 border-primary/20"
              />
            </motion.div>
            
            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 glass p-4 sm:p-6 rounded-full border border-secondary/40 shadow-2xl flex flex-col items-center justify-center aspect-square w-36 sm:w-44 z-20 backdrop-blur-md"
            >
              <div className="absolute inset-2 border border-secondary/20 rounded-full pointer-events-none"></div>
              <span className="text-4xl sm:text-5xl font-serif text-primary">10+</span>
              <span className="text-[10px] sm:text-xs text-center font-bold mt-1 uppercase tracking-widest text-primary/80">Years Exp.</span>
            </motion.div>
          </div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-[1px] w-8 bg-secondary"></div>
                <span className="text-secondary text-[10px] font-bold tracking-[0.3em] uppercase">
                  The Ganesh Legacy
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-primary mb-6 leading-[1.1]">
                Transforming <br className="hidden md:block"/>Venues into <br/><span className="italic text-gradient">Memorable Experiences</span>
              </h2>
              
              <div className="space-y-4 text-dark/80 text-sm md:text-base font-light leading-relaxed mb-8">
                <p>
                  Ganesh Events and Decorations is a family-driven creative event decoration brand. 
                  We believe that every celebration has a story, and our decor is designed to tell it 
                  beautifully.
                </p>
                <p>
                  With a harmonious blend of traditional Indian aesthetics and modern elegance, 
                  we bring dreams to life. From grand floral mandaps to intimate haldi setups, 
                  our meticulous attention to detail ensures your event feels as magical as you imagined.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  { icon: HeartHandshake, title: "Family-Driven Emotion", desc: "We design with heart, ensuring every space evokes warmth and joy." },
                  { icon: Sparkles, title: "Customized Themes", desc: "No two events are the same. Your vision defines our creation." },
                  { icon: Clock, title: "End-to-End Solutions", desc: "From conceptualization to execution, we handle everything flawlessly." }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="flex-shrink-0 mt-1 h-10 w-10 border border-secondary/30 rounded-full flex flex-col items-center justify-center text-primary bg-primary/5">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary font-serif mb-1">{item.title}</h3>
                      <p className="text-dark/70 font-light text-xs max-w-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
