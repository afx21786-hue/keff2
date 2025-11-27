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
      className="group relative bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-lg transition-all duration-300 flex flex-col h-full"
    >
      <div className="aspect-video relative overflow-hidden bg-muted">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 sm:top-4 left-2 sm:left-4 px-2 sm:px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wide text-primary">
          {event.category}
        </div>
      </div>
      
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-accent font-medium text-xs sm:text-sm mb-2 sm:mb-3">
            <Calendar size={14} />
            <span className="line-clamp-1">{event.date}</span>
          </div>
          
          <h3 className="text-base sm:text-lg md:text-xl font-display font-bold text-primary mb-2 line-clamp-2 group-hover:text-accent transition-colors">
            {event.title}
          </h3>
          
          <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
            <MapPin size={14} />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>
        
        <Button className="w-full mt-4 sm:mt-6 bg-primary/5 hover:bg-primary text-primary hover:text-white transition-colors text-sm">
          Register Now
        </Button>
      </div>
    </motion.div>
  );
}
