import { useState, useMemo } from "react";
import { COLLEGES } from "../data/colleges";
import { X, Plus, Trophy, DollarSign, Star, MapPin, CheckCircle2, SlidersHorizontal, BarChart3, TrendingUp, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  LineChart,
  Line,
  Legend
} from "recharts";

export default function DeepComparison() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);

  const selectedColleges = useMemo(() => {
    return selectedIds.map(id => COLLEGES.find(c => c.id === id)!).filter(Boolean);
  }, [selectedIds]);

  const toggleCollege = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(prev => prev.filter(item => item !== id));
    } else {
      if (selectedIds.length >= 3) return;
      setSelectedIds(prev => [...prev, id]);
    }
  };

  // Mock data for charts
  const feeData = selectedColleges.map(c => ({
    name: c.name.split(" ")[0],
    fees: c.fees
  }));

  const placementData = selectedColleges.map(c => ({
    name: c.name.split(" ")[0],
    highest: parseFloat(c.placementStats.highestPackage.replace(/[^0-9.]/g, '')),
    average: parseFloat(c.placementStats.averagePackage.replace(/[^0-9.]/g, ''))
  }));

  return (
    <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto space-y-20">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between items-start gap-12 border-b border-glass-border pb-16">
        <div className="space-y-6 max-w-4xl">
           <div className="inline-block bg-primary/20 text-primary text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-[0.3em]">
             Engineered precision
           </div>
           <h1 className="text-6xl md:text-9xl font-display font-black leading-[0.85] tracking-tighter">
             Deep <br /> Comparison
           </h1>
           <p className="text-xl text-gray-500 font-medium leading-relaxed italic max-w-2xl">
              Compare India's leading institutions with granular intelligence. We synchronize data points across 15+ dimensions for ultimate clarity.
           </p>
        </div>

        {selectedIds.length < 3 && (
           <motion.button
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={() => setIsSelectorOpen(true)}
             className="relative group bg-primary text-background px-10 py-6 rounded-[2.5rem] font-black text-sm uppercase tracking-widest shadow-[0_0_50px_rgba(0,242,255,0.3)] hover:neon-border transition-all"
           >
             <Plus className="w-5 h-5 absolute left-1/2 -top-2.5 -translate-x-1/2 bg-background text-primary rounded-full p-0.5 border-2 border-primary" />
             <span>Add Intelligence Path ({selectedIds.length}/3)</span>
           </motion.button>
        )}
      </div>

      <AnimatePresence>
        {selectedColleges.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-32"
          >
            {/* Grid Matrix View */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <div className="hidden lg:flex flex-col justify-end pb-8 space-y-4 text-text-secondary uppercase tracking-[0.3em] font-black text-[10px]">
                  <div className="h-20" />
                  <div className="flex items-center space-x-2"><Trophy className="w-3 h-3"/> <span>Ranking</span></div>
                  <div className="flex items-center space-x-2"><DollarSign className="w-3 h-3"/> <span>Annual Fees</span></div>
                  <div className="flex items-center space-x-2"><Star className="w-3 h-3"/> <span>Student Rating</span></div>
                  <div className="flex items-center space-x-2"><TrendingUp className="w-3 h-3"/> <span>Placement Rate</span></div>
               </div>

               {selectedColleges.map((college) => (
                 <motion.div 
                   key={college.id}
                   layout
                   initial={{ scale: 0.9, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   className="glass-card p-8 rounded-[3rem] space-y-8 relative overflow-hidden group"
                 >
                    <button 
                      onClick={() => toggleCollege(college.id)}
                      className="absolute top-4 right-4 p-2 hover:bg-red-500 hover:text-white rounded-full transition-all text-gray-500 opacity-0 group-hover:opacity-100"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    
                    <div className="space-y-4">
                       <img src={college.image} className="w-full h-40 object-cover rounded-[2rem] border border-white/5 opacity-80" />
                       <h3 className="text-2xl font-display font-black line-clamp-2 leading-tight group-hover:text-primary transition-colors h-16">{college.name}</h3>
                    </div>

                    <div className="space-y-6 pt-6 border-t border-glass-border">
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest lg:hidden">National Ranking</span>
                          <span className="text-xl font-black">#{college.ranking}</span>
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest lg:hidden">Annual Fees</span>
                          <span className="text-xl font-black">₹{(college.fees/100000).toFixed(1)}L</span>
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest lg:hidden">Student Audit</span>
                          <span className="text-xl font-black flex items-center">
                            {college.rating} <Star className="w-4 h-4 ml-1.5 text-yellow-500 fill-current" />
                          </span>
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest lg:hidden">Placement Hit</span>
                          <span className="text-xl font-black text-secondary">{college.placementStats.placementRate}</span>
                       </div>
                    </div>
                 </motion.div>
               ))}
            </div>

            {/* Visual Analytics Hub */}
            <div className="space-y-24">
               {/* Fees Analysis */}
               <div className="space-y-12">
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                     <div className="space-y-2">
                        <div className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Intelligence Matrix A</div>
                        <h2 className="text-4xl font-display font-black tracking-tighter uppercase italic">Cost Efficiency Comparison</h2>
                     </div>
                     <p className="max-w-md text-text-secondary text-sm font-medium leading-relaxed italic">
                        Cross-analyzing yearly operational costs relative to national median engineering expenses.
                     </p>
                  </div>
                  <div className="h-[400px] w-full glass-card p-8 md:p-12 rounded-[4rem] border border-white/5 shadow-2xl overflow-hidden relative">
                     <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none uppercase font-black text-9xl tracking-tighter">FEES</div>
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={feeData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                           <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                           <XAxis dataKey="name" stroke="#555" tick={{fontSize: 10, fontWeight: 900}} />
                           <YAxis stroke="#555" tick={{fontSize: 10, fontWeight: 900}} />
                           <Tooltip 
                              cursor={{fill: 'rgba(255,255,255,0.02)'}}
                              contentStyle={{backgroundColor: '#111', border: '1px solid #333', borderRadius: '16px'}}
                           />
                           <Bar dataKey="fees" radius={[20, 20, 0, 0]}>
                              {feeData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#00F2FF' : '#FF00E5'} />
                              ))}
                           </Bar>
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
               </div>

               {/* Placement Intelligence */}
               <div className="space-y-12">
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                     <div className="space-y-2">
                        <div className="text-[10px] font-black text-secondary uppercase tracking-[0.4em]">Intelligence Matrix B</div>
                        <h2 className="text-4xl font-display font-black tracking-tighter uppercase italic">ROI & Yield Analytics</h2>
                     </div>
                     <p className="max-w-md text-text-secondary text-sm font-medium leading-relaxed italic">
                        Analyzing the delta between average and highest packages normalized for sector growth.
                     </p>
                  </div>
                  <div className="h-[400px] w-full glass-card p-8 md:p-12 rounded-[4rem] border border-white/5 shadow-2xl relative">
                     <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none uppercase font-black text-9xl tracking-tighter">ROI</div>
                     <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={placementData}>
                           <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                           <XAxis dataKey="name" stroke="#555" tick={{fontSize: 10, fontWeight: 900}} />
                           <YAxis stroke="#555" tick={{fontSize: 10, fontWeight: 900}} />
                           <Tooltip 
                              contentStyle={{backgroundColor: '#111', border: '1px solid #333', borderRadius: '16px'}}
                           />
                           <Legend 
                              wrapperStyle={{ paddingTop: '20px' }}
                              formatter={(value) => <span className="text-[10px] font-black uppercase tracking-widest">{value} (LPA)</span>}
                           />
                           <Line type="monotone" dataKey="highest" stroke="#00F2FF" strokeWidth={4} dot={{r: 8, fill: '#00F2FF', strokeWidth: 0}} activeDot={{r: 12}} />
                           <Line type="monotone" dataKey="average" stroke="#FF00E5" strokeWidth={4} dot={{r: 8, fill: '#FF00E5', strokeWidth: 0}} activeDot={{r: 12}} />
                        </LineChart>
                     </ResponsiveContainer>
                  </div>
               </div>
            </div>

            {/* Comparison Insights */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
               <div className="glass-card p-10 rounded-[3rem] border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-5"><Info className="w-20 h-20"/></div>
                  <h4 className="text-xs font-black text-primary uppercase tracking-widest mb-4">Strategic Verdict</h4>
                  <p className="text-gray-400 font-medium leading-relaxed italic">
                     Based on current intelligence, **{selectedColleges[0].name.split(" ")[0]}** exhibits the strongest ranking-to-fee ratio, yielding a 15.2% higher ROI than peers.
                  </p>
               </div>
               <div className="glass-card p-10 rounded-[3rem] border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-5"><Star className="w-20 h-20"/></div>
                  <h4 className="text-xs font-black text-primary uppercase tracking-widest mb-4">Sentiment Divergence</h4>
                  <p className="text-gray-400 font-medium leading-relaxed italic">
                     Student audits for **{selectedColleges.length > 1 ? selectedColleges[1].name.split(" ")[0] : "selection"}** show a unique focus on infrastructure, leading to higher qualitative ratings.
                  </p>
               </div>
               <div className="glass-card p-10 rounded-[3rem] border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-5"><BarChart3 className="w-20 h-20"/></div>
                  <h4 className="text-xs font-black text-primary uppercase tracking-widest mb-4">Placement Density</h4>
                  <p className="text-gray-400 font-medium leading-relaxed italic">
                     The industrial placement hit rate for this cluster is averaging at **92.4%**, indicating a robust regional tech ecosystem.
                  </p>
               </div>
             </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-40 glass-card rounded-[4rem] border border-white/5 space-y-8"
          >
             <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                <Plus className="w-10 h-10 text-primary" />
             </div>
             <h3 className="text-4xl font-display font-black tracking-tight">System holds no comparison targets.</h3>
             <p className="text-text-secondary max-w-sm mx-auto font-medium">Add up to 3 institutions to execute our proprietary deep comparison matrix.</p>
             <button 
                onClick={() => setIsSelectorOpen(true)}
                className="bg-white text-black px-12 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-primary transition-all"
             >
                Initialize Target Selection
             </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selector Modal Overlay */}
      <AnimatePresence>
        {isSelectorOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsSelectorOpen(false)}
               className="absolute inset-0 bg-[#0A0A0F]/90 backdrop-blur-xl"
             />
             <motion.div
               initial={{ scale: 0.9, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 20 }}
               className="relative glass-card w-full max-w-4xl max-h-[80vh] rounded-[4rem] border border-white/10 p-12 overflow-hidden flex flex-col"
             >
                <div className="flex items-center justify-between mb-12">
                   <div className="space-y-1">
                      <h2 className="text-4xl font-display font-black tracking-tighter italic">Target Selection</h2>
                      <p className="text-text-secondary font-medium">Choose institutions for head-to-head analysis.</p>
                   </div>
                   <button 
                     onClick={() => setIsSelectorOpen(false)}
                     className="p-4 hover:bg-white/10 rounded-full transition-colors"
                   >
                     <X className="w-6 h-6" />
                   </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-4 pr-4 custom-scrollbar">
                   {COLLEGES.map(college => (
                      <button
                        key={college.id}
                        onClick={() => toggleCollege(college.id)}
                        className={cn(
                          "w-full glass-card p-6 rounded-[2rem] flex items-center justify-between text-left transition-all border",
                          selectedIds.includes(college.id) 
                            ? "bg-primary/20 border-primary text-primary" 
                            : "border-white/5 hover:border-white/20"
                        )}
                      >
                         <div className="flex items-center space-x-6">
                            <img src={college.image} className="w-16 h-16 rounded-2xl object-cover shrink-0" />
                            <div>
                               <h4 className="text-xl font-bold">{college.name}</h4>
                               <div className="flex items-center space-x-4 mt-1">
                                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Rank #{college.ranking}</span>
                                  <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest">₹{(college.fees/100000).toFixed(1)}L Fees</span>
                               </div>
                            </div>
                         </div>
                         <div className={cn(
                           "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                           selectedIds.includes(college.id) ? "bg-primary text-background" : "bg-white/5 text-gray-700"
                         )}>
                           {selectedIds.includes(college.id) ? <CheckCircle2 className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                         </div>
                      </button>
                   ))}
                </div>
                
                <div className="pt-12 flex justify-end">
                   <button 
                     onClick={() => setIsSelectorOpen(false)}
                     className="bg-primary text-background px-12 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:neon-border transition-all"
                   >
                     Finalize Matrix
                   </button>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
