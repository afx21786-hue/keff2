import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Search, Tag, ExternalLink } from "lucide-react";

const STARTUPS = [
  { name: "TechKerala", sector: "EdTech", stage: "Seed", desc: "AI-powered learning for vernacular languages." },
  { name: "AgriGrow", sector: "AgriTech", stage: "Pre-Series A", desc: "IoT solutions for precision farming." },
  { name: "HealthFirst", sector: "HealthTech", stage: "Early Traction", desc: "Telemedicine platform for rural areas." },
  { name: "EcoPack", sector: "Sustainability", stage: "Ideation", desc: "Biodegradable packaging from coconut waste." },
  { name: "FinWise", sector: "FinTech", stage: "Seed", desc: "Financial literacy and micro-investment app." },
  { name: "RoboX", sector: "Robotics", stage: "Prototype", desc: "Automated warehouse solutions." },
];

export default function StartupSupport() {
  return (
    <Layout>
      <section className="py-20 bg-background border-b border-border">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">Startup Support</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            From advisory clinics to funding connections, we have everything you need to scale.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
             <Button variant="outline">Advisory Clinics</Button>
             <Button variant="outline">Funding Connect</Button>
             <Button variant="outline">Tools & Templates</Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
            <h2 className="text-3xl font-display font-bold text-primary">Startup Showcase</h2>
            <div className="flex gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search startups..." 
                  className="w-full pl-9 pr-4 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <Button variant="secondary">Filter</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STARTUPS.map((startup, i) => (
              <div key={i} className="p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow group">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {startup.name.substring(0, 2)}
                  </div>
                  <span className="px-2 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase">
                    {startup.stage}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{startup.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{startup.desc}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <Tag size={14} />
                  <span>{startup.sector}</span>
                </div>
                <Button variant="ghost" className="w-full justify-between group-hover:text-accent">
                  View Profile <ExternalLink size={14} />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
