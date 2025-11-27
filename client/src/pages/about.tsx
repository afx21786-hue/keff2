import Layout from "@/components/layout";
import { motion } from "framer-motion";
import { CheckCircle, Users, Target, TrendingUp } from "lucide-react";
import heroBg from "@assets/generated_images/hero_background_with_kerala_elements.png";

const LEADERSHIP = [
  { name: "Dr. Arun Kumar", role: "Chairman", bio: "Former Innovation Secretary with 20+ years in policy making." },
  { name: "Sarah Joseph", role: "Executive Director", bio: "Serial entrepreneur and angel investor in 15+ startups." },
  { name: "Rahul Menon", role: "Head of Operations", bio: "Expert in ecosystem building and startup incubation." },
  { name: "Priya Nair", role: "Community Lead", bio: "Passionate about connecting founders with mentors." },
];

const OBJECTIVES = [
  "Foster a culture of innovation across Kerala",
  "Bridge the gap between academia and industry",
  "Provide early-stage funding support",
  "Facilitate global market access for local startups",
  "Create a network of high-quality mentors",
  "Support women entrepreneurs",
  "Promote sustainable and social impact startups",
  "Build world-class incubation infrastructure",
  "Advocate for founder-friendly policies",
  "Celebrate entrepreneurship as a career choice"
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroBg} className="w-full h-full object-cover" alt="About Background" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            Who We Are
          </motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Driving Kerala's transition into a knowledge economy through innovation and entrepreneurship.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-8 rounded-2xl bg-muted/30 border border-border">
              <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              <h2 className="text-2xl font-display font-bold text-primary mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To transform Kerala into a global hub for innovation and startups, creating a vibrant ecosystem where ideas flourish and businesses thrive.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-muted/30 border border-border">
              <div className="w-12 h-12 bg-gold/10 text-gold rounded-lg flex items-center justify-center mb-6">
                <TrendingUp size={24} />
              </div>
              <h2 className="text-2xl font-display font-bold text-primary mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To empower 10,000 founders by 2030 through comprehensive support systems, mentorship, funding access, and policy advocacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-primary">Core Objectives</h2>
            <p className="text-muted-foreground mt-2">Our roadmap to success</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {OBJECTIVES.map((obj, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-4 bg-white rounded-lg border border-border shadow-sm"
              >
                <CheckCircle className="text-accent shrink-0" size={20} />
                <span className="text-primary font-medium">{obj}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Kerala */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Why Kerala Needs KEF</h2>
              <div className="space-y-6 text-white/80 leading-relaxed">
                <p>
                  Kerala has high literacy, immense talent, and global connectivity. However, the startup ecosystem needs a cohesive platform to bridge the gap between potential and execution.
                </p>
                <p>
                  KEF serves as this bridge, connecting the fragmented pieces of the ecosystem into a unified force for economic growth. We believe that with the right support, Kerala can produce world-class unicorns.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 p-8 flex items-center justify-center text-center">
                <div>
                  <div className="text-6xl font-display font-bold text-gold mb-2">#1</div>
                  <div className="text-xl text-white">State for Human Development</div>
                  <div className="my-6 border-t border-white/20 w-20 mx-auto" />
                  <div className="text-6xl font-display font-bold text-accent mb-2">100%</div>
                  <div className="text-xl text-white">Digital Literacy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-primary">Our Leadership</h2>
            <p className="text-muted-foreground mt-2">The minds behind the mission</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {LEADERSHIP.map((leader, i) => (
              <div key={i} className="text-center group">
                <div className="w-32 h-32 mx-auto rounded-full bg-muted mb-4 overflow-hidden border-2 border-transparent group-hover:border-accent transition-colors">
                   {/* Placeholder for avatar */}
                   <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                     <Users size={40} />
                   </div>
                </div>
                <h3 className="text-lg font-bold text-primary">{leader.name}</h3>
                <div className="text-accent text-sm font-medium mb-2">{leader.role}</div>
                <p className="text-sm text-muted-foreground">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
