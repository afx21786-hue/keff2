import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/hero_background_with_kerala_elements.png";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-primary">
      {/* Background Image with Parallax-like effect */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Kerala Economic Forum Hero" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-20 w-64 h-64 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-gold text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            Reimagining Kerala's Startup Ecosystem
          </div>

          <h1 className="font-display font-bold text-5xl md:text-7xl leading-[1.1] text-white">
            Where Ideas <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-teal-300">Grow.</span><br />
            Where Founders <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">Rise.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">
            A unique, premium platform connecting the next generation of entrepreneurs with mentors, investors, and a community that believes in the power of Kerala's youth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/membership">
              <Button size="lg" className="bg-gold hover:bg-gold/90 text-primary font-bold text-base h-14 px-8 shadow-lg shadow-gold/20">
                Join the Forum
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/programs">
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 h-14 px-8 backdrop-blur-sm">
                Explore Programs
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Visual / Cards Carousel (Simplified for MVP as a static composition) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          {/* Floating Cards Composition */}
          <div className="relative w-full h-[600px]">
            {/* Main Card */}
            <div className="absolute top-10 right-10 w-80 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group hover:-translate-y-2 transition-transform duration-500">
              <img 
                src="/attached_assets/generated_images/startup_workshop_in_kerala.png" 
                alt="Startup Workshop" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-accent text-sm font-bold uppercase tracking-wider">Latest Event</span>
                <h3 className="text-white font-display font-bold text-xl mt-1">Founder's Conclave '25</h3>
              </div>
            </div>

            {/* Secondary Card */}
            <div className="absolute bottom-20 left-10 w-72 aspect-square rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-6 shadow-xl hover:-translate-y-2 transition-transform duration-500 delay-100">
              <div className="h-full flex flex-col justify-between">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
                  <PlayCircle size={24} />
                </div>
                <div>
                  <div className="text-4xl font-display font-bold text-white mb-1">500+</div>
                  <div className="text-white/70 text-sm">Startups Incubated</div>
                </div>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[70%] bg-accent rounded-full" />
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-1/2 left-0 w-16 h-16 bg-gold rounded-2xl shadow-lg flex items-center justify-center transform -rotate-12 hover:rotate-0 transition-transform duration-300">
              <span className="text-3xl">🚀</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
