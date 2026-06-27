"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { articles } from "@/data";

export default function ArticlesPage() {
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
            Legal Insights
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-foreground/70 font-light leading-relaxed"
          >
            Expert analysis, legal updates, and practical guidance from our senior advocates.
          </motion.p>
        </div>
      </section>

      <section className="pb-24 lg:pb-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-10">
            {articles.map((article, index) => (
              <motion.article 
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group border border-foreground/10 rounded-sm overflow-hidden bg-foreground/5 hover:bg-foreground hover:text-background transition-all duration-500 flex flex-col"
              >
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold tracking-widest uppercase text-accent">{article.category}</span>
                    <span className="text-xs font-light opacity-60 flex items-center gap-1"><Clock size={12}/> {article.readTime}</span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold mb-4 leading-snug">
                    <Link href={`/articles/${article.slug}`} className="hover:text-accent transition-colors">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="font-light text-sm opacity-80 leading-relaxed mb-8 flex-grow">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-current/10 mt-auto">
                    <div className="text-xs">
                      <span className="font-medium block">{article.author}</span>
                      <span className="font-light opacity-60 flex items-center gap-1 mt-1"><Calendar size={12}/> {article.date}</span>
                    </div>
                    <Link href={`/articles/${article.slug}`} className="w-10 h-10 rounded-full bg-accent text-background flex items-center justify-center group-hover:bg-background group-hover:text-accent transition-colors">
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
