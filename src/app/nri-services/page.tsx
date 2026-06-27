"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Globe, ShieldCheck, Home, Users, FileText, Video } from "lucide-react";

export default function NRIServicesPage() {
  return (
    <div className="flex flex-col min-h-screen pt-[104px]">
      {/* Header */}
      <section className="bg-foreground text-background py-20 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12 text-center max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Globe className="text-accent" size={32} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold mb-6"
          >
            NRI Legal Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-background/80 font-light leading-relaxed mb-10"
          >
            Seamless, transparent, and highly effective legal representation for Non-Resident Indians facing legal matters in Kerala.
          </motion.p>
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="inline-flex bg-accent text-background px-8 py-4 rounded-sm text-sm font-medium tracking-widest hover:bg-background hover:text-foreground transition-all duration-300 uppercase"
            >
              Book Online Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-background border-b border-foreground/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-6">Bridging the Distance</h2>
          <p className="text-foreground/80 font-light leading-relaxed text-lg">
            Managing legal issues in India while residing abroad can be stressful, time-consuming, and complex. At Family Lawyers, we eliminate the need for your constant physical presence by providing dedicated NRI legal services. Through precise communication, virtual consultations, and authorized representation via Power of Attorney, we safeguard your interests in Kerala while you remain anywhere in the world.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Home,
                title: "Property Disputes",
                desc: "Resolution of illegal occupation, forged deeds, partition suits, and boundary disputes."
              },
              {
                icon: ShieldCheck,
                title: "Property Management",
                desc: "Title verification, drafting of sale deeds, lease agreements, and ensuring secure property transactions."
              },
              {
                icon: FileText,
                title: "Power of Attorney",
                desc: "Drafting, attestation, and execution of Specific or General Power of Attorney."
              },
              {
                icon: Users,
                title: "Family & Matrimonial",
                desc: "Divorce proceedings, child custody, and mutual consent divorce for NRI couples."
              },
              {
                icon: Globe,
                title: "Succession & Wills",
                desc: "Probate of Wills, Succession Certificates, and drafting of secure testamentary documents."
              },
              {
                icon: Video,
                title: "Online Consultations",
                desc: "Secure video conferencing for real-time updates and strategic discussions."
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-foreground/5 p-8 border-t-2 border-accent hover:bg-foreground hover:text-background transition-all duration-300 group"
              >
                <service.icon className="text-accent mb-6 group-hover:text-background transition-colors" size={36} strokeWidth={1.5} />
                <h3 className="font-serif text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="font-light text-sm leading-relaxed opacity-80">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
