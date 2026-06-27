"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";

const faqs = [
  {
    category: "Family Law",
    question: "What is the procedure for mutual consent divorce in Kerala?",
    answer: "Mutual consent divorce requires both parties to file a joint petition. After filing, there is a mandatory 6-month cooling-off period, although the Supreme Court has ruled this can be waived in exceptional circumstances. Our advocates can guide you through the documentation and court procedures to ensure a smooth resolution."
  },
  {
    category: "Family Law",
    question: "How is child custody determined?",
    answer: "Courts in India determine child custody based strictly on the 'welfare of the child' principle. Factors include the child's age, emotional ties, educational needs, and the financial/moral stability of the parents."
  },
  {
    category: "Property",
    question: "What documents are required for title verification before buying property?",
    answer: "Key documents include the original title deed, prior deeds (tracing back at least 30 years), encumbrance certificate, possession certificate, latest tax receipts, and approved building plans (if applicable)."
  },
  {
    category: "Civil Litigation",
    question: "How long does a typical civil suit take to resolve?",
    answer: "The duration of a civil suit can vary significantly depending on the complexity of the case, the court's backlog, and the cooperation of all parties. While some cases resolve in a year or two, others may take longer. We focus on efficient resolution and alternative dispute resolution where possible."
  },
  {
    category: "NRI",
    question: "Do I need to be physically present in India to file a property dispute case?",
    answer: "No, NRIs do not always need to be physically present. You can grant a Specific Power of Attorney to a trusted relative or representative in India to file and manage the case on your behalf. We assist NRIs with seamless legal representation through video conferencing and authorized representatives."
  },
  {
    category: "Corporate",
    question: "What is the difference between arbitration and litigation?",
    answer: "Litigation involves resolving a dispute in a public court of law, which can be time-consuming and public. Arbitration is an alternative dispute resolution method where a neutral third party (arbitrator) makes a binding decision outside of court, offering faster resolution and confidentiality."
  }
];

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredFaqs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen pt-[104px]">
      <section className="bg-foreground text-background py-20 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12 text-center max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl font-semibold mb-6"
          >
            Frequently Asked Questions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-background/80 font-light leading-relaxed mb-10"
          >
            Clear, professional answers to common legal inquiries. For specific advice regarding your situation, please schedule a consultation.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative max-w-xl mx-auto"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50" size={20} />
            <input 
              type="text" 
              placeholder="Search questions, keywords, or categories..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-sm bg-background text-foreground border-none outline-none focus:ring-2 focus:ring-accent transition-all"
            />
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
          <div className="space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border border-foreground/10 rounded-sm overflow-hidden bg-background"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-foreground/5 transition-colors"
                  >
                    <div>
                      <span className="text-xs font-semibold tracking-widest uppercase text-accent mb-2 block">{faq.category}</span>
                      <h3 className="font-serif text-xl font-medium text-foreground pr-8">{faq.question}</h3>
                    </div>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 text-foreground/50"
                    >
                      <ChevronDown size={24} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="p-6 pt-0 text-foreground/70 font-light leading-relaxed border-t border-foreground/5">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-12 text-foreground/60">
                <p className="text-lg">No FAQs found matching your search.</p>
                <button 
                  onClick={() => setSearchTerm("")}
                  className="text-accent underline mt-2"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
