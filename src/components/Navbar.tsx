"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Practice Areas", href: "/practice-areas" },
  { name: "Advocates", href: "/advocates" },
  { name: "Articles", href: "/articles" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-navbar-bg backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        <Link 
          href="/" 
          className={`flex flex-col font-serif text-xl md:text-2xl font-semibold tracking-wide transition-colors ${
            pathname === "/" && !isScrolled ? "text-background" : "text-foreground"
          }`}
        >
          <span>FAMILY LAWYERS</span>
          <span className="text-[10px] tracking-widest font-sans opacity-70 uppercase font-normal">Advocates & Legal Consultants</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            const isHomeTransparent = pathname === "/" && !isScrolled;
            
            let textColor = "text-foreground";
            if (isActive) {
              textColor = isHomeTransparent ? "text-background opacity-100" : "text-accent";
            } else {
              textColor = isHomeTransparent ? "text-background/80 hover:text-background" : "text-foreground hover:text-accent";
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors ${textColor}`}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className={`px-6 py-2.5 rounded-sm text-sm font-medium tracking-wide transition-colors duration-300 ${
              pathname === "/" && !isScrolled 
                ? "bg-background text-foreground hover:bg-background/90" 
                : "bg-foreground text-background hover:bg-accent"
            }`}
          >
            Book Consultation
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden p-2 transition-colors ${
            pathname === "/" && !isScrolled ? "text-background" : "text-foreground"
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-background shadow-lg border-t border-black/5"
          >
            <div className="flex flex-col py-4 px-6 gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-medium transition-colors hover:text-accent ${
                    pathname === link.href ? "text-accent" : "text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-black/10">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block text-center bg-foreground text-background px-6 py-3 rounded-sm text-sm font-medium hover:bg-accent transition-colors duration-300"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
