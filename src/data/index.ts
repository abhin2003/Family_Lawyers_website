import { 
  Users, Building2, Gavel, Home, Lightbulb, 
  Ship, ArrowRightLeft, Briefcase, Globe 
} from "lucide-react";

export const advocates = [
  {
    id: "saji-k-cheraman",
    name: "Adv. K Jaisankar @ Saji K Cheraman",
    designation: "Senior Advocate",
    experience: "27 Years",
    focus: "Criminal Defense, Bail Litigation, Civil Litigation",
    bio: "A self-made, first-generation legal professional with nearly three decades of distinguished experience across diverse areas of law. Backed by an LL.M. specialising in Constitutional and Criminal Law, he combines academic excellence with extensive courtroom experience to deliver insightful legal analysis and effective advocacy. Throughout his career, he has regularly appeared before various High Courts, representing clients in bail applications, constitutional matters, and other complex legal proceedings. His unwavering commitment to justice, strategic approach to litigation, and depth of legal knowledge have earned him the confidence of clients and peers alike.",
    education: [
      "LL.M. (Constitutional & Criminal Law), CUSAT",
      "LL.B. (3 Year), Government Law College, Ernakulam",
      "B.A. History, University of Kerala"
    ],
    admissions: [
      "Bar Council of Kerala (K/001976/1999)"
    ],
    imagePlaceholder: "S"
  },
  {
    id: "shisha-k-m",
    name: "Adv. SHISHA K M",
    designation: "Senior Advocate",
    experience: "22 Years",
    focus: "Family Law, Criminal Defense, Civil Litigation",
    bio: "A dedicated legal professional who embarked on her journey as an advocate in 2004 while embracing the responsibilities of raising two young children. Her career reflects perseverance, resilience, and an unwavering commitment to both her family and the pursuit of justice. Over the years, she has built a reputation for approaching every matter with empathy, integrity, and meticulous attention to detail. Balancing the demands of motherhood with a flourishing legal practice, she has earned the trust of clients through her compassionate counsel, practical legal insight, and steadfast advocacy, making her a dependable guide for individuals navigating challenging legal circumstances. Making her one of the best lawyers dealing in family matters in the district of Alappuzha.",
    education: [
      "BAL. LL.B. (5 Year Integrated), Government Law College, Ernakulam"
    ],
    admissions: [
      "Bar Council of Kerala (K/000148/2004)"
    ],
    imagePlaceholder: "S"
  },
  {
    id: "gautam-cheraman",
    name: "Adv. GAUTAM CHERAMAN",
    designation: "Junior Advocate",
    experience: "Enrolled 2024",
    focus: "Criminal Defense, Civil Litigation, Maritime Law, Intellectual Property",
    bio: "An Advocate and postgraduate law scholar with a dual specialisation in Maritime Law and Intellectual Property Rights, committed to delivering well-researched, practical, and client-focused legal solutions. Alongside an active litigation practice, he is pursuing an LL.M., enabling him to combine academic rigour with courtroom advocacy. His areas of interest include constitutional law, criminal law, maritime law, intellectual property law, and emerging technology law, with a particular focus on the legal and regulatory challenges posed by blockchain technology. He regularly undertakes extensive legal research, drafts pleadings and legal opinions, and appears before courts in a wide range of civil and criminal matters. By integrating contemporary legal scholarship with practical litigation experience, he strives to provide thoughtful legal analysis, effective representation, and strategic solutions tailored to each client's needs.",
    education: [
      "LL.M. (Maritime Law & IPR), CUSAT",
      "B.A. LL.B. (5 Year Integrated), Government Law College, Thiruvananthapuram"
    ],
    admissions: [
      "Bar Council of Kerala (K/000948/2024)"
    ],
    imagePlaceholder: "G"
  },
  {
    id: "sidharth-cheraman",
    name: "Adv. SIDHARTH CHERAMAN",
    designation: "Junior Advocate",
    experience: "Enrolled 2026",
    focus: "Criminal Defense, Civil Litigation, Family Law, Consumer Disputes",
    bio: "A young legal professional and graduate of the B.B.A., LL.B. programme from the School of Legal Studies, Cochin University of Science and Technology (CUSAT). During his academic journey, he demonstrated a strong interest in the evolving intersection of law, business, and technology, culminating in a research project titled \"Esports as a Career\", which examined the legal and commercial dimensions of the rapidly growing esports industry. In his final academic year (2025–2026), he served as the University Sports Captain, reflecting his leadership, discipline, and ability to work effectively under pressure. He brings to the legal profession a balanced perspective shaped by academic excellence, teamwork, and a commitment to continuous learning. As he begins his legal career, he is dedicated to providing diligent, client-focused legal assistance while continually expanding his knowledge across diverse areas of law.",
    education: [
      "B.B.A. LL.B. (5 Year Integrated), School of Legal Studies, CUSAT"
    ],
    admissions: [
      "Bar Council of Kerala"
    ],
    imagePlaceholder: "S"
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
    author: "Adv. SHISHA K M",
    date: "August 15, 2024",
    readTime: "5 min read",
    excerpt: "A comprehensive guide to the procedure, cooling-off period, and recent Supreme Court judgments regarding mutual consent divorce."
  },
  {
    slug: "property-rights-of-nris-in-india",
    title: "Property Rights of NRIs in India: A Legal Overview",
    category: "Property Law",
    author: "Adv. K Jaisankar @ Saji K Cheraman",
    date: "July 22, 2024",
    readTime: "8 min read",
    excerpt: "Navigating the complexities of property acquisition, management, and dispute resolution for Non-Resident Indians."
  },
  {
    slug: "corporate-compliance-startups",
    title: "Essential Corporate Compliance for Kerala Startups",
    category: "Corporate Law",
    author: "Adv. GAUTAM CHERAMAN",
    date: "June 10, 2024",
    readTime: "6 min read",
    excerpt: "Key legal frameworks, compliance requirements, and drafting vital contracts for emerging businesses."
  }
];
