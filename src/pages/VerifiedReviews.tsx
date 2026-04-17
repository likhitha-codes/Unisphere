import { useState, useMemo } from "react";
import { COLLEGES } from "../data/colleges";
import { Star, CheckCircle2, Quote, Filter, ThumbsUp, MessageSquare, Plus, ArrowRight, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

export default function VerifiedReviews() {
  const [selectedCollege, setSelectedCollege] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Flatten reviews from data
  const allReviews = useMemo(() => {
    return COLLEGES.flatMap(college => 
      college.reviews.map(review => ({
        ...review,
        collegeId: college.id,
        collegeName: college.name,
        collegeImage: college.image,
        date: "April 15, 2026",
        likes: Math.floor(Math.random() * 50 + 10),
        status: "Verified Student"
      }))
    );
  }, []);

  const filteredReviews = useMemo(() => {
    return allReviews.filter(review => {
      const matchesCollege = selectedCollege === "All" || review.collegeId === selectedCollege;
      const matchesSearch = review.comment.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          review.user.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCollege && matchesSearch;
    });
  }, [selectedCollege, searchQuery, allReviews]);

  return (
    <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto space-y-16">
      {/* Header section with Editorial Mood */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-glass-border pb-16">
        <div className="space-y-6 max-w-2xl">
           <div className="inline-block bg-primary/20 text-primary text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-[0.3em]">
             Voice of the student
           </div>
           <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.85] tracking-tighter">
             Verified <br /> Reviews
           </h1>
           <p className="text-xl text-gray-500 font-medium leading-relaxed italic">
             "Authenticated experiences from real students across India's top institutions. No fluff, just the truth."
           </p>
        </div>
        
        <div className="flex flex-col items-center md:items-end space-y-8">
           <div className="flex -space-x-4">
              {[1, 2, 3, 4, 5].map(i => (
                 <div key={i} className="w-16 h-16 rounded-full border-4 border-[#0A0A0F] overflow-hidden bg-surface flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-700" />
                 </div>
              ))}
              <div className="w-16 h-16 rounded-full border-4 border-[#0A0A0F] bg-primary flex items-center justify-center text-background font-black text-xs">
                 +2.4k
              </div>
           </div>
           <button 
             onClick={() => setIsModalOpen(true)}
             className="group flex items-center space-x-3 bg-white text-black px-8 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-primary transition-all hover:scale-[1.05]"
           >
             <Plus className="w-5 h-5" />
             <span>Share Your Story</span>
           </button>
        </div>
      </div>

      {/* Filter Bar with Specialist Mood */}
      <div className="flex flex-col md:flex-row gap-6 sticky top-24 z-20 bg-[#0A0A0F]/80 backdrop-blur-xl py-6 border-b border-glass-border">
         <div className="relative group flex-1">
            <Filter className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
            <input 
              type="text" 
              placeholder="Search by keywords or student names..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface border border-glass-border rounded-[2rem] py-5 pl-14 pr-6 text-white text-sm focus:outline-none focus:border-primary transition-all placeholder:text-gray-700 font-medium"
            />
         </div>
         <select 
           value={selectedCollege}
           onChange={(e) => setSelectedCollege(e.target.value)}
           className="bg-surface border border-glass-border rounded-[2rem] px-8 py-5 text-sm font-bold uppercase tracking-widest text-primary focus:outline-none focus:border-primary cursor-pointer appearance-none"
         >
           <option value="All">All Institutions</option>
           {COLLEGES.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
           ))}
         </select>
      </div>

      {/* Review Grid with Organic Mood */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <AnimatePresence mode="popLayout">
          {filteredReviews.map((review, idx) => (
            <motion.div
              key={`${review.collegeId}-${idx}`}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card p-10 rounded-[3rem] space-y-8 hover:brightness-110 transition-all border border-white/5 relative group overflow-hidden"
            >
               {/* Background quote decor */}
               <Quote className="absolute -right-8 -bottom-8 w-40 h-40 text-white/[0.03] rotate-12" />

               <div className="flex items-start justify-between relative z-10">
                  <div className="flex items-center space-x-4">
                     <div className="w-16 h-16 rounded-2xl bg-surface border border-glass-border flex items-center justify-center p-1 overflow-hidden">
                        <img src={review.collegeImage} className="w-full h-full object-cover rounded-xl" />
                     </div>
                     <div>
                        <h4 className="font-display font-black text-xl group-hover:text-primary transition-colors">{review.collegeName}</h4>
                        <div className="flex items-center text-xs text-text-secondary mt-1">
                           <CheckCircle2 className="w-3 h-3 text-secondary mr-1.5 fill-secondary/20" />
                           <span className="font-black uppercase tracking-widest text-secondary">{review.status}</span>
                        </div>
                     </div>
                  </div>
                  <div className="flex items-center bg-white/5 px-4 py-2 rounded-xl text-yellow-500 border border-white/10">
                     <Star className="w-4 h-4 fill-current mr-2" />
                     <span className="font-black">{review.rating}.0</span>
                  </div>
               </div>

               <p className="text-xl font-medium leading-relaxed italic text-gray-400 group-hover:text-white transition-colors relative z-10">
                 "{review.comment}"
               </p>

               <div className="flex items-center justify-between pt-8 border-t border-glass-border relative z-10">
                  <div className="flex items-center space-x-4">
                     <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                        <User className="w-5 h-5 text-primary" />
                     </div>
                     <div>
                        <div className="font-black text-sm">{review.user}</div>
                        <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{review.date}</div>
                     </div>
                  </div>
                  <div className="flex items-center space-x-6">
                     <button className="flex items-center space-x-2 text-text-secondary hover:text-primary transition-colors">
                        <ThumbsUp className="w-4 h-4" />
                        <span className="text-xs font-black">{review.likes}</span>
                     </button>
                     <button className="flex items-center space-x-2 text-text-secondary hover:text-primary transition-colors">
                        <MessageSquare className="w-4 h-4" />
                        <span className="text-xs font-black">Helpful</span>
                     </button>
                  </div>
               </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Showcase Section */}
      <div className="glass-card p-16 rounded-[4rem] text-center space-y-10 relative overflow-hidden">
         <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full translate-y-1/2" />
         <div className="relative z-10 space-y-6">
            <h3 className="text-4xl font-display font-black tracking-tight">Don't see your insight?</h3>
            <p className="text-gray-500 max-w-lg mx-auto text-lg font-medium leading-relaxed">
               Your journey can guide the next generation. Join our verified network and help peers make their life's most precise decision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
               <button className="w-full sm:w-auto bg-primary text-background px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:scale-105 transition-all">
                  Submit Experience
               </button>
               <button className="w-full sm:w-auto border border-white/20 text-white px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                  Verify Eligibility
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}
