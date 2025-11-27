import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface ProgramCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  delay?: number;
}

export default function ProgramCard({ title, description, icon: Icon, color, delay = 0 }: ProgramCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="group relative h-full bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 shadow-sm border border-border hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
    >
      {/* Hover Gradient Background */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 ${color}`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className={`w-12 sm:w-14 h-12 sm:h-14 rounded-lg sm:rounded-xl ${color} bg-opacity-10 flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shrink-0`}>
          <Icon className={`w-6 sm:w-7 h-6 sm:h-7 ${color.replace('bg-', 'text-')}`} />
        </div>
        
        <h3 className="text-base sm:text-lg md:text-xl font-display font-bold text-primary mb-2 sm:mb-3 group-hover:text-accent transition-colors line-clamp-2">
          {title}
        </h3>
        
        <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 flex-grow leading-relaxed">
          {description}
        </p>
        
        <div className="flex items-center text-primary font-semibold text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-300">
          Learn More <ArrowRight className="ml-1 sm:ml-2 w-3 sm:w-4 h-3 sm:h-4" />
        </div>
      </div>
    </motion.div>
  );
}
