import { Link, useLocation } from "wouter";
import { NAV_LINKS } from "@/lib/constants";
import { Menu, X, ArrowRight, Instagram, Twitter, Linkedin, Facebook } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground overflow-x-hidden">
      {/* Header */}
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
          scrolled ? "bg-background/80 backdrop-blur-md shadow-sm border-border/40 py-3" : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-display font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
              K
            </div>
            <div className="flex flex-col justify-center text-left">
              <span className="font-display font-bold text-lg md:text-xl leading-none text-primary tracking-tight whitespace-nowrap">
                Kerala Economic Forum
              </span>
              <span className="text-[10px] font-medium text-muted-foreground tracking-wider uppercase mt-1">
                Where Ideas Grow
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors relative group cursor-pointer",
                  location === link.href 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {link.name}
                {location === link.href && (
                  <motion.div 
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link href="/membership">
              <Button 
                variant="default" 
                size="sm" 
                className="hidden md:flex bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/20"
              >
                Join the Forum
              </Button>
            </Link>
            
            <button 
              className="lg:hidden p-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background pt-24 px-6 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className="text-2xl font-display font-bold text-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 border-t border-border">
                <Link href="/membership">
                  <Button className="w-full h-12 text-lg" size="lg">Join the Forum</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 pt-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white pt-16 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
           <div className="absolute -top-[50%] -left-[20%] w-[80%] h-[80%] rounded-full bg-accent blur-[100px]" />
           <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] rounded-full bg-gold blur-[100px]" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white rounded-md flex items-center justify-center text-primary font-display font-bold shadow-lg">
                  K
                </div>
                <span className="font-display font-bold text-xl">Kerala Economic Forum</span>
              </div>
              <p className="text-white/70 max-w-xs">
                Empowering the next generation of Kerala's entrepreneurs through mentorship, funding, and community.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><Link href="/about" className="text-white/70 hover:text-gold transition-colors cursor-pointer">About Us</Link></li>
                <li><Link href="/programs" className="text-white/70 hover:text-gold transition-colors cursor-pointer">Programs</Link></li>
                <li><Link href="/events" className="text-white/70 hover:text-gold transition-colors cursor-pointer">Events</Link></li>
                <li><Link href="/resources" className="text-white/70 hover:text-gold transition-colors cursor-pointer">Resources</Link></li>
                <li><Link href="/contact" className="text-white/70 hover:text-gold transition-colors cursor-pointer">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-lg mb-6">Legal</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-white/70 hover:text-gold transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-white/70 hover:text-gold transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-white/70 hover:text-gold transition-colors">Code of Conduct</a></li>
                <li><a href="#" className="text-white/70 hover:text-gold transition-colors">Accessibility</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-lg mb-6">Contact</h4>
              <ul className="space-y-3 text-white/70">
                <li>Kerala Economic Forum HQ</li>
                <li>Technopark Phase 3</li>
                <li>Trivandrum, Kerala, India</li>
                <li className="pt-2 text-white font-medium">hello@keralaforum.org</li>
                <li>+91 471 2700XXX</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/50">
              © 2025 Kerala Economic Forum. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-white/50">
              <span>Designed for Impact</span>
              <span className="w-1 h-1 rounded-full bg-gold" />
              <span>Built on Replit</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
