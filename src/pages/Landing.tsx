import { motion } from "motion/react";
import { ArrowRight, Search, Zap, BarChart3, ShieldCheck, GraduationCap, MapPin, Trophy, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";

export default function Landing() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 overflow-x-hidden"
    >
      {/* Hero Section: The Intelligence Core */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        {/* Dynamic Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(0,242,255,0.05)_0%,transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -z-10 animate-pulse delay-1000" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            className="space-y-10"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-3 glass px-5 py-2.5 rounded-full border border-primary/20">
              <Zap className="w-5 h-5 text-primary fill-primary/20" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Intelligence v2.0 Live</span>
            </div>
            
            <h1 className="text-7xl md:text-9xl font-display font-black leading-[0.85] tracking-tighter">
              BEYOND <br />
              <span className="logo-gradient italic">RANKINGS.</span> <br />
              <span className="text-white/50">DATA DRIVEN.</span>
            </h1>
            
            <p className="text-xl text-text-secondary max-w-xl font-medium leading-relaxed italic border-l-2 border-primary/30 pl-8">
              "UniSphere bridges the gap between raw institutional data and personalized academic success for India's next generation."
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link 
                to="/dashboard" 
                className="group relative px-10 py-5 bg-white text-black rounded-[2rem] font-black text-sm uppercase tracking-widest transition-all hover:scale-105 active:scale-95 flex items-center shadow-[0_20px_40px_rgba(255,255,255,0.1)]"
              >
                Launch Intelligence
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/compare" 
                className="px-10 py-5 glass border border-glass-border rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-white/5 transition-colors text-white/70"
              >
                Precision Matrix
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            className="relative hidden lg:block"
          >
             <div className="glass-card p-4 rounded-[4rem] border border-white/5 rotate-3 hover:rotate-0 transition-all duration-700 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1986&auto=format&fit=crop" 
                  className="rounded-[3rem] w-full aspect-[4/5] object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-[3rem]" />
                <div className="absolute bottom-12 left-12 right-12 space-y-4">
                   <div className="flex items-center space-x-2 text-primary">
                      <Trophy className="w-5 h-5" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Regional Spotlight</span>
                   </div>
                   <h3 className="text-4xl font-display font-black tracking-tight italic">MVSR Engineering</h3>
                   <p className="text-sm font-medium text-gray-300">Leading the 2026 Academic Index in Hyderabad.</p>
                </div>
             </div>
             {/* Floating UI Elements */}
             <div className="absolute -top-10 -right-10 glass-card p-6 rounded-[2rem] border border-primary/20 animate-bounce delay-700">
                <div className="flex items-center space-x-4">
                   <div className="p-3 bg-primary/20 rounded-xl"><GraduationCap className="w-6 h-6 text-primary" /></div>
                   <div>
                      <div className="text-[9px] font-black uppercase text-gray-500">Avg. Waiver</div>
                      <div className="text-xl font-black text-white">45% OFF</div>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Regional Excellence: Telangana & Beyond */}
      <section className="py-40 px-4 bg-white/5">
         <div className="max-w-7xl mx-auto space-y-20">
            <div className="flex flex-col md:flex-row items-end justify-between gap-8 border-b border-white/5 pb-10 font-display">
               <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic">Regional <br /> Excellence</h2>
               <p className="text-text-secondary max-w-sm font-medium leading-relaxed italic text-right">
                  "Deep-diving into Telangana's academic powerhouses and Gujarat's global multidisciplinary campuses."
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {[
                  { name: "CBIT", loc: "Hyderabad", rank: "#80", img: "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop" },
                  { name: "IIIT Hyderabad", loc: "Gachibowli", rank: "#14", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" },
                  { name: "Parul University", loc: "Vadodara", rank: "#50", img: "https://images.unsplash.com/photo-1622295023576-e3fb633454ae?q=80&w=1974&auto=format&fit=crop" },
                  { name: "VNR VJIET", loc: "Hyderabad", rank: "#100", img: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=1974&auto=format&fit=crop" }
               ].map((c, i) => (
                  <Link key={i} to="/dashboard" className="glass-card group overflow-hidden rounded-[2.5rem] border border-white/5">
                     <div className="relative aspect-[3/4]">
                        <img src={c.img} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 hover:scale-110" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                        <div className="absolute bottom-8 left-8 space-y-1">
                           <div className="text-[10px] font-black uppercase text-primary tracking-widest">{c.rank} National</div>
                           <h4 className="text-2xl font-display font-black italic tracking-tight">{c.name}</h4>
                           <div className="flex items-center text-xs text-gray-400">
                              <MapPin className="w-3 h-3 mr-1" /> {c.loc}
                           </div>
                        </div>
                     </div>
                  </Link>
               ))}
            </div>
         </div>
      </section>

      {/* Intelligence Verticals */}
      <section className="py-40 px-4">
        <div className="max-w-7xl mx-auto space-y-32">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h2 className="text-6xl font-display font-black tracking-tighter uppercase italic">The Multi-Layer Path</h2>
            <p className="text-text-secondary leading-relaxed font-medium italic">
               "We provide a comprehensive intelligence stack to ensure your final choice is resilient to market shifts."
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-3 gap-12"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {[
              { 
                icon: Sparkles, 
                title: "Scholarship AI", 
                desc: "Our predictive engine calculates merit-based tuition waivers with 94% precision.",
                color: "text-secondary",
                link: "/scholarships"
              },
              { 
                icon: BarChart3, 
                title: "Precision Matrix", 
                desc: "Side-by-side data parity assessment across placement Yield and ROI.",
                color: "text-primary",
                link: "/compare"
              },
              { 
                icon: ShieldCheck, 
                title: "Verified Audits", 
                desc: "Peer reviews audited by institutional transparency protocols.",
                color: "text-white",
                link: "/reviews"
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                variants={item}
                className="glass-card p-12 rounded-[3.5rem] space-y-8 border border-white/5 hover:neon-border transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-12 opacity-5 -mr-12 -mt-12">
                   <feature.icon className="w-40 h-40" />
                </div>
                <div className={cn("p-6 rounded-[1.5rem] bg-white/5 w-fit border border-white/10 group-hover:scale-110 transition-transform", feature.color)}>
                  <feature.icon className={cn("w-10 h-10")} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-3xl font-display font-black italic">{feature.title}</h3>
                  <p className="text-gray-500 leading-relaxed font-medium">
                    {feature.desc}
                  </p>
                </div>
                <Link to={feature.link} className="flex items-center text-xs font-black uppercase tracking-[0.3em] text-primary group-hover:underline">
                   Initialize Node <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Global Intelligence Stats */}
      <section className="py-40 px-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[200%] bg-primary/5 blur-[150px] -z-10 rotate-12" />
        <div className="max-w-7xl mx-auto flex flex-col items-center">
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-20 w-full mb-32">
             {[
               { label: "Data Nodes", value: "5K+" },
               { label: "Successful Cycles", value: "2M+" },
               { label: "Scholarships Tracked", value: "₹45Cr" },
               { label: "Trust Metric", value: "4.9/5" },
             ].map((stat, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 className="text-center space-y-4"
               >
                 <div className="text-7xl font-display font-black text-white tracking-tighter italic">{stat.value}</div>
                 <div className="text-[10px] uppercase tracking-[0.4em] text-primary font-black">{stat.label}</div>
               </motion.div>
             ))}
           </div>

           <div className="max-w-5xl w-full glass-card p-20 rounded-[5rem] space-y-12 border border-primary/20 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity blur-3xl pointer-events-none" />
              <div className="relative z-10 space-y-8">
                 <h2 className="text-6xl md:text-8xl font-display font-black leading-tight tracking-tighter uppercase italic">
                   Architect Your <br /> 
                   <span className="logo-gradient">Career Path.</span>
                 </h2>
                 <p className="text-gray-400 text-xl max-w-2xl mx-auto font-medium leading-relaxed italic">
                   "Your intellectual journey deserves more than a brochure. Access verified institutional intelligence today."
                 </p>
                 <Link 
                   to="/dashboard"
                   className="inline-flex px-16 py-6 bg-white text-background rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform"
                 >
                   Verify Your Profile
                 </Link>
              </div>
           </div>
        </div>
      </section>

      {/* Corporate Footprint: Footer */}
      <footer className="py-20 px-4 border-t border-white/5 bg-black/20">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center space-x-3">
               <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-black text-background italic">U</div>
               <span className="text-2xl font-display font-black italic tracking-tighter uppercase italic">UniSphere</span>
            </div>
            <div className="flex space-x-12">
               {["Research", "Protocol", "Transparency", "Careers"].map(link => (
                  <a key={link} href="#" className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-primary transition-colors">{link}</a>
               ))}
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-700">© 2026 INTELLIGENCE PROTOCOL. TS/GUJ REGIONS.</p>
         </div>
      </footer>
    </motion.div>
  );
}
