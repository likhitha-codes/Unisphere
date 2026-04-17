import { useState } from "react";
import { COLLEGES } from "../data/colleges";
import { College } from "../types";
import { X, Plus, Trophy, DollarSign, Star, MapPin, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

export default function Compare() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);

  const selectedColleges = selectedIds.map(id => COLLEGES.find(c => c.id === id)!).filter(Boolean);

  const addCollege = (id: string) => {
    if (selectedIds.length >= 3) return;
    if (!selectedIds.includes(id)) {
      setSelectedIds(prev => [...prev, id]);
    }
    setIsSelectorOpen(false);
  };

  const removeCollege = (id: string) => {
    setSelectedIds(prev => prev.filter(item => item !== id));
  };

  return (
    <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-display font-black">Compare Colleges</h1>
          <p className="text-gray-500 font-medium italic">Make a data-backed decision with head-to-head analysis.</p>
        </div>
        
        {selectedIds.length < 3 && (
          <button
            onClick={() => setIsSelectorOpen(true)}
            className="group flex items-center space-x-2 bg-primary text-background px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-transform"
          >
            <Plus className="w-5 h-5" />
            <span>Add College ({selectedIds.length}/3)</span>
          </button>
        )}
      </div>

      <div className="overflow-x-auto pb-8">
        <div className="min-w-[800px] grid grid-cols-4 gap-6">
          {/* Comparison Labels */}
          <div className="space-y-6 pt-[220px]">
            <div className="h-20 flex items-center text-xs font-bold uppercase tracking-widest text-gray-500">Location</div>
            <div className="h-20 flex items-center text-xs font-bold uppercase tracking-widest text-gray-500 border-t border-white/5">Ranking</div>
            <div className="h-20 flex items-center text-xs font-bold uppercase tracking-widest text-gray-500 border-t border-white/5">Annual Tuition</div>
            <div className="h-20 flex items-center text-xs font-bold uppercase tracking-widest text-gray-500 border-t border-white/5">Student Rating</div>
            <div className="h-20 flex items-center text-xs font-bold uppercase tracking-widest text-gray-500 border-t border-white/5">Key Courses</div>
            <div className="h-20 flex items-center text-xs font-bold uppercase tracking-widest text-gray-500 border-t border-white/5">Avg. Package</div>
          </div>

          <AnimatePresence mode="popLayout">
            {selectedColleges.map((college) => (
              <motion.div
                key={college.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card rounded-[2rem] overflow-hidden group border-white/10"
              >
                {/* Header */}
                <div className="relative aspect-video">
                  <img src={college.image} alt={college.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                  <button
                    onClick={() => removeCollege(college.id)}
                    className="absolute top-4 right-4 p-2 bg-background/50 backdrop-blur-md rounded-full text-white hover:bg-red-500/50 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-display font-bold leading-tight line-clamp-2">{college.name}</h3>
                  </div>
                </div>

                {/* Values */}
                <div className="p-6 space-y-6">
                  <div className="h-20 flex items-center">
                    <div className="flex items-center text-gray-400 text-sm">
                      <MapPin className="w-4 h-4 mr-2 text-primary" />
                      {college.location}
                    </div>
                  </div>
                  
                  <div className="h-20 flex items-center border-t border-white/5">
                    <div className="flex items-center space-x-2">
                      <Trophy className="w-5 h-5 text-yellow-500" />
                      <span className="text-xl font-display font-black">#{college.ranking}</span>
                    </div>
                  </div>

                  <div className="h-20 flex items-center border-t border-white/5 text-primary text-xl font-display font-black">
                    ₹{college.fees.toLocaleString()}
                  </div>

                  <div className="h-20 flex items-center border-t border-white/5">
                    <div className="flex items-center space-x-1">
                      <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      <span className="text-lg font-bold">{college.rating}</span>
                    </div>
                  </div>

                  <div className="h-20 flex items-center border-t border-white/5">
                    <div className="flex flex-wrap gap-1">
                      {college.courses.slice(0, 2).map(c => (
                        <span key={c} className="text-[10px] bg-white/5 px-2 py-0.5 rounded-full border border-white/5">{c}</span>
                      ))}
                    </div>
                  </div>

                  <div className="h-20 flex items-center border-t border-white/5">
                    <div className="text-lg font-bold text-secondary">{college.placementStats.averagePackage}</div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Empty Slots */}
            {Array.from({ length: 3 - selectedIds.length }).map((_, i) => (
              <div 
                key={`empty-${i}`}
                onClick={() => setIsSelectorOpen(true)}
                className="glass-card rounded-[2rem] border-dashed border-white/10 flex flex-col items-center justify-center p-12 min-h-[500px] group cursor-pointer hover:border-primary/50 transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/10 transition-all">
                  <Plus className="w-8 h-8 text-gray-600 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-gray-600 font-bold uppercase tracking-widest text-xs">Add College</p>
              </div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* College Selector Modal */}
      <AnimatePresence>
        {isSelectorOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSelectorOpen(false)}
              className="fixed inset-0 bg-background/80 backdrop-blur-md z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] bg-surface border border-white/10 rounded-[2.5rem] p-8 z-[70] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Pick a College</h2>
                <button onClick={() => setIsSelectorOpen(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                {COLLEGES.filter(c => !selectedIds.includes(c.id)).map(college => (
                  <button
                    key={college.id}
                    onClick={() => addCollege(college.id)}
                    className="w-full flex items-center p-4 glass-card rounded-2xl hover:neon-border transition-all text-left"
                  >
                    <img src={college.image} alt={college.name} className="w-16 h-16 rounded-xl object-cover mr-4" />
                    <div className="flex-1">
                      <h4 className="font-bold">{college.name}</h4>
                      <p className="text-sm text-gray-500">{college.location}</p>
                    </div>
                    <div className="text-primary">
                      <Plus className="w-6 h-6" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
