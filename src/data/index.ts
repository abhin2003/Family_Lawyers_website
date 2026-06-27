import { 
  Users, Building2, Gavel, Home, Lightbulb, 
  Ship, ArrowRightLeft, Briefcase, Globe 
} from "lucide-react";

export const advocates = [
  {
    id: "kr-menon",
    name: "Adv. K. R. Menon",
    designation: "Founder & Senior Partner",
    experience: "45+ Years",
    focus: "Civil Litigation, Property Law",
    bio: "The visionary founder of Family Lawyers. With over four decades of courtroom experience, Adv. K. R. Menon is widely regarded as one of Kerala's foremost experts in civil and property disputes.",
    imagePlaceholder: "K"
  },
  {
    id: "sk-menon",
    name: "Adv. S. K. Menon",
    designation: "Managing Partner",
    experience: "25+ Years",
    focus: "Corporate Law, Family Law",
    bio: "Leading the firm's expansion into corporate and complex family disputes, Adv. S. K. Menon combines aggressive representation in court with strategic dispute resolution.",
    imagePlaceholder: "S"
  },
  {
    id: "arathi-menon",
    name: "Adv. Arathi Menon",
    designation: "Partner",
    experience: "12+ Years",
    focus: "Intellectual Property, NRI Services",
    bio: "Representing the third generation, Adv. Arathi brings a modern, research-driven approach to intellectual property disputes and cross-border NRI legal matters.",
    imagePlaceholder: "A"
  }
];

export const practiceAreas = [
  {
    id: "family-law",
    title: "Family Law",
    icon: Users,
    description: "Compassionate legal counsel for divorce, child custody, alimony, and domestic disputes."
  },
  {
    id: "civil-litigation",
    title: "Civil Litigation",
    icon: Gavel,
    description: "Expert representation in contractual disputes, tort claims, and civil rights matters."
  },
  {
    id: "property-real-estate",
    title: "Property & Real Estate",
    icon: Home,
    description: "Title verification, drafting deeds, and handling complex property disputes."
  },
  {
    id: "corporate-law",
    title: "Corporate Law",
    icon: Building2,
    description: "Legal structuring, compliance, mergers, acquisitions, and commercial contracts."
  },
  {
    id: "nri-legal-services",
    title: "NRI Legal Services",
    icon: Globe,
    description: "Dedicated services for overseas Indians regarding property management and family disputes."
  },
  {
    id: "criminal-law",
    title: "Criminal Law",
    icon: Briefcase,
    description: "Ethical defense and representation in trials, bail applications, and appeals."
  },
  {
    id: "arbitration-mediation",
    title: "Arbitration & Mediation",
    icon: ArrowRightLeft,
    description: "Alternative dispute resolution strategies to resolve conflicts outside the courtroom."
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    icon: Lightbulb,
    description: "Protecting trademarks, copyrights, and patents from infringement."
  },
  {
    id: "maritime-law",
    title: "Maritime Law",
    icon: Ship,
    description: "Admiralty matters, shipping disputes, cargo claims, and marine insurance."
  }
];

export const articles = [
  {
    slug: "understanding-mutual-consent-divorce",
    title: "Understanding Mutual Consent Divorce in Kerala",
    category: "Family Law",
    author: "Adv. S. K. Menon",
    date: "August 15, 2024",
    readTime: "5 min read",
    excerpt: "A comprehensive guide to the procedure, cooling-off period, and recent Supreme Court judgments regarding mutual consent divorce."
  },
  {
    slug: "property-rights-of-nris-in-india",
    title: "Property Rights of NRIs in India: A Legal Overview",
    category: "Property Law",
    author: "Adv. Arathi Menon",
    date: "July 22, 2024",
    readTime: "8 min read",
    excerpt: "Navigating the complexities of property acquisition, management, and dispute resolution for Non-Resident Indians."
  },
  {
    slug: "corporate-compliance-startups",
    title: "Essential Corporate Compliance for Kerala Startups",
    category: "Corporate Law",
    author: "Adv. S. K. Menon",
    date: "June 10, 2024",
    readTime: "6 min read",
    excerpt: "Key legal frameworks, compliance requirements, and drafting vital contracts for emerging businesses."
  }
];
