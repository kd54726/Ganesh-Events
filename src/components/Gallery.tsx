import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn } from 'lucide-react';

const categories = ['All', 'Weddings', 'Haldi', 'Baby Shower', 'Stage Setup'];

const portfolioItems = [
  { id: 1, type: 'Weddings', image: 'https://images.unsplash.com/photo-1756190564669-215843660e93?q=80&w=1046&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Grand Royal Mandap' },
  { id: 2, type: 'Haldi', image: 'https://plus.unsplash.com/premium_photo-1661893944387-1347f1b01f59?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Vibrant Haldi Setup' },
  { id: 3, type: 'Stage Setup', image: 'https://images.unsplash.com/photo-1745573673583-a51f665ae48e?q=80&w=1634&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Elegant Reception Stage' },
  { id: 4, type: 'Weddings', image: 'https://images.unsplash.com/photo-1670529776180-60e4132ab90c?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Floral Walkway' },
  { id: 5, type: 'Baby Shower', image: 'https://images.unsplash.com/photo-1631070207723-1569b271bbc2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fFBhc3RlbCUyMEZsb3JhbCUyMFNldHVwfGVufDB8fDB8fHww', title: 'Pastel Floral Setup' },
  { id: 6, type: 'Haldi', image: 'https://images.unsplash.com/photo-1670774544351-96d2464fd873?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Marigold Delight' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.type === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-cream text-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[1px] w-6 bg-secondary"></div>
              <span className="text-secondary font-bold tracking-[0.3em] uppercase text-[10px]">
                Our Visual Story
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-primary leading-[1.1]">
              Moments of <span className="italic text-gradient">Grandeur</span>
            </h2>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 border rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-primary border-primary text-champagne shadow-[0_5px_15px_rgba(91,30,45,0.2)]' 
                    : 'bg-transparent border-secondary/30 text-primary/70 hover:border-secondary hover:text-primary hover:bg-secondary/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry/Grid Layout */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group relative rounded-t-full rounded-b-xl overflow-hidden cursor-pointer aspect-[3/4] border-2 border-secondary/20 shadow-lg hover:shadow-2xl transition-shadow duration-500 bg-cream"
                onClick={() => setSelectedImage(item.image)}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-secondary text-[10px] uppercase tracking-[0.2em] font-bold mb-2 block">
                      {item.type}
                    </span>
                    <h3 className="text-cream text-2xl font-serif font-bold italic flex items-center justify-between">
                      {item.title}
                      <div className="h-8 w-8 rounded-full border border-secondary flex items-center justify-center">
                        <ZoomIn size={16} className="text-secondary" />
                      </div>
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-cream/70 hover:text-secondary transition-colors p-3 bg-dark/50 border border-secondary/30 rounded-full"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Expanded view"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl border-4 border-secondary/20"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
