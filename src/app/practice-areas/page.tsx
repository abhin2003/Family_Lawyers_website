"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { practiceAreas } from "@/data";

export default function PracticeAreasPage() {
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
            Areas of Practice
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-foreground/70 font-light leading-relaxed"
          >
            Comprehensive legal solutions delivered with precision, ethical integrity, and decades of courtroom experience across Kerala.
          </motion.p>
        </div>
      </section>

      <section className="pb-24 lg:pb-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) => (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-foreground text-background p-8 rounded-sm hover:-translate-y-2 transition-all duration-300 shadow-xl shadow-foreground/5 flex flex-col h-full overflow-hidden"
              >
                {/* Subtle background glow effect on hover */}
                <div className="absolute top-0 right-0 -mt-16 -mr-16 w-32 h-32 bg-accent/20 rounded-full blur-3xl group-hover:bg-accent/40 transition-colors duration-500"></div>
                
                <area.icon className="text-accent mb-6 relative z-10" size={40} strokeWidth={1} />
                <h3 className="font-serif text-2xl font-semibold mb-4 relative z-10">{area.title}</h3>
                <p className="text-background/70 font-light text-sm leading-relaxed flex-grow relative z-10 mb-8">
                  {area.description}
                </p>
                <Link 
                  href={`/practice-areas/${area.id}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-background transition-colors uppercase tracking-widest relative z-10 mt-auto"
                >
                  Learn More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
