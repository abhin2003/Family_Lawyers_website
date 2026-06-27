"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Scale, BookOpen, Users, Landmark, ChevronRight, Shield, Award, Clock } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Premium Law Firm Office"
            fill
            className="object-cover"
            priority
          />
          {/* Dark Overlay using primary dark */}
          <div className="absolute inset-0 bg-foreground/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground via-transparent to-transparent opacity-80" />
        </div>

        <div className="container relative z-10 mx-auto px-6 lg:px-12 pt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.h1 
              variants={fadeUp}
              className="font-serif text-4xl md:text-6xl lg:text-7xl text-background font-semibold leading-tight tracking-wide mb-6"
            >
              Three Generations of <br className="hidden md:block" /> Trusted Legal Excellence.
            </motion.h1>
            <motion.p 
              variants={fadeUp}
              className="text-lg md:text-xl text-background/80 font-light max-w-2xl mb-10 leading-relaxed"
            >
              Providing practical, ethical, and result-oriented legal representation across Kerala with decades of courtroom experience and modern legal expertise.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="bg-accent text-background px-8 py-4 rounded-sm text-sm font-medium tracking-wide hover:bg-background hover:text-foreground transition-all duration-300 text-center uppercase"
              >
                Schedule Consultation
              </Link>
              <Link
                href="/about"
                className="border border-background/30 text-background px-8 py-4 rounded-sm text-sm font-medium tracking-wide hover:bg-background/10 transition-all duration-300 text-center uppercase backdrop-blur-sm"
              >
                Discover Our Heritage
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background relative z-20 -mt-10">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: "40+", label: "Years of Experience" },
              { value: "3", label: "Generations" },
              { value: "15+", label: "Practice Areas" },
              { value: "All", label: "Courts Represented" },
            ].map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="flex flex-col items-center md:items-start text-center md:text-left border-l-0 md:border-l border-foreground/10 md:pl-8 first:border-0"
              >
                <h3 className="font-serif text-4xl md:text-5xl text-foreground font-semibold mb-2">{stat.value}</h3>
                <p className="text-sm font-medium text-foreground/60 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} className="flex items-center gap-4 mb-6">
                <div className="h-[1px] w-12 bg-accent" />
                <span className="text-accent uppercase tracking-widest text-sm font-semibold">Our Philosophy</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-serif text-4xl md:text-5xl font-semibold leading-tight mb-8">
                A Legacy of Trust, <br /> An Ethos of Excellence.
              </motion.h2>
              <motion.p variants={fadeUp} className="text-background/70 font-light leading-relaxed mb-8 text-lg">
                We believe that true legal excellence requires more than just knowledge of the law—it demands a deep understanding of our clients' unique situations, unwavering ethical standards, and a commitment to personalized representation.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link href="/about" className="inline-flex items-center gap-2 text-background hover:text-accent transition-colors pb-1 border-b border-background/20 hover:border-accent">
                  Learn about our values <ChevronRight size={16} />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid sm:grid-cols-2 gap-8"
            >
              {[
                { icon: Shield, title: "Ethical Representation", desc: "Upholding the highest standards of professional integrity in every case." },
                { icon: Award, title: "Decades of Expertise", desc: "A family tradition of courtroom experience across multiple jurisdictions." },
                { icon: Users, title: "Client-First Approach", desc: "Transparent communication and personalized legal strategies for your peace of mind." },
                { icon: Scale, title: "Research-Driven", desc: "Modern legal research methods combined with practical insights." },
              ].map((feature, idx) => (
                <motion.div key={idx} variants={fadeUp} className="bg-background/5 p-8 rounded-sm hover:bg-background/10 transition-colors">
                  <feature.icon className="text-accent mb-6" size={32} strokeWidth={1.5} />
                  <h4 className="font-serif text-xl font-medium mb-3">{feature.title}</h4>
                  <p className="text-sm text-background/60 leading-relaxed font-light">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
