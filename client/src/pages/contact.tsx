import Layout from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <Layout>
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-primary mb-6">Contact Us</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Have questions? We're here to help. Reach out to our team.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-10">
              <div>
                <h2 className="text-2xl font-display font-bold text-primary mb-6">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-1">Visit Us</h3>
                      <p className="text-muted-foreground">
                        Kerala Economic Forum HQ<br />
                        Technopark Phase 3<br />
                        Trivandrum, Kerala, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-1">Email Us</h3>
                      <p className="text-muted-foreground">hello@keralaforum.org</p>
                      <p className="text-muted-foreground">partnerships@keralaforum.org</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-1">Call Us</h3>
                      <p className="text-muted-foreground">+91 471 2700XXX</p>
                      <p className="text-sm text-muted-foreground mt-1">Mon-Fri from 9am to 6pm.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-primary text-white rounded-2xl">
                <h3 className="font-bold text-xl mb-2">Media Inquiries</h3>
                <p className="text-white/70 mb-4">For press kits and interview requests, please contact our media team.</p>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">Contact Media Team</Button>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-border h-fit">
              <h2 className="text-2xl font-display font-bold text-primary mb-6">Send us a Message</h2>
              
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">Message Sent</h3>
                  <p className="text-muted-foreground mb-6">
                    We've received your message and will get back to you shortly.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline">Send Another</Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="Jane Smith" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="jane@example.com" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <select className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                      <option>General Inquiry</option>
                      <option>Membership</option>
                      <option>Partnership</option>
                      <option>Events</option>
                      <option>Press</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="How can we help you?" className="h-32" required />
                  </div>

                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white">Send Message</Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
