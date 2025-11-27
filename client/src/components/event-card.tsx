import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  category: string;
  image: string;
}

export default function EventCard({ event }: { event: Event }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-md border border-border hover:shadow-xl transition-all duration-300"
    >
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold uppercase tracking-wide text-primary">
          {event.category}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 text-accent font-medium text-sm mb-3">
          <Calendar size={14} />
          <span>{event.date}</span>
        </div>
        
        <h3 className="text-xl font-display font-bold text-primary mb-2 line-clamp-2 group-hover:text-accent transition-colors">
          {event.title}
        </h3>
        
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-6">
          <MapPin size={14} />
          <span>{event.location}</span>
        </div>
        
        <Button className="w-full bg-primary/5 hover:bg-primary text-primary hover:text-white transition-colors">
          Register Now
        </Button>
      </div>
    </motion.div>
  );
}
