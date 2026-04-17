import { College } from "../types";
import { Star, MapPin, IndianRupee, Trophy, Heart, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

interface CollegeCardProps {
  college: College;
  isShortlisted: boolean;
  onToggleShortlist: (id: string) => void;
  key?: string | number;
}

export default function CollegeCard({ college, isShortlisted, onToggleShortlist }: CollegeCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className="group relative glass-card rounded-2xl overflow-hidden p-4"
    >
      <Link to={`/college/${college.id}`}>
        <div className="relative h-40 rounded-lg overflow-hidden bg-muted/50 mb-4">
          <img
            src={college.image}
            alt={college.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 mix-blend-overlay" />
          
          <div className="absolute top-2 right-2 flex space-x-2">
            {college.verified && (
              <div className="glass-card px-2 py-1 rounded bg-secondary/20 border border-secondary/30">
                <CheckCircle2 className="w-3 h-3 text-secondary" />
              </div>
            )}
            <div className="glass-card px-2 py-1 rounded border border-white/20">
              <span className="text-[10px] font-black text-white uppercase tracking-widest">#{college.ranking} RANK</span>
            </div>
          </div>
        </div>
      </Link>

      <div className="space-y-4">
        <div className="flex justify-between items-start gap-4">
          <Link to={`/college/${college.id}`} className="flex-1">
            <h3 className="font-display font-semibold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-1">
              {college.name}
            </h3>
            <div className="flex items-center text-text-secondary text-xs mt-1">
              <MapPin className="w-3 h-3 mr-1" />
              <span>{college.location}</span>
              <span className="mx-2 opacity-30">•</span>
              <Star className="w-3 h-3 mr-1 text-yellow-500 fill-current" />
              <span className="font-bold">{college.rating}</span>
            </div>
          </Link>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onToggleShortlist(college.id)}
            className={cn(
              "p-2 rounded-lg transition-all duration-300",
              isShortlisted 
                ? "bg-secondary/20 text-secondary border border-secondary/30 shadow-lg shadow-secondary/10" 
                : "bg-surface text-text-secondary border border-glass-border hover:border-white/20"
            )}
          >
            <Heart className={cn("w-4 h-4", isShortlisted && "fill-current")} />
          </motion.button>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-glass-border">
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-text-secondary uppercase tracking-widest">Annual Fees</span>
            <div className="text-sm font-bold text-white">₹{college.fees.toLocaleString()}</div>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-text-secondary uppercase tracking-widest">Avg Package</span>
            <div className="text-sm font-bold text-white">{college.placementStats.averagePackage}</div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.preventDefault();
            onToggleShortlist(college.id);
          }}
          className={cn(
            "w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all shadow-lg",
            isShortlisted 
              ? "bg-secondary text-white shadow-secondary/20" 
              : "bg-white text-black hover:bg-white/90 shadow-white/10"
          )}
        >
          {isShortlisted ? "In Shortlist" : "Add to Shortlist"}
        </motion.button>
      </div>
    </motion.div>
  );
}
