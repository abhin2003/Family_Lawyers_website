import { notFound } from "next/navigation";
import Link from "next/link";
import { advocates } from "@/data";
import { ArrowLeft, Download, Mail, GraduationCap, Landmark, BookOpen } from "lucide-react";

export function generateStaticParams() {
  return advocates.map((adv) => ({
    slug: adv.id,
  }));
}

export default async function AdvocateProfile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const advocate = advocates.find((a) => a.id === slug);

  if (!advocate) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen pt-[104px]">
      <section className="bg-background py-16 lg:py-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
          <Link href="/advocates" className="inline-flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors mb-12 text-sm font-medium tracking-widest uppercase">
            <ArrowLeft size={16} /> Back to Team
          </Link>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Portrait */}
            <div className="w-full lg:w-1/3">
              <div className="relative aspect-[3/4] bg-foreground/5 rounded-sm overflow-hidden mb-6 flex items-center justify-center border border-foreground/10">
                <span className="text-8xl font-serif text-foreground/20 font-bold">{advocate.imagePlaceholder}</span>
              </div>
              
              <div className="flex flex-col gap-3">
                <button className="flex items-center justify-center gap-2 w-full py-3 border border-foreground/20 text-foreground hover:bg-foreground hover:text-background transition-colors rounded-sm text-sm font-medium uppercase tracking-widest">
                  <Download size={16} /> Download Profile
                </button>
                <Link href="/contact" className="flex items-center justify-center gap-2 w-full py-3 bg-accent text-background hover:bg-foreground transition-colors rounded-sm text-sm font-medium uppercase tracking-widest">
                  <Mail size={16} /> Contact Advocate
                </Link>
              </div>
            </div>

            {/* Content */}
            <div className="w-full lg:w-2/3">
              <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-2">
                {advocate.name}
              </h1>
              <p className="text-accent font-semibold tracking-widest uppercase mb-8">
                {advocate.designation}
              </p>

              <div className="prose prose-lg prose-neutral max-w-none text-foreground/80 font-light leading-relaxed">
                <p className="text-xl mb-12 text-foreground/90">
                  {advocate.bio}
                </p>

                <div className="grid sm:grid-cols-2 gap-12 mb-12">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
                      <GraduationCap className="text-accent" size={24} /> Education
                    </h3>
                    <ul className="space-y-2 list-none pl-0">
                      <li>LL.M., Government Law College, Ernakulam</li>
                      <li>LL.B., Kerala Law Academy</li>
                      <li>B.A. Political Science</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Landmark className="text-accent" size={24} /> Admissions
                    </h3>
                    <ul className="space-y-2 list-none pl-0">
                      <li>Bar Council of Kerala</li>
                      <li>High Court of Kerala</li>
                      <li>Supreme Court of India (AOR)</li>
                    </ul>
                  </div>
                </div>

                <div className="mb-12">
                  <h3 className="font-serif text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
                    <BookOpen className="text-accent" size={24} /> Practice Areas
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {advocate.focus.split(", ").map((area, idx) => (
                      <span key={idx} className="px-4 py-2 bg-foreground/5 text-foreground rounded-sm text-sm font-medium">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
