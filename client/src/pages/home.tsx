import Layout from "@/components/layout";
import Hero from "@/components/hero";
import Metrics from "@/components/metrics";
import ProgramCard from "@/components/program-card";
import EventCard from "@/components/event-card";
import { SIGNATURE_PROGRAMS, UPCOMING_EVENTS, PARTNERS } from "@/lib/constants";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

// Marquee component for Partners
const Marquee = ({ children }: { children: React.ReactNode }) => (
  <div className="overflow-hidden whitespace-nowrap flex">
    <motion.div 
      className="flex gap-12 items-center pr-12"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
    >
      {children}
      {children}
    </motion.div>
  </div>
);

export default function Home() {
  return (
    <Layout>
      <Hero />
      
      {/* Quick Intro */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">
              Building Kerala's Future, <br />
              <span className="text-accent">One Startup at a Time.</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The Kerala Economic Forum (KEF) is a premier ecosystem enabler dedicated to fostering innovation, entrepreneurship, and economic growth in God's Own Country. We bridge the gap between academic potential and industrial success.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <Metrics />

      {/* Signature Programs */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-8 md:mb-12">
            <div>
              <span className="text-accent font-bold tracking-wider uppercase text-sm">What We Do</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-2">Signature Programs</h2>
            </div>
            <Link href="/programs">
              <Button variant="ghost" className="hidden md:flex text-primary hover:text-accent group">
                View All Programs <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {SIGNATURE_PROGRAMS.slice(0, 6).map((program, index) => (
              <ProgramCard key={index} {...program} delay={index * 0.1} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/programs">
              <Button variant="outline" className="w-full">View All Programs</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 md:py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-accent font-bold tracking-wider uppercase text-sm">Network & Learn</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mt-2">Upcoming Events</h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Join our workshops, summits, and meetups to connect with like-minded innovators.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {UPCOMING_EVENTS.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0">
           <img  
             src="/attached_assets/generated_images/abstract_energetic_texture.png" 
             className="w-full h-full object-cover opacity-20 mix-blend-overlay" 
             alt="Background"
           />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-16 border border-white/20 shadow-2xl text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Join a community of 500+ founders and change-makers. Access mentorship, funding, and the support you need to scale.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link href="/membership">
                <Button size="lg" className="bg-gold hover:bg-gold/90 text-primary font-bold h-12 sm:h-14 px-6 sm:px-10 text-base sm:text-lg w-full sm:w-auto">
                  Become a Member
                </Button>
              </Link>
              <Link href="/partners">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary h-12 sm:h-14 px-6 sm:px-10 text-base sm:text-lg w-full sm:w-auto">
                  Partner With Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Marquee */}
      <section className="py-16 bg-white border-t border-border">
        <div className="container mx-auto px-4 mb-8 text-center">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Trusted by Ecosystem Leaders</p>
        </div>
        <Marquee>
          {PARTNERS.map((partner, i) => (
            <span key={i} className="text-2xl font-display font-bold text-muted-foreground/50 hover:text-primary transition-colors px-8">
              {partner}
            </span>
          ))}
        </Marquee>
      </section>
    </Layout>
  );
}
