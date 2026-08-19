"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const timelineEvents = [
  {
    year: "1999",
    title: "The Solitary Journey",
    description: "What began as the solitary journey and struggle of a single lawyer, Adv. K Jaisankar @ Saji K Cheraman, gradually grew into a strong and enduring institution."
  },
  {
    year: "2004",
    title: "Firm Established",
    description: "Advocate Shisha K. M. joined the legal profession, adding strength and support to the vision, marking the establishment of the firm."
  },
  {
    year: "2008",
    title: "Family Lawyers Chamber",
    description: "The Family Lawyers Chamber was established, marking a significant milestone in the firm's growth."
  },
  {
    year: "2024",
    title: "The Next Generation",
    description: "After two decades of dedicated practice, the elder son, Advocate Gautham Cheraman, was enrolled as an advocate."
  },
  {
    year: "2026",
    title: "Continuing the Legacy",
    description: "The younger son, Advocate Siddharth Cheraman, entered the legal profession. Today, the firm handles cases across Kerala, built on years of commitment and professional excellence."
  }
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[104px]">
      {/* Header Section */}
      <section className="bg-foreground text-background py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          {/* Subtle background texture or shape can go here */}
        </div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold mb-6"
          >
            Our Heritage & Vision
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-lg md:text-xl text-background/80 font-light leading-relaxed"
          >
            A family's unwavering commitment to justice, ethical representation, and exceptional client service in Kerala.
          </motion.p>
        </div>
      </section>

      {/* Legacy & Values */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl text-foreground font-semibold mb-6">A Family Legacy in Law</h2>
              <div className="space-y-6 text-foreground/80 font-light leading-relaxed">
                <p>
                  At Family Lawyers, law is not just a profession; it is a family tradition spanning nearly three decades. Our legacy was built on the fundamental belief that every client deserves dedicated, transparent, and highly personalized legal counsel.
                </p>
                <p>
                  What started as a one-person endeavor has evolved into a prominent law firm handling cases across the State of Kerala, built on years of commitment, perseverance, and professional excellence. Unlike large corporate firms where clients often feel like just another case number, our family-run practice ensures that your legal matters are handled with the utmost personal attention and care by advocates who treat your problems as their own.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-background border border-foreground/10 p-8 md:p-12 shadow-xl shadow-foreground/5 rounded-sm"
            >
              <h3 className="font-serif text-2xl font-semibold mb-8 text-foreground border-b border-foreground/10 pb-4">Our Core Values</h3>
              <ul className="space-y-6">
                {[
                  "Uncompromising ethical standards in every legal proceeding.",
                  "Transparent communication regarding case prospects and fees.",
                  "Rigorous legal research and preparation for every hearing.",
                  "A personalized, client-first philosophy."
                ].map((value, idx) => (
                  <li key={idx} className="flex items-start gap-4 text-foreground/80 font-light">
                    <CheckCircle2 className="text-accent flex-shrink-0 mt-1" size={20} />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 lg:py-32 bg-foreground text-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6">The Evolution of Our Practice</h2>
            <p className="text-background/70 font-light">From a modest office in Ernakulam to a premier legal institution representing clients across Kerala and the globe.</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[1px] bg-accent/30 -translate-x-1/2"></div>
            
            <div className="space-y-16">
              {timelineEvents.map((event, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Center Dot */}
                  <div className="absolute left-[28px] md:left-1/2 top-0 w-3 h-3 bg-accent rounded-full -translate-x-1/2 md:mt-1.5 shadow-[0_0_0_4px_rgba(92,71,80,0.2)]"></div>
                  
                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block md:w-1/2"></div>
                  
                  {/* Content */}
                  <div className={`pl-16 md:pl-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="inline-block px-3 py-1 bg-accent/10 text-accent border border-accent/20 text-xs font-semibold tracking-widest rounded-sm mb-4">
                      {event.year}
                    </span>
                    <h3 className="font-serif text-2xl font-medium mb-3">{event.title}</h3>
                    <p className="text-background/70 font-light leading-relaxed">{event.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
