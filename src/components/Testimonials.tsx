import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya & Rahul',
    event: 'Wedding Reception',
    text: '"Ganesh Events transformed our venue into a literal palace. The marigold layout and the lighting were exactly what we had on our Pinterest board, but better. Unforgettable experience!"',
    image: 'https://images.unsplash.com/photo-1544168190-79c15427015f?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Anjali Sharma',
    event: 'Baby Shower',
    text: '"The pastel theme they did for my baby shower was so elegant and soothing. The team is extremely professional and managed everything seamlessly before the guests arrived."',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'The Verma Family',
    event: 'Welcome Home Setup',
    text: '"We wanted a grand traditional entrance for our new home, and they delivered beautifully. The floral rangoli and doorway decorations were the talk of the neighborhood!"',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold tracking-widest uppercase text-sm mb-4 block">
            Client Love
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-primary">
            Word on the <span className="italic">Street</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-xl shadow-dark/5 relative border border-secondary/10"
            >
              <div className="absolute top-6 right-6 text-primary/10">
                <Quote size={48} />
              </div>
              
              <div className="flex gap-1 text-secondary mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={18} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-dark/80 font-light italic leading-relaxed mb-8 relative z-10">
                {t.text}
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-14 h-14 rounded-full border-2 border-secondary/50 object-cover"
                />
                <div>
                  <h4 className="font-serif font-bold text-primary text-lg">{t.name}</h4>
                  <span className="text-xs text-dark/50 uppercase tracking-wider font-medium">{t.event}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
