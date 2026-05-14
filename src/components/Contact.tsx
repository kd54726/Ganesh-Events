import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-[1px] w-6 bg-secondary"></div>
              <span className="text-secondary font-bold tracking-[0.3em] uppercase text-[10px]">
                Get In Touch
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-primary mb-6">
              Let's Plan Your <span className="italic text-secondary">Dream Decor</span>
            </h2>
            <p className="text-dark/70 font-light text-sm md:text-base mb-12">
              Whether you have a clear vision or need inspiration, we're here to help. 
              Fill out the form or reach out directly, and our team will get back to you shortly.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-md border-b-4 border-b-secondary/50">
                <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-full text-champagne shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary text-xl mb-1">Call Us</h4>
                  <p className="text-dark/70 font-light text-sm">+91 98765 43210</p>
                  <p className="text-dark/70 font-light text-sm">+91 98765 43211</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-md border-b-4 border-b-secondary/50">
                <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-full text-champagne shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary text-xl mb-1">Email Us</h4>
                  <p className="text-dark/70 font-light text-sm">hello@ganeshevents.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-md border-b-4 border-b-secondary/50">
                <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-full text-champagne shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-primary text-xl mb-1">Visit Us</h4>
                  <p className="text-dark/70 font-light text-sm leading-relaxed">
                    123 Celebration Avenue,<br />
                    Andheri West, Mumbai, 400053<br />
                    Maharashtra, India
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-arch rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden text-cream"
          >
            <div className="floral-pattern"></div>
            
            <div className="relative z-10 w-full">
              <h3 className="text-3xl font-serif mb-8 text-cream italic text-center">Inquire Now</h3>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-secondary mb-2">First Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-cream focus:bg-white border-2 border-secondary/30 rounded-lg px-4 py-3 text-dark placeholder-dark/30 focus:outline-none focus:border-secondary transition-colors"
                      placeholder="Rahul" 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-secondary mb-2">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-cream focus:bg-white border-2 border-secondary/30 rounded-lg px-4 py-3 text-dark placeholder-dark/30 focus:outline-none focus:border-secondary transition-colors"
                      placeholder="Sharma" 
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-secondary mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full bg-cream focus:bg-white border-2 border-secondary/30 rounded-lg px-4 py-3 text-dark placeholder-dark/30 focus:outline-none focus:border-secondary transition-colors"
                    placeholder="+91" 
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-secondary mb-2">Event Type</label>
                  <select className="w-full bg-cream focus:bg-white border-2 border-secondary/30 rounded-lg px-4 py-3 text-dark focus:outline-none focus:border-secondary transition-colors appearance-none">
                    <option value="">Select Event Type</option>
                    <option value="wedding">Wedding / Reception</option>
                    <option value="haldi">Haldi / Mehendi</option>
                    <option value="baby">Baby Shower</option>
                    <option value="stage">Stage Customization</option>
                    <option value="other">Other Event</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-secondary mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-cream focus:bg-white border-2 border-secondary/30 rounded-lg px-4 py-3 text-dark placeholder-dark/30 focus:outline-none focus:border-secondary transition-colors resize-none"
                    placeholder="Tell us about your event, expected date, and vision..." 
                  />
                </div>

                <button 
                  className="w-full flex items-center justify-center gap-2 bg-secondary text-primary font-bold text-xs uppercase tracking-widest py-4 rounded-lg hover:brightness-110 shadow-lg transition-all duration-300"
                >
                  <span>Submit Inquiry</span>
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
