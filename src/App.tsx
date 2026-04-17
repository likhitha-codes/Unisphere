import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import CollegeDetail from "./pages/CollegeDetail";
import DeepComparison from "./pages/DeepComparison";
import Shortlist from "./pages/Shortlist";
import Auth from "./pages/Auth";
import PrecisionSearch from "./pages/PrecisionSearch";
import VerifiedReviews from "./pages/VerifiedReviews";
import ScholarshipPredictor from "./pages/ScholarshipPredictor";
import { AuthProvider } from "./context/AuthContext";
import { AnimatePresence } from "motion/react";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/college/:id" element={<CollegeDetail />} />
        <Route path="/compare" element={<DeepComparison />} />
        <Route path="/search" element={<PrecisionSearch />} />
        <Route path="/reviews" element={<VerifiedReviews />} />
        <Route path="/scholarships" element={<ScholarshipPredictor />} />
        <Route path="/shortlist" element={<Shortlist />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col selection:bg-primary selection:text-background">
          <ScrollToTop />
          <Navbar />
          <main className="flex-grow">
            <AnimatedRoutes />
          </main>
          <Footer />
          
          {/* Background blobs for consistent atmosphere */}
          <div className="fixed top-0 left-0 w-full h-full -z-50 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[0%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[120px]" />
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}
