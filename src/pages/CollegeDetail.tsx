import { useParams, Link, useNavigate } from "react-router-dom";
import { COLLEGES } from "../data/colleges";
import { 
  MapPin, Star, Trophy, IndianRupee, ArrowLeft, 
  CheckCircle2, Info, GraduationCap, Building2, MessageSquare, Heart,
  Users, UserCheck, PlayCircle, Share2, Compass, Layers, Zap
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";
import { db } from "../lib/firebase";
import { doc, getDoc, setDoc, deleteDoc, serverTimestamp, onSnapshot } from "firebase/firestore";

export default function CollegeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const college = COLLEGES.find(c => c.id === id);
  const [activeTab, setActiveTab] = useState<"overview" | "courses" | "reviews" | "stats">("overview");
  const [isShortlisted, setIsShortlisted] = useState(false);

  useEffect(() => {
    if (!user || !id) {
      setIsShortlisted(false);
      return;
    }

    const docRef = doc(db, "users", user.uid, "shortlist", id);
    const unsubscribe = onSnapshot(docRef, (doc) => {
      setIsShortlisted(doc.exists());
    });

    return () => unsubscribe();
  }, [user, id]);

  const toggleShortlist = async () => {
    if (!user || !id) {
      alert("Please sign in to shortlist colleges");
      return;
    }

    const docRef = doc(db, "users", user.uid, "shortlist", id);
    
    try {
      if (isShortlisted) {
        await deleteDoc(docRef);
      } else {
        await setDoc(docRef, {
          userId: user.uid,
          collegeId: id,
          addedAt: serverTimestamp()
        });
      }
    } catch (error) {
      console.error("Error toggling shortlist:", error);
    }
  };

  if (!college) return (
    <div className="pt-32 text-center space-y-4">
      <h1 className="text-4xl font-bold">College Not Found</h1>
      <Link to="/dashboard" className="text-primary hover:underline">Back to Dashboard</Link>
    </div>
  );

  return (
    <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
      <Link 
        to="/dashboard" 
        className="inline-flex items-center text-gray-500 hover:text-white mb-8 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Dashboard
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Info & Media */}
        <div className="lg:col-span-2 space-y-12">
          {/* Hero Image & Basic Info */}
          <div className="space-y-6">
            <div className="relative aspect-[21/9] rounded-[2rem] overflow-hidden group shadow-2xl">
              <img 
                src={college.image} 
                alt={college.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-primary">
                    <Trophy className="w-5 h-5" />
                    <span className="text-sm font-bold uppercase tracking-widest">Global Rank #{college.ranking}</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl font-display font-black text-white">{college.name}</h1>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-gray-300">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{college.location}</span>
                    </div>
                    {college.verified && (
                      <div className="flex items-center text-secondary text-[10px] font-black uppercase tracking-widest bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                         <UserCheck className="w-3 h-3 mr-1.5" />
                         Verified Intelligence
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={toggleShortlist}
                    className={cn(
                      "p-3 rounded-xl glass-card border transition-all duration-300 group",
                      isShortlisted 
                        ? "border-secondary/50 text-secondary bg-secondary/5 shadow-[0_0_20px_rgba(255,0,229,0.1)]" 
                        : "border-white/10 text-gray-400 hover:text-white"
                    )}
                  >
                    <Heart className={cn("w-6 h-6", isShortlisted && "fill-current")} />
                  </button>
                  <div className="flex items-center space-x-2 glass-card px-4 py-2 rounded-xl">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="text-xl font-bold">{college.rating}</span>
                    <span className="text-gray-500 text-sm">/ 5.0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Placement Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "Avg. Package", value: college.placementStats.averagePackage, icon: IndianRupee },
                { label: "Highest Package", value: college.placementStats.highestPackage, icon: Trophy },
                { label: "Placement Rate", value: college.placementStats.placementRate, icon: CheckCircle2 },
              ].map((stat, idx) => (
                <div key={idx} className="glass-card p-6 rounded-3xl space-y-2 border-primary/10">
                  <div className="flex items-center space-x-2 text-primary">
                    <stat.icon className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{stat.label}</span>
                  </div>
                  <div className="text-2xl font-display font-bold text-white">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="space-y-8">
            <div className="flex space-x-4 border-b border-white/5 overflow-x-auto">
              {[
                { id: "overview", label: "Overview", icon: Info },
                { id: "courses", label: "Courses", icon: GraduationCap },
                { id: "stats", label: "Intelligence", icon: Layers },
                { id: "reviews", label: "Reviews", icon: MessageSquare },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "flex items-center space-x-2 px-6 py-4 border-b-2 transition-all font-bold text-sm",
                    activeTab === tab.id 
                      ? "border-primary text-primary" 
                      : "border-transparent text-gray-500 hover:text-gray-300"
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="min-h-[300px]">
              {activeTab === "overview" && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold flex items-center">
                      <PlayCircle className="w-6 h-6 mr-2 text-primary" />
                      360° Virtual Tour
                    </h3>
                    <div className="relative aspect-video rounded-[2.5rem] overflow-hidden group border border-white/10 glass-card">
                       <img 
                         src={`https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop`} 
                         className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-40 group-hover:opacity-100 shadow-2xl" 
                         referrerPolicy="no-referrer"
                       />
                       <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4 bg-black/40 group-hover:bg-transparent transition-all duration-500">
                          <div className="w-20 h-20 rounded-full border-2 border-primary flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                             <PlayCircle className="w-10 h-10 fill-primary/20" />
                          </div>
                          <p className="text-sm font-black uppercase tracking-[0.3em] text-white">Initialize VR Experience</p>
                       </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold flex items-center">
                      <Building2 className="w-6 h-6 mr-2 text-primary" />
                      About the Campus
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-lg">
                      {college.description} Located in the heart of {college.location.split(',')[0]}, the campus spans 
                      over 50 acres of tech-integrated infrastructure and green spaces.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold">World-Class Facilities</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {college.facilities.map((fac, i) => (
                        <div key={i} className="flex items-center space-x-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                          <span className="font-medium text-sm">{fac}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "courses" && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {college.courses.map((course, i) => (
                    <div key={i} className="glass-card p-6 rounded-2xl border-l-4 border-primary hover:neon-border transition-all">
                      <h4 className="font-bold text-lg">{course}</h4>
                      <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-bold">4 Year Undergraduate Program</p>
                      <button className="text-primary text-xs font-bold mt-4 hover:underline">Download Syllabus</button>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "stats" && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-12"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="glass-card p-10 rounded-[3rem] border border-white/5 space-y-6">
                        <div className="flex items-center justify-between">
                           <h4 className="font-display font-black text-xl italic uppercase">Student Spectrum</h4>
                           <Users className="w-5 h-5 text-primary" />
                        </div>
                        <div className="space-y-6">
                           <div className="space-y-2">
                              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-500">
                                 <span>Gender Diversity</span>
                                 <span>65% M / 35% F</span>
                              </div>
                              <div className="h-2 bg-white/5 rounded-full overflow-hidden flex">
                                 <div className="h-full bg-primary" style={{ width: '65%' }} />
                                 <div className="h-full bg-secondary" style={{ width: '35%' }} />
                              </div>
                           </div>
                           <div className="space-y-2">
                              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-500">
                                 <span>Geographic Footprint</span>
                                 <span>70% Local / 30% Non-Local</span>
                              </div>
                              <div className="h-2 bg-white/5 rounded-full overflow-hidden flex">
                                 <div className="h-full bg-white/40" style={{ width: '70%' }} />
                                 <div className="h-full bg-white/10" style={{ width: '30%' }} />
                              </div>
                           </div>
                        </div>
                     </div>

                     <div className="glass-card p-10 rounded-[3rem] border border-white/5 space-y-6">
                        <div className="flex items-center justify-between">
                           <h4 className="font-display font-black text-xl italic uppercase">Faculty Index</h4>
                           <GraduationCap className="w-5 h-5 text-secondary" />
                        </div>
                        <div className="space-y-6">
                           <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Student:Faculty Ratio</span>
                              <span className="font-black text-white text-lg">15:1</span>
                           </div>
                           <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">PhD Qualified Faculty</span>
                              <span className="font-black text-white text-lg">82%</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="glass-card p-12 rounded-[4rem] border border-white/5 relative overflow-hidden group">
                     <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none uppercase font-black text-9xl tracking-tighter">NIHU</div>
                     <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                           <Compass className="w-10 h-10 text-primary" />
                        </div>
                        <div className="flex-1 space-y-4 text-center md:text-left">
                           <h3 className="text-3xl font-display font-black tracking-tight italic">Head-to-Head Precision</h3>
                           <p className="text-gray-400 font-medium leading-relaxed max-w-xl">
                              Ready to see how **{college.name}** stacks up against your other shortlisted institutions? Initialize our deep-comparison matrix for side-by-side data parity.
                           </p>
                        </div>
                        <button 
                          onClick={() => navigate('/compare')}
                          className="bg-white text-black px-10 py-5 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-primary transition-all whitespace-nowrap"
                        >
                           Go to Matrix
                        </button>
                     </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "reviews" && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  {college.reviews.map((review, i) => (
                    <div key={i} className="glass-card p-6 rounded-3xl space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-background">
                            {review.user[0]}
                          </div>
                          <span className="font-bold">{review.user}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          <span className="text-sm font-bold">{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-400 italic">"{review.comment}"</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Admission & CTA */}
        <div className="space-y-8">
          <div className="glass-card p-8 rounded-[2rem] sticky top-24 space-y-8 border-primary/20 bg-primary/5">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Application Portal</span>
              <h3 className="text-3xl font-display font-black">Join the Class of 2026</h3>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-gray-500">Academic Year</span>
                <span className="text-white">2026 - 2027</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-gray-500">Annual Tuition</span>
                <span className="text-white text-xl font-bold font-display">₹{college.fees.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-gray-500">Application Fee</span>
                <span className="text-white">₹1,500</span>
              </div>
              <div className="pt-4 border-t border-white/10">
                <p className="text-xs text-secondary font-bold mb-4 uppercase tracking-widest">⚠️ 4 Days remaining until deadline</p>
                <button className="w-full bg-primary text-background py-4 rounded-2xl font-black text-lg shadow-[0_0_30px_rgba(0,242,255,0.3)] hover:scale-105 transition-transform">
                  Apply Now
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-4">
              <button className="flex-1 py-3 glass border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-colors">
                Brochure
              </button>
              <button className="flex-1 py-3 glass border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-colors">
                Contact
              </button>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h4 className="font-bold flex items-center">
              <Info className="w-4 h-4 mr-2 text-primary" />
              Admission Tips
            </h4>
            <ul className="space-y-3 text-xs text-gray-400">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1 mr-2 flex-shrink-0" />
                Focus on JEE Mains or EAMCET ranks for this institution.
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1 mr-2 flex-shrink-0" />
                Management seats may requires direct counseling visit at {college.name}.
              </li>
              <li className="flex items-start group">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-1 mr-2 flex-shrink-0" />
                <Link to="/scholarships" className="text-secondary hover:underline font-bold">
                  Use our AI Scholarship Predictor to see your fee waivers →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
