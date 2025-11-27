import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import campusImg from "@assets/generated_images/campus_initiative_scene.png";

export default function Campus() {
  return (
    <Layout>
      <section className="relative py-32 bg-primary overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img src={campusImg} className="w-full h-full object-cover opacity-30" alt="Campus" />
           <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
           <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Next Gen</span>
           <h1 className="text-4xl md:text-7xl font-display font-bold text-white mb-6">Campus Initiatives</h1>
           <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
             Igniting the entrepreneurial spirit in colleges across Kerala.
           </p>
           <Button size="lg" className="bg-accent text-white hover:bg-accent/90">Become a Campus Ambassador</Button>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold text-primary mb-6">IEDC Support</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We work closely with Innovation and Entrepreneurship Development Centres (IEDCs) in colleges to provide structured mentorship, curriculum support, and industry exposure.
              </p>
              <ul className="space-y-4">
                {["Faculty Development Programs", "Student Bootcamps", "Idea Pitching Competitions", "Hackathons"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium text-primary">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-muted aspect-square rounded-2xl" />
               <div className="bg-muted aspect-square rounded-2xl translate-y-8" />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
