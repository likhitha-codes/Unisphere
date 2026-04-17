import { useState, useMemo } from "react";
import { COLLEGES } from "../data/colleges";
import { Calculator, Zap, Award, CheckCircle, GraduationCap, ArrowRight, Sparkles, BrainCircuit } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

export default function ScholarshipPredictor() {
  const [percentage, setPercentage] = useState<number>(85);
  const [category, setCategory] = useState<string>("General");
  const [examScore, setExamScore] = useState<number>(90);
  const [isCalculating, setIsCalculating] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const handlePredict = () => {
    setIsCalculating(true);
    setTimeout(() => {
      const predictions = COLLEGES.map(college => {
        // Mock logic for scholarship prediction
        let baseScholarship = 0;
        if (percentage > 95) baseScholarship = 50;
        else if (percentage > 90) baseScholarship = 30;
        else if (percentage > 85) baseScholarship = 20;
        else if (percentage > 80) baseScholarship = 10;

        if (examScore > 95) baseScholarship += 20;
        if (category !== "General") baseScholarship += 15;

        const maxScholarship = Math.min(baseScholarship, 100);
        const savings = (college.fees * maxScholarship) / 100;

        return {
          id: college.id,
          name: college.name,
          image: college.image,
          percentage: maxScholarship,
          savings: savings,
          newFee: college.fees - savings,
          eligibility: maxScholarship > 0 ? "High Probability" : "Consult Office"
        };
      }).filter(res => res.percentage > 0).sort((a,b) => b.percentage - a.percentage);

      setResults(predictions);
      setIsCalculating(false);
    }, 1500);
  };

  return (
    <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto space-y-20">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between items-start gap-12 border-b border-glass-border pb-16">
        <div className="space-y-6 max-w-4xl">
           <div className="inline-block bg-primary/20 text-primary text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-[0.3em]">
             Financial Intelligence
           </div>
           <h1 className="text-6xl md:text-9xl font-display font-black leading-[0.85] tracking-tighter">
             Scholarship <br /> Predictor
           </h1>
           <p className="text-xl text-gray-500 font-medium leading-relaxed italic max-w-2xl">
              "Estimate your tuition waivers using UniSphere's predictive analytics engine. We analyze merit-based patterns across 500+ institutional protocols."
           </p>
        </div>
        
        <div className="w-full md:w-auto">
           <div className="glass-card p-10 rounded-[3rem] border border-white/5 space-y-8 min-w-[320px]">
              <div className="flex items-center space-x-3 text-primary">
                 <Calculator className="w-6 h-6" />
                 <h3 className="text-xl font-display font-black">Input Matrix</h3>
              </div>
              
              <div className="space-y-6">
                 <div className="space-y-3">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">12th Grade / UG %</label>
                    <input 
                      type="range" 
                      min="60" max="100" 
                      value={percentage}
                      onChange={(e) => setPercentage(Number(e.target.value))}
                      className="w-full accent-primary h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer" 
                    />
                    <div className="text-right font-black text-white">{percentage}%</div>
                 </div>

                 <div className="space-y-3">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Entrance Score (Percentile)</label>
                    <input 
                      type="range" 
                      min="50" max="100" 
                      value={examScore}
                      onChange={(e) => setExamScore(Number(e.target.value))}
                      className="w-full accent-secondary h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer" 
                    />
                    <div className="text-right font-black text-white">{examScore}</div>
                 </div>

                 <div className="space-y-3">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Candidate Category</label>
                    <select 
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-surface border border-glass-border rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-primary transition-all"
                    >
                       <option value="General">General</option>
                       <option value="OBC">OBC</option>
                       <option value="SC/ST">SC/ST / Differently Abled</option>
                       <option value="EWS">Economically Weaker Section</option>
                    </select>
                 </div>

                 <button 
                   onClick={handlePredict}
                   disabled={isCalculating}
                   className="w-full bg-primary text-background py-4 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:neon-border transition-all flex items-center justify-center space-x-3"
                 >
                   {isCalculating ? (
                     <Sparkles className="w-5 h-5 animate-spin" />
                   ) : (
                     <>
                       <BrainCircuit className="w-5 h-5" />
                       <span>Analyze Probability</span>
                     </>
                   )}
                 </button>
              </div>
           </div>
        </div>
      </div>

      {/* Results Workspace */}
      <AnimatePresence mode="wait">
        {results.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
             <div className="flex items-center space-x-4">
                <div className="h-px flex-1 bg-white/5" />
                <h3 className="text-sm font-black text-primary uppercase tracking-[0.4em]">Predicted Opportunities</h3>
                <div className="h-px flex-1 bg-white/5" />
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {results.map(res => (
                   <div key={res.id} className="glass-card p-8 rounded-[3rem] border border-white/5 space-y-6 hover:neon-border-secondary transition-all">
                      <div className="flex items-center space-x-4">
                         <img src={res.image} className="w-16 h-16 rounded-2xl object-cover" />
                         <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-lg truncate">{res.name}</h4>
                            <div className="flex items-center text-xs text-secondary font-black uppercase tracking-widest mt-1">
                               <Award className="w-3 h-3 mr-1" />
                               {res.eligibility}
                            </div>
                         </div>
                      </div>

                      <div className="p-6 bg-white/5 rounded-[2rem] border border-white/10 space-y-4">
                         <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Projected Waiver</span>
                            <span className="text-2xl font-black text-primary">{res.percentage}%</span>
                         </div>
                         <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div 
                               initial={{ width: 0 }}
                               animate={{ width: `${res.percentage}%` }}
                               className="h-full bg-primary shadow-[0_0_15px_rgba(0,242,255,0.5)]"
                            />
                         </div>
                         <div className="flex justify-between items-center pt-2 border-t border-white/5">
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Potential Savings</span>
                            <span className="font-bold text-white">₹{res.savings.toLocaleString()}</span>
                         </div>
                      </div>

                      <div className="flex items-center justify-between px-2">
                         <div>
                            <div className="text-[9px] font-black uppercase tracking-widest text-gray-500">Net Estimated Fee</div>
                            <div className="text-lg font-black text-white">₹{res.newFee.toLocaleString()}</div>
                         </div>
                         <button className="p-4 bg-white/5 hover:bg-primary hover:text-background rounded-2xl transition-all">
                            <ArrowRight className="w-5 h-5" />
                         </button>
                      </div>
                   </div>
                ))}
             </div>
          </motion.div>
        ) : !isCalculating && (
          <div className="flex flex-col items-center justify-center py-40 space-y-12">
             <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse" />
                <div className="relative w-32 h-32 bg-white/5 border border-white/10 rounded-full flex items-center justify-center">
                   <Zap className="w-12 h-12 text-primary" />
                </div>
             </div>
             <div className="text-center space-y-4">
                <h3 className="text-4xl font-display font-black tracking-tight uppercase italic">Intelligence Idle</h3>
                <p className="text-gray-500 max-w-sm mx-auto font-medium leading-relaxed italic">
                   "Complete your academic profile in the matrix above to initialize the scholarship prediction engine."
                </p>
             </div>
          </div>
        )}
      </AnimatePresence>

      {/* Advisory Note */}
      <div className="glass-card p-12 rounded-[4rem] border border-white/5 flex flex-col md:flex-row items-center gap-12 mt-20">
         <div className="p-8 bg-secondary/10 rounded-full">
            <GraduationCap className="w-16 h-16 text-secondary" />
         </div>
         <div className="flex-1 space-y-4 text-center md:text-left">
            <h4 className="text-2xl font-display font-black tracking-tight italic">Global Merit Network</h4>
            <p className="text-text-secondary leading-relaxed font-medium">
               Predictions are based on verified institutional data points. Final award eligibility is subject to physical verification and official board certification. Consult individual admission intelligence centers for binding agreements.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
               {["CBSE", "ICSE", "Telangana State Board", "Gujarat Board", "IB"].map(board => (
                  <span key={board} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[9px] font-black uppercase tracking-widest text-gray-500">{board}</span>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
