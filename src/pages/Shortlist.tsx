import { useState, useEffect, useMemo } from "react";
import { COLLEGES } from "../data/colleges";
import CollegeCard from "../components/CollegeCard";
import { Trash2, Heart, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { db } from "../lib/firebase";
import { collection, onSnapshot, query, doc, deleteDoc, writeBatch, setDoc, serverTimestamp } from "firebase/firestore";

export default function Shortlist() {
  const { user } = useAuth();
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setShortlistedIds([]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, "users", user.uid, "shortlist"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ids = snapshot.docs.map(doc => doc.id);
      setShortlistedIds(ids);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const shortlistedColleges = shortlistedIds.map(id => COLLEGES.find(c => c.id === id)!).filter(Boolean);

  // Recommendations for empty state
  const recommendedColleges = useMemo(() => {
    return COLLEGES.sort(() => 0.5 - Math.random()).slice(0, 2);
  }, []);

  const toggleShortlist = async (id: string | number) => {
    if (!user) return;
    const collegeId = String(id);
    try {
      if (shortlistedIds.includes(collegeId)) {
        await deleteDoc(doc(db, "users", user.uid, "shortlist", collegeId));
      } else {
        await setDoc(doc(db, "users", user.uid, "shortlist", collegeId), {
          userId: user.uid,
          collegeId: collegeId,
          addedAt: serverTimestamp()
        });
      }
    } catch (error) {
      console.error("Error toggling shortlist:", error);
    }
  };

  const clearShortlist = async () => {
    if (!user || shortlistedIds.length === 0) return;
    const batch = writeBatch(db);
    shortlistedIds.forEach(id => {
      batch.delete(doc(db, "users", user.uid, "shortlist", id));
    });
    try {
      await batch.commit();
    } catch (error) {
      console.error("Error clearing shortlist:", error);
    }
  };

  if (loading) {
    return (
      <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto space-y-12">
        <div className="space-y-4">
          <div className="h-10 w-48 bg-white/5 rounded-lg animate-pulse" />
          <div className="h-4 w-64 bg-white/5 rounded-lg animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card h-80 rounded-[2rem] animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-display font-black flex items-center">
            My Shortlist
            <span className="ml-4 text-xs bg-primary/20 text-primary px-3 py-1 rounded-full">{shortlistedColleges.length}</span>
          </h1>
          <p className="text-gray-500 font-medium italic">Your curated list of future possibilities.</p>
        </div>
        
        {shortlistedColleges.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={clearShortlist}
            className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors text-sm font-bold uppercase tracking-widest"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear List</span>
          </motion.button>
        )}
      </div>

      {shortlistedColleges.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {shortlistedColleges.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
                isShortlisted={true}
                onToggleShortlist={toggleShortlist}
              />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card flex flex-col items-center justify-center p-12 md:p-20 rounded-[3rem] text-center space-y-8"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <div className="relative p-8 bg-white/5 rounded-full border border-white/10">
                <Heart className="w-16 h-16 text-gray-700" />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-3xl font-display font-black">
                Personalized for {user?.displayName?.split(' ')[0] || 'you'}
              </h3>
              <p className="text-gray-500 max-w-sm mx-auto leading-relaxed">
                Your shortlist is currently empty. Start exploring to find the perfect match for your future academic journey.
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/dashboard"
                className="group inline-flex items-center space-x-2 bg-primary text-background px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,242,255,0.2)]"
              >
                <span>Explore Colleges</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>

          <div className="space-y-8">
            <h3 className="text-xl font-bold uppercase tracking-[0.2em] text-gray-400 text-center">Suggested for You</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recommendedColleges.map(college => (
                <div key={college.id} className="glass-card p-6 rounded-[2rem] flex flex-col md:flex-row gap-6 relative group overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                     <button 
                       onClick={() => toggleShortlist(college.id)}
                       className="p-3 bg-white/5 rounded-full border border-white/10 text-primary hover:bg-primary hover:text-background transition-all"
                      >
                       <Heart className="w-5 h-5" />
                     </button>
                   </div>
                   <img src={college.image} className="w-full md:w-40 h-40 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                   <div className="flex-1 space-y-3">
                     <div className="inline-block bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                       {Math.floor(Math.random() * 5 + 90)}% Match
                     </div>
                     <h4 className="text-xl font-bold">{college.name}</h4>
                     <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
                       A top choice for students interested in {college.courses[0]}. Located in {college.location}.
                     </p>
                     <Link to={`/college/${college.id}`} className="inline-flex items-center text-xs font-bold text-primary group/link">
                       View Details <ArrowRight className="ml-1 w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                     </Link>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
