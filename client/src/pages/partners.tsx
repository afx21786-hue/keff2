import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { PARTNERS } from "@/lib/constants";

export default function Partners() {
  return (
    <Layout>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">Our Partners</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
            Collaborating with the best to build a world-class ecosystem.
          </p>
        </div>
      </section>

      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {PARTNERS.map((partner, i) => (
              <div key={i} className="aspect-[3/2] bg-white rounded-xl border border-border flex items-center justify-center p-8 shadow-sm hover:shadow-md transition-shadow">
                {/* Placeholder for Logo */}
                <span className="text-xl font-display font-bold text-muted-foreground/50">{partner}</span>
              </div>
            ))}
            {/* Fillers */}
            {[1,2,3,4,5,6,7,8].map((i) => (
              <div key={`filler-${i}`} className="aspect-[3/2] bg-white rounded-xl border border-border flex items-center justify-center p-8 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-xl font-display font-bold text-muted-foreground/50">Partner Logo</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary to-black opacity-80" />
        </div>
        <div className="container mx-auto px-4 relative z-10 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Partner With Us</h2>
          <p className="text-xl text-white/80 mb-10">
            Join us in shaping the future of Kerala's economy. We offer custom partnership packages for corporations, academic institutions, and government bodies.
          </p>
          <Button size="lg" className="bg-gold text-primary hover:bg-gold/90 font-bold px-10 h-14 text-lg">
            Become a Partner
          </Button>
        </div>
      </section>
    </Layout>
  );
}
