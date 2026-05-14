import React from 'react';
import { Instagram, Facebook, Twitter, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark pt-20 pb-10 text-cream/70 border-t-4 border-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark/50 to-dark mix-blend-overlay" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="font-serif flex flex-col text-cream mb-6">
              <span className="text-3xl font-bold leading-tight tracking-wide text-secondary">
                Ganesh
              </span>
              <span className="text-xs tracking-[0.2em] uppercase text-cream/80">Events & Decor</span>
            </div>
            <p className="text-xs font-light leading-relaxed mb-6 max-w-sm">
              Bringing luxury, tradition, and artistry to your most cherished celebrations. 
              Making every moment picture-perfect.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 border border-secondary/20 rounded-full hover:bg-secondary hover:text-primary transition-colors text-secondary">
                <Instagram size={16} />
              </a>
              <a href="#" className="p-2 border border-secondary/20 rounded-full hover:bg-secondary hover:text-primary transition-colors text-secondary">
                <Facebook size={16} />
              </a>
              <a href="#" className="p-2 border border-secondary/20 rounded-full hover:bg-secondary hover:text-primary transition-colors text-secondary">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-secondary mb-6">Quick Links</h4>
            <ul className="space-y-4 text-xs font-medium">
              <li><a href="#home" className="hover:text-secondary hover:translate-x-1 transition-transform inline-block">Home</a></li>
              <li><a href="#about" className="hover:text-secondary hover:translate-x-1 transition-transform inline-block">Our Story</a></li>
              <li><a href="#services" className="hover:text-secondary hover:translate-x-1 transition-transform inline-block">Services</a></li>
              <li><a href="#gallery" className="hover:text-secondary hover:translate-x-1 transition-transform inline-block">Portfolio</a></li>
              <li><a href="#contact" className="hover:text-secondary hover:translate-x-1 transition-transform inline-block">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-secondary mb-6">Our Services</h4>
            <ul className="space-y-4 text-xs font-medium">
              <li><a href="#services" className="hover:text-secondary hover:translate-x-1 transition-transform inline-block">Wedding Decor</a></li>
              <li><a href="#services" className="hover:text-secondary hover:translate-x-1 transition-transform inline-block">Haldi & Mehendi</a></li>
              <li><a href="#services" className="hover:text-secondary hover:translate-x-1 transition-transform inline-block">Baby Showers</a></li>
              <li><a href="#services" className="hover:text-secondary hover:translate-x-1 transition-transform inline-block">Stage Setup</a></li>
              <li><a href="#services" className="hover:text-secondary hover:translate-x-1 transition-transform inline-block">Custom Themes</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-secondary mb-6">Inspiration in your Inbox</h4>
            <p className="text-xs font-light mb-4 text-cream/60">
              Subscribe to see our latest decor inspirations and seasonal offers.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-cream/5 border border-secondary/20 rounded-l-lg px-4 py-3 text-xs w-full focus:outline-none focus:border-secondary text-cream"
              />
              <button className="bg-secondary text-primary px-4 py-3 font-bold text-xs uppercase tracking-widest rounded-r-lg hover:brightness-110 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-cream/50">
          <p>© {new Date().getFullYear()} Ganesh Events. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={12} className="text-secondary" /> for beautiful celebrations.
          </p>
        </div>
      </div>
    </footer>
  );
}
