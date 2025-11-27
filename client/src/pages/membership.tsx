import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const TIERS = [
  {
    name: "Student / Early Stage",
    price: "Free",
    features: ["Access to online resources", "Newsletter subscription", "Entry to open events", "Discord community access"],
    cta: "Join for Free"
  },
  {
    name: "Founder Circle",
    price: "₹5,000/yr",
    features: ["All Free benefits", "Priority event access", "Mentorship matching", "Partner perks & credits", "Profile in Startup Showcase"],
    cta: "Apply for Membership",
    popular: true
  },
  {
    name: "Institutional Partner",
    price: "Custom",
    features: ["Brand visibility", "Speaking opportunities", "Access to deal flow", "Co-branded events", "Board participation"],
    cta: "Contact Us"
  }
];

export default function Membership() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <Layout>
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Membership</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Join the most vibrant community of change-makers in Kerala.
          </p>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {TIERS.map((tier, i) => (
              <div key={i} className={`relative bg-white rounded-2xl p-8 border ${tier.popular ? 'border-gold shadow-xl scale-105 z-10' : 'border-border shadow-sm'}`}>
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-primary font-bold text-xs uppercase tracking-widest py-1 px-4 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-primary mb-2">{tier.name}</h3>
                <div className="text-3xl font-display font-bold text-primary mb-6">{tier.price}</div>
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className="text-accent shrink-0 w-5 h-5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className={`w-full ${tier.popular ? 'bg-gold text-primary hover:bg-gold/90' : 'bg-primary text-white hover:bg-primary/90'}`}>
                  {tier.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-primary">Join the Movement</h2>
            <p className="text-muted-foreground mt-2">Fill out the form below to get started.</p>
          </div>
          
          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-12 border border-border rounded-2xl bg-background shadow-sm"
            >
              <div className="w-20 h-20 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-2xl font-display font-bold text-primary mb-2">Application Received!</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Thank you for applying to join the Kerala Economic Forum. Our team will review your details and get back to you within 48 hours.
              </p>
              <div className="p-4 bg-muted rounded-lg max-w-sm mx-auto mb-6">
                 <div className="text-xs font-bold text-muted-foreground uppercase mb-1">Reference ID</div>
                 <div className="font-mono text-primary">KEF-2025-APP-8X92</div>
              </div>
              <Button onClick={() => setIsSubmitted(false)} variant="outline">Submit Another Application</Button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 border border-border p-8 rounded-2xl bg-background shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+91 98765 43210" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="Kochi" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <select className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>Founder / Entrepreneur</option>
                  <option>Student</option>
                  <option>Investor</option>
                  <option>Mentor</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="startup">Startup Name (Optional)</Label>
                <Input id="startup" placeholder="Your Startup Pvt Ltd" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Why do you want to join?</Label>
                <Textarea id="message" placeholder="Tell us a bit about yourself..." className="h-32" />
              </div>

              <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white">Submit Application</Button>
              <p className="text-xs text-center text-muted-foreground">We respect your privacy — contact details will not be shared.</p>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
