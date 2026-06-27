"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { advocates } from "@/data";

export default function AdvocatesPage() {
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
            Our Advocates
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-foreground/70 font-light leading-relaxed"
          >
            A formidable team of legal minds, united by a family legacy of ethical representation and courtroom excellence.
          </motion.p>
        </div>
      </section>

      <section className="pb-24 lg:pb-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {advocates.map((advocate, index) => (
              <motion.div
                key={advocate.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col"
              >
                <div className="relative aspect-[3/4] mb-6 overflow-hidden bg-foreground/5 rounded-sm">
                  {/* Placeholder for professional portrait */}
                  <div className="absolute inset-0 flex items-center justify-center text-6xl font-serif text-foreground/20 font-bold">
                    {advocate.imagePlaceholder}
                  </div>
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
                </div>
                
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {advocate.name}
                </h3>
                <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">
                  {advocate.designation}
                </p>
                <div className="text-sm text-foreground/60 mb-6 flex flex-col gap-1">
                  <span><strong>Experience:</strong> {advocate.experience}</span>
                  <span><strong>Focus:</strong> {advocate.focus}</span>
                </div>
                
                <Link 
                  href={`/advocates/${advocate.id}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors uppercase tracking-widest mt-auto border-b border-foreground/20 hover:border-accent pb-1 self-start"
                >
                  View Profile <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
