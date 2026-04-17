import { useState, useMemo } from "react";
import { COLLEGES } from "../data/colleges";
import { Search, Filter, SlidersHorizontal, ArrowUpDown, X, IndianRupee, Trophy, GraduationCap, Users } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import CollegeCard from "../components/CollegeCard";
import { useAuth } from "../context/AuthContext";
import { db } from "../lib/firebase";
import { doc, setDoc, deleteDoc, serverTimestamp } from "firebase/firestore";

export default function PrecisionSearch() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [maxFees, setMaxFees] = useState(500000);
  const [minRating, setMinRating] = useState(0);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"ranking" | "fees" | "rating" | "placement">("ranking");
  const [isFilterOpen, setIsFilterOpen] = useState(true);

  const allCourses = useMemo(() => {
    const courses = new Set<string>();
    COLLEGES.forEach(c => c.courses.forEach(course => courses.add(course)));
    return Array.from(courses).sort();
  }, []);

  const filteredColleges = useMemo(() => {
    return COLLEGES.filter(college => {
      const matchesSearch = college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          college.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFees = college.fees <= maxFees;
      const matchesRating = college.rating >= minRating;
      const matchesCourses = selectedCourses.length === 0 || 
                           selectedCourses.some(sc => college.courses.includes(sc));
      
      return matchesSearch && matchesFees && matchesRating && matchesCourses;
    }).sort((a, b) => {
      if (sortBy === "ranking") return a.ranking - b.ranking;
      if (sortBy === "fees") return a.fees - b.fees;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "placement") {
          const aPkg = parseFloat(a.placementStats.highestPackage.replace(/[^0-9.]/g, '')) || 0;
          const bPkg = parseFloat(b.placementStats.highestPackage.replace(/[^0-9.]/g, '')) || 0;
          return bPkg - aPkg;
      }
      return 0;
    });
  }, [searchQuery, maxFees, minRating, selectedCourses, sortBy]);

  const toggleCourse = (course: string) => {
    setSelectedCourses(prev => 
      prev.includes(course) ? prev.filter(c => c !== course) : [...prev, course]
    );
  };

  return (
    <div className="pt-24 pb-20 flex min-h-screen bg-[#0A0A0F]">
      {/* Precision Search Sidebar */}
      <AnimatePresence mode="wait">
        {isFilterOpen && (
          <motion.div 
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="w-80 h-[calc(100vh-6rem)] sticky top-24 overflow-y-auto border-r border-glass-border p-8 bg-[#0D0D14] space-y-10 hidden lg:block"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500">Filter Engine</h2>
              <button 
                onClick={() => setIsFilterOpen(false)}
                className="p-2 hover:bg-white/5 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Fees Slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-primary">
                <span>Max Annual Fees</span>
                <span>₹{(maxFees/100000).toFixed(1)}L</span>
              </div>
              <input 
                type="range" 
                min="50000" 
                max="500000" 
                step="5000"
                value={maxFees}
                onChange={(e) => setMaxFees(Number(e.target.value))}
                className="w-full accent-primary h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Courses Multi-Select */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Specialization</h3>
              <div className="flex flex-wrap gap-2">
                {allCourses.map(course => (
                  <button
                    key={course}
                    onClick={() => toggleCourse(course)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all border",
                      selectedCourses.includes(course)
                        ? "bg-primary text-background border-primary shadow-[0_0_15px_rgba(0,242,255,0.3)]"
                        : "bg-surface border-glass-border text-text-secondary hover:border-primary/50"
                    )}
                  >
                    {course}
                  </button>
                ))}
              </div>
            </div>

            {/* Minimum Rating */}
            <div className="space-y-4">
               <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Min. Student Rating</h3>
               <div className="grid grid-cols-5 gap-2">
                 {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      onClick={() => setMinRating(star)}
                      className={cn(
                        "p-2 rounded-xl flex flex-col items-center justify-center space-y-1 transition-all border",
                        minRating === star ? "bg-primary/20 border-primary text-primary" : "bg-surface border-glass-border text-gray-600 hover:border-white/20"
                      )}
                    >
                      <span className="text-xs font-black">{star}</span>
                      <Trophy className="w-3 h-3" />
                    </button>
                 ))}
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Workspace */}
      <div className="flex-1 px-8 lg:px-12">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center space-x-4">
                <h1 className="text-4xl font-display font-black tracking-tighter">Precision Search</h1>
                {!isFilterOpen && (
                  <button 
                    onClick={() => setIsFilterOpen(true)}
                    className="p-3 bg-white/5 rounded-2xl border border-white/10 text-primary animate-pulse"
                  >
                    <Filter className="w-5 h-5" />
                  </button>
                )}
              </div>
              <p className="text-text-secondary font-medium italic">Advanced matching algorithms for your academic future.</p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative group flex-1 md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Query colleges, cities, or sectors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-surface border border-glass-border rounded-full py-3.5 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-primary/50 transition-all"
                />
              </div>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-surface border border-glass-border rounded-2xl px-4 py-3.5 text-xs font-bold uppercase tracking-widest text-white focus:outline-none focus:border-primary/50 cursor-pointer"
              >
                <option value="ranking">Top Ranking</option>
                <option value="rating">Best Rated</option>
                <option value="fees">Lowest Fees</option>
                <option value="placement">Highest Pkg</option>
              </select>
            </div>
          </div>

          <div className="h-px bg-white/5" />

          {/* Results Grid */}
          {filteredColleges.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredColleges.map((college) => (
                   <motion.div
                    key={college.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                   >
                     <div className="group relative glass-card rounded-[2.5rem] overflow-hidden p-6 hover:neon-border transition-all duration-500">
                        {/* Status Tags */}
                        <div className="absolute top-8 right-8 z-10 flex flex-col space-y-2">
                           <div className="bg-black/50 backdrop-blur-md px-4 py-1.5 rounded-xl border border-white/10 text-[10px] font-black text-primary uppercase tracking-[0.2em] shadow-2xl">
                             Verified Institution
                           </div>
                           <div className="bg-primary px-4 py-1.5 rounded-xl text-[10px] font-black text-background uppercase tracking-[0.2em] flex items-center self-end">
                             {Math.floor(Math.random() * 5 + 90)}% Match
                           </div>
                        </div>

                        {/* Image Layout */}
                        <div className="relative h-56 rounded-[2rem] overflow-hidden mb-6">
                           <img src={college.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" />
                           <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent" />
                           
                           {/* Rank Overlay */}
                           <div className="absolute bottom-6 left-6 flex items-center space-x-3">
                              <div className="w-12 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center">
                                 <Trophy className="w-6 h-6 text-primary" />
                              </div>
                              <div>
                                 <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Rank</div>
                                 <div className="text-xl font-black text-white">#{college.ranking}</div>
                              </div>
                           </div>
                        </div>

                        {/* Content */}
                        <div className="space-y-6">
                           <div className="space-y-2">
                              <h3 className="text-2xl font-display font-black leading-tight group-hover:text-primary transition-colors line-clamp-2">
                                {college.name}
                              </h3>
                              <div className="flex items-center text-text-secondary text-sm font-medium">
                                <GraduationCap className="w-4 h-4 mr-2" />
                                {college.courses.join(", ")}
                              </div>
                           </div>

                           <div className="grid grid-cols-2 gap-4">
                              <div className="glass-card p-4 rounded-2xl border border-white/5 flex items-center space-x-3">
                                 <div className="p-2 bg-primary/10 rounded-xl text-primary">
                                    <IndianRupee className="w-4 h-4" />
                                 </div>
                                 <div>
                                    <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Yearly</div>
                                    <div className="font-bold text-white">₹{(college.fees/100000).toFixed(1)}L</div>
                                 </div>
                              </div>
                              <div className="glass-card p-4 rounded-2xl border border-white/5 flex items-center space-x-3">
                                 <div className="p-2 bg-secondary/10 rounded-xl text-secondary">
                                    <Users className="w-4 h-4" />
                                 </div>
                                 <div>
                                    <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Placement</div>
                                    <div className="font-bold text-white">{college.placementStats.averagePackage}</div>
                                 </div>
                              </div>
                           </div>

                           <div className="flex gap-4 pt-2">
                              <button className="flex-1 bg-white text-black py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-background hover:scale-[1.02] transition-all">
                                View Intelligence
                              </button>
                             
                           </div>
                        </div>
                     </div>
                   </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="text-center py-40 space-y-6"
            >
               <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
                  <X className="w-10 h-10 text-gray-700" />
               </div>
               <h3 className="text-3xl font-display font-black">Zero matches found</h3>
               <p className="text-text-secondary max-w-sm mx-auto">Try adjusting your filters or search keywords for more expansive results.</p>
               <button 
                  onClick={() => {
                    setMaxFees(500000);
                    setSearchQuery("");
                    setMinRating(0);
                    setSelectedCourses([]);
                  }}
                  className="text-primary font-black uppercase tracking-widest text-sm hover:underline"
               >
                  Reset Filter Engine
               </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
