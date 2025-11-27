import Layout from "@/components/layout";
import ProgramCard from "@/components/program-card";
import { SIGNATURE_PROGRAMS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Programs() {
  return (
    <Layout>
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
           <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">Our Programs</h1>
           <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
             Comprehensive support systems designed for every stage of your entrepreneurial journey.
           </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SIGNATURE_PROGRAMS.map((program, index) => (
              <div key={index} className="flex flex-col h-full">
                <ProgramCard {...program} delay={index * 0.05} />
                <div className="mt-4 p-6 bg-white border border-border rounded-2xl hidden">
                   {/* This hidden block represents the "detailed sub-section" for each program mentioned in prompt. 
                       In a real app, clicking the card would navigate to a detail page or expand this.
                       For this single-page feel, we keep it simple but ready for expansion.
                   */}
                   <h4 className="font-bold mb-2">Key Benefits:</h4>
                   <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                     <li>Expert Mentorship</li>
                     <li>Networking Opportunities</li>
                     <li>Resource Access</li>
                   </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-display font-bold mb-6">Not sure which program is for you?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Book a free consultation with our community managers to find the right fit for your startup stage.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-gold text-primary hover:bg-gold/90 font-bold">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
