import { notFound } from "next/navigation";
import Link from "next/link";
import { practiceAreas } from "@/data";
import { ArrowLeft, CheckCircle2, PhoneCall } from "lucide-react";

// For static generation
export function generateStaticParams() {
  return practiceAreas.map((area) => ({
    slug: area.id,
  }));
}

export default async function PracticeAreaDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = practiceAreas.find((a) => a.id === slug);

  if (!area) {
    notFound();
  }

  const Icon = area.icon;

  return (
    <div className="flex flex-col min-h-screen pt-[104px]">
      <section className="bg-foreground text-background py-20 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <Link href="/practice-areas" className="inline-flex items-center gap-2 text-background/60 hover:text-accent transition-colors mb-12 text-sm font-medium tracking-widest uppercase">
            <ArrowLeft size={16} /> Back to Practice Areas
          </Link>
          <div className="flex items-center gap-6 mb-8">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
              <Icon className="text-accent" size={32} strokeWidth={1.5} />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold">{area.title}</h1>
          </div>
          <p className="text-xl text-background/80 font-light leading-relaxed">
            {area.description}
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="prose prose-lg prose-neutral max-w-none text-foreground/80 font-light leading-relaxed">
            <h2 className="font-serif text-3xl font-semibold text-foreground mb-6">Expertise & Representation</h2>
            <p className="mb-8">
              At Family Lawyers, our {area.title.toLowerCase()} practice is rooted in a deep understanding of the legal landscape in Kerala. We approach every case with meticulous preparation, strategic foresight, and an unwavering commitment to our clients' best interests.
            </p>
            
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">Our Approach</h3>
            <p className="mb-8">
              Whether you are facing complex litigation or seeking preventative legal counsel, our senior advocates provide practical, ethical, and result-oriented guidance. We pride ourselves on transparent communication, ensuring you are fully informed at every stage of the legal process.
            </p>

            <div className="bg-foreground/5 p-8 rounded-sm my-12 border-l-4 border-accent">
              <h4 className="font-serif text-xl font-medium text-foreground mb-4 flex items-center gap-3">
                <CheckCircle2 className="text-accent" size={24} /> 
                Why Choose Family Lawyers for {area.title}?
              </h4>
              <ul className="space-y-3 mb-0">
                <li>Decades of specialized courtroom experience in this specific area of law.</li>
                <li>A dedicated team of research-driven advocates.</li>
                <li>Ethical representation focused on practical, long-term solutions.</li>
                <li>Direct access to senior partners for personalized attention.</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-16 border-t border-foreground/10 text-center">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">Need Legal Assistance in {area.title}?</h3>
            <Link 
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-foreground text-background px-8 py-4 rounded-sm text-sm font-medium tracking-widest uppercase hover:bg-accent transition-colors"
            >
              <PhoneCall size={18} /> Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
