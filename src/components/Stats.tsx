import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

const Counter = ({ end, duration = 2 }: { end: number, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = (timestamp - startTime) / (duration * 1000);
        
        if (progress < 1) {
          setCount(Math.floor(end * progress));
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [end, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  const stats = [
    { value: 200, label: "Events Decorated", suffix: "+" },
    { value: 98, label: "Happy Families", suffix: "%" },
    { value: 15, label: "Award Honors", suffix: "" },
    { value: 50, label: "Custom Themes", suffix: "+" },
  ];

  return (
    <section className="py-24 bg-dark text-cream relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2640&auto=format&fit=crop')] opacity-10 bg-cover bg-center bg-fixed mix-blend-overlay" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-primary/80 to-dark" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center md:divide-x md:divide-secondary/20">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center justify-center"
            >
              <div className="h-12 w-12 bg-secondary/10 rounded-full flex items-center justify-center mb-4 border border-secondary/30">
                <div className="h-1.5 w-1.5 bg-secondary rounded-full"></div>
              </div>
              <div className="text-4xl sm:text-5xl md:text-6xl font-serif text-secondary font-bold mb-2 flex items-baseline">
                <Counter end={stat.value} />
                <span className="text-3xl md:text-5xl">{stat.suffix}</span>
              </div>
              <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-cream/70 mt-2">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
