"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[104px]">
      <section className="bg-background py-20 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl font-semibold mb-6 text-foreground"
          >
            Contact & Consultation
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-foreground/70 font-light leading-relaxed"
          >
            Schedule a confidential consultation with our senior advocates. We are here to provide ethical, practical, and effective legal representation.
          </motion.p>
        </div>
      </section>

      <section className="pb-24 lg:pb-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Info */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-12"
            >
              <div>
                <h2 className="font-serif text-3xl font-semibold text-foreground mb-8">Our Office</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-foreground/5 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-accent" size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-medium mb-1">Address</h4>
                      <p className="text-foreground/70 font-light leading-relaxed">
                        Family Lawyers Chambers, 4th Floor<br />
                        MG Road, Near High Court<br />
                        Ernakulam, Kerala 682016
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-foreground/5 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="text-accent" size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-medium mb-1">Phone</h4>
                      <p className="text-foreground/70 font-light leading-relaxed">
                        +91 484 234 5678<br />
                        +91 98765 43210 (Emergencies)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-foreground/5 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="text-accent" size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-medium mb-1">Email</h4>
                      <p className="text-foreground/70 font-light leading-relaxed">
                        consult@familylawyers.com<br />
                        legal@familylawyers.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-foreground/5 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="text-accent" size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-medium mb-1">Office Hours</h4>
                      <p className="text-foreground/70 font-light leading-relaxed">
                        Monday - Friday: 9:00 AM - 6:30 PM<br />
                        Saturday: 10:00 AM - 2:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-foreground text-background rounded-sm flex items-center justify-between shadow-xl">
                <div>
                  <h4 className="font-serif text-xl font-medium mb-2">WhatsApp Support</h4>
                  <p className="text-background/70 text-sm font-light">Quick inquiries and document sharing.</p>
                </div>
                <button className="flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-sm font-medium tracking-wide hover:bg-[#1ebd5a] transition-colors">
                  <MessageCircle size={20} /> Connect
                </button>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-foreground text-background p-8 md:p-12 shadow-2xl rounded-sm"
            >
              <h2 className="font-serif text-2xl font-semibold mb-8 pb-4 border-b border-background/10">Request a Consultation</h2>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-background/80 uppercase tracking-widest">First Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 p-4 rounded-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-background" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-background/80 uppercase tracking-widest">Last Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 p-4 rounded-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-background" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-background/80 uppercase tracking-widest">Phone</label>
                    <input type="tel" className="w-full bg-white/5 border border-white/10 p-4 rounded-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-background" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-background/80 uppercase tracking-widest">Email</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 p-4 rounded-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-background" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-background/80 uppercase tracking-widest">Consultation Type</label>
                  <select className="w-full bg-white/5 border border-white/10 p-4 rounded-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-background appearance-none cursor-pointer">
                    <option className="bg-foreground text-background">In-Person Meeting</option>
                    <option className="bg-foreground text-background">Video / Online Consultation (For NRIs & Distant Clients)</option>
                    <option className="bg-foreground text-background">Phone Call</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-background/80 uppercase tracking-widest">Brief Description of Legal Matter</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 p-4 rounded-sm outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-background resize-none" required></textarea>
                </div>

                <button type="submit" className="w-full flex items-center justify-center gap-2 bg-accent text-background py-4 rounded-sm font-medium uppercase tracking-widest hover:bg-background hover:text-foreground transition-colors duration-300">
                  <Send size={18} /> Submit Request
                </button>
                <p className="text-xs text-background/50 text-center font-light mt-4">
                  Any information submitted is strictly confidential and protected by attorney-client privilege.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Google Maps Placeholder */}
      <section className="h-96 w-full bg-foreground/10 relative">
        <div className="absolute inset-0 flex items-center justify-center flex-col text-foreground/50">
          <MapPin size={48} className="mb-4 opacity-50" />
          <p className="font-serif text-xl font-medium">Interactive Map Embed Area</p>
          <p className="text-sm font-light mt-2">Family Lawyers Chambers, MG Road, Ernakulam</p>
        </div>
      </section>
    </div>
  );
}
