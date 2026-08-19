import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 lg:py-24">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        
        {/* Brand & About */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex flex-col font-serif text-2xl font-semibold tracking-wide">
            <span>FAMILY LAWYERS</span>
            <span className="text-[10px] tracking-widest font-sans opacity-70 uppercase font-normal">Advocates & Legal Consultants</span>
          </Link>
          <p className="text-sm opacity-80 leading-relaxed max-w-xs font-light">
            Providing practical, ethical, and result-oriented legal representation across Kerala with decades of courtroom experience.
          </p>
          <div className="flex items-center gap-4 mt-2 text-sm font-medium tracking-widest uppercase opacity-70">
            <a href="#" className="hover:opacity-100 hover:text-accent transition-all">FB</a>
            <a href="#" className="hover:opacity-100 hover:text-accent transition-all">X (TW)</a>
            <a href="#" className="hover:opacity-100 hover:text-accent transition-all">IN</a>
            <a href="#" className="hover:opacity-100 hover:text-accent transition-all">IG</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-6">
          <h4 className="font-serif text-xl font-medium tracking-wide">Quick Links</h4>
          <ul className="flex flex-col gap-3 text-sm font-light opacity-80">
            <li><Link href="/about" className="hover:text-accent transition-colors">About the Firm</Link></li>
            <li><Link href="/advocates" className="hover:text-accent transition-colors">Our Advocates</Link></li>
            <li><Link href="/articles" className="hover:text-accent transition-colors">Legal Insights</Link></li>
            <li><Link href="/faq" className="hover:text-accent transition-colors">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Practice Areas */}
        <div className="flex flex-col gap-6">
          <h4 className="font-serif text-xl font-medium tracking-wide">Practice Areas</h4>
          <ul className="flex flex-col gap-3 text-sm font-light opacity-80">
            <li><Link href="/practice-areas/family-law" className="hover:text-accent transition-colors">Family Law</Link></li>
            <li><Link href="/practice-areas/civil-litigation" className="hover:text-accent transition-colors">Civil Litigation</Link></li>
            <li><Link href="/practice-areas/property-real-estate" className="hover:text-accent transition-colors">Property & Real Estate</Link></li>
            <li><Link href="/nri-services" className="hover:text-accent transition-colors">NRI Legal Services</Link></li>
            <li><Link href="/practice-areas" className="hover:text-accent transition-colors italic">View All Areas &rarr;</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-6">
          <h4 className="font-serif text-xl font-medium tracking-wide">Contact Info</h4>
          <ul className="flex flex-col gap-4 text-sm font-light opacity-80">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <a href="https://maps.google.com/?q=6GPQ+563,+Mavelikara,+Kerala+690101" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                <span>Room No.9, First Floor, Kannayil Complex,<br />Court Jn. Mavelikara. 690101</span>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="flex-shrink-0" strokeWidth={1.5} />
              <span>+91 94474 48738, +91 94952 40803</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 flex-shrink-0" strokeWidth={1.5} />
              <span>Weekdays: 10:00 AM - 4:00 PM<br />Weekends: 10:00 AM - 2:00 PM</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="container mx-auto px-6 lg:px-12 mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light opacity-60">
        <p>&copy; {new Date().getFullYear()} Family Lawyers. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/privacy-policy" className="hover:text-background transition-colors">Privacy Policy</Link>
          <Link href="/disclaimer" className="hover:text-background transition-colors">Disclaimer</Link>
          <Link href="/terms" className="hover:text-background transition-colors">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
