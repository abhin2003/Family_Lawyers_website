import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "@/data";
import { ArrowLeft, Calendar, Clock, User, Share2 } from "lucide-react";

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticleDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen pt-[104px]">
      <article className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <Link href="/articles" className="inline-flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors mb-12 text-sm font-medium tracking-widest uppercase">
            <ArrowLeft size={16} /> Back to Articles
          </Link>

          <header className="mb-12 border-b border-foreground/10 pb-12">
            <span className="text-sm font-semibold tracking-widest uppercase text-accent mb-4 block">{article.category}</span>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-8 leading-tight">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-sm font-light text-foreground/70">
              <span className="flex items-center gap-2"><User size={16} /> {article.author}</span>
              <span className="flex items-center gap-2"><Calendar size={16} /> {article.date}</span>
              <span className="flex items-center gap-2"><Clock size={16} /> {article.readTime}</span>
            </div>
          </header>

          <div className="prose prose-lg prose-neutral max-w-none text-foreground/80 font-light leading-relaxed">
            <p className="lead text-xl text-foreground mb-8">
              {article.excerpt}
            </p>
            
            <p className="mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>

            <h3 className="font-serif text-2xl font-semibold text-foreground mt-12 mb-6">Key Legal Considerations</h3>
            <p className="mb-6">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>

            <ul className="space-y-3 mb-8">
              <li>Detailed documentation and compliance checks.</li>
              <li>Understanding the jurisdictional nuances in Kerala.</li>
              <li>Strategic planning for long-term resolution.</li>
            </ul>

            <div className="bg-foreground/5 p-8 border-l-4 border-accent my-10 rounded-sm">
              <p className="font-serif text-xl italic mb-0">
                "The foundation of any successful legal strategy is thorough preparation combined with an unyielding commitment to ethical standards."
              </p>
            </div>

            <p className="mb-6">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.
            </p>
          </div>

          <footer className="mt-16 pt-8 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-sm font-medium tracking-widest uppercase text-foreground/70">
              <Share2 size={18} /> Share Article
            </div>
            <div className="flex items-center gap-4 text-sm font-medium tracking-widest uppercase opacity-70">
              <button className="hover:opacity-100 hover:text-accent transition-all">FB</button>
              <button className="hover:opacity-100 hover:text-accent transition-all">X (TW)</button>
              <button className="hover:opacity-100 hover:text-accent transition-all">IN</button>
            </div>
          </footer>
        </div>
      </article>

      {/* Newsletter */}
      <section className="bg-foreground text-background py-20">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl text-center">
          <h3 className="font-serif text-3xl font-semibold mb-4">Subscribe to Legal Insights</h3>
          <p className="text-background/70 font-light mb-8">Get the latest legal updates and expert analysis delivered directly to your inbox.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow bg-background/10 border border-background/20 rounded-sm px-6 py-4 outline-none focus:border-accent text-background"
              required
            />
            <button type="submit" className="bg-accent px-8 py-4 rounded-sm font-medium tracking-widest uppercase hover:bg-background hover:text-foreground transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
