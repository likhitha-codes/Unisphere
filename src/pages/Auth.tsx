import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { motion } from "motion/react";
import { LogIn, UserPlus, Mail, Lock, User, ArrowLeft, Github, Chrome, CheckCircle2 } from "lucide-react";
import { cn } from "../lib/utils";
import { AnimatePresence } from "motion/react";

import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  updateProfile
} from "firebase/auth";
import { auth, db } from "../lib/firebase";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

export default function Auth() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mode = searchParams.get("mode") || "login";
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsLogin(mode === "login");
    setError(null);
  }, [mode]);

  const handleSocialSignIn = async (provider: GoogleAuthProvider | GithubAuthProvider) => {
    setError(null);
    setLoading(true);
    console.log("Starting social sign-in with provider:", provider.providerId);
    
    try {
      // For GitHub, request email scope specifically
      if (provider.providerId === 'github.com') {
        (provider as GithubAuthProvider).addScope('user:email');
      }

      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log("Social sign-in successful, user UID:", user.uid);
      
      const userDocRef = doc(db, "users", user.uid);
      
      try {
        const userDoc = await getDoc(userDocRef);
        console.log("Checked Firestore for existing user document");
        
        if (!userDoc.exists()) {
          console.log("Creating new user document in Firestore");
          await setDoc(userDocRef, {
            uid: user.uid,
            email: user.email || "",
            displayName: user.displayName || "Anonymous User",
            photoURL: user.photoURL || "",
            createdAt: serverTimestamp(),
            lastLogin: serverTimestamp(),
          });
          console.log("New user document created successfully");
        } else {
          console.log("User document exists, updating last login");
          await setDoc(userDocRef, { lastLogin: serverTimestamp() }, { merge: true });
        }
      } catch (firestoreErr: any) {
        console.error("Firestore operation failed after successful auth:", firestoreErr);
        // We don't block the user if just the Firestore record fails to update but auth succeeded
        // but we should inform them if it's the first time
      }

      setSuccessMessage("Successfully signed in!");
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err: any) {
      console.error("Social sign-in error:", err);
      if (err.code === "auth/popup-closed-by-user") {
        setError("Sign-in popup was closed before completion. If the popup didn't show up, check your browser's popup blocker or try opening the app in a new tab.");
      } else if (err.code === "auth/popup-blocked") {
        setError("Sign-in popup was blocked by your browser. Please allow popups for this site or open the app in a new tab.");
      } else if (err.code === "auth/operation-not-allowed") {
        setError("This sign-in method is not enabled in the Firebase console. Please ensure Google and GitHub are enabled in your Auth settings.");
      } else if (err.code === "auth/account-exists-with-different-credential") {
        setError("An account already exists with the same email address but different sign-in credentials. Try signing in with a different provider.");
      } else {
        setError(`Error (${err.code || 'unknown'}): ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    console.log(`Starting ${isLogin ? 'login' : 'signup'} for:`, email);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        console.log("Email sign-in successful");
        setSuccessMessage("Welcome back! Signing you in...");
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log("Email sign-up successful, user UID:", user.uid);
        
        await updateProfile(user, { displayName: name });
        console.log("User profile updated with display name");
        
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: name,
          createdAt: serverTimestamp(),
          lastLogin: serverTimestamp(),
        });
        console.log("User document created in Firestore");
        setSuccessMessage("Successfully created an account!");
      }
      
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err: any) {
      console.error("Email auth error:", err);
      if (err.code === "auth/email-already-in-use") {
        setError("This email is already in use. Please try logging in instead.");
      } else if (err.code === "auth/weak-password") {
        setError("The password is too weak. Please use at least 6 characters.");
      } else if (err.code === "auth/invalid-email") {
        setError("The email address is badly formatted.");
      } else if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
        setError("Invalid email or password. Please try again.");
      } else if (err.code === "auth/too-many-requests") {
        setError("Too many failed attempts. Access to this account has been temporarily disabled. Please try again later.");
      } else {
        setError(`Error (${err.code || 'unknown'}): ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 flex items-center justify-center relative">
      {/* Success Popup */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 z-50 flex items-center space-x-3 bg-primary text-background px-6 py-4 rounded-2xl shadow-[0_0_50px_rgba(0,242,255,0.4)] font-bold text-lg"
          >
            <CheckCircle2 className="w-6 h-6" />
            <span>{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Link 
          to="/" 
          className="inline-flex items-center text-text-secondary hover:text-white mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to UniSphere
        </Link>

        <div className="glass-card p-10 rounded-[2.5rem] space-y-8 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 blur-3xl -z-10" />

          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-display font-black">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-text-secondary text-sm">
              {isLogin 
                ? "Sign in to access your shortlisted colleges" 
                : "Join the future of college discovery today"}
            </p>
          </div>

          {/* Iframe Tip */}
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex items-start space-x-3">
            <div className="bg-primary/20 p-1.5 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-primary" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-white">Pro Tip: Desktop Browsing</p>
              <p className="text-[10px] text-text-secondary leading-relaxed">
                If the GitHub/Google popups are not opening, click the <b>"Open in New Tab" ↗️</b> button at the top of the preview for the best experience.
              </p>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-xs p-4 rounded-2xl animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-surface border border-glass-border rounded-2xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/50 transition-all font-medium"
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface border border-glass-border rounded-2xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/50 transition-all font-medium"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Password</label>
                {isLogin && (
                  <button type="button" className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface border border-glass-border rounded-2xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/50 transition-all font-medium"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-background py-4 rounded-2xl font-black text-lg shadow-[0_0_30px_rgba(0,242,255,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Please wait..." : (isLogin ? "Sign In" : "Create Account")}
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-glass-border"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
              <span className="bg-[#0A0A0F] px-4 text-text-secondary">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => handleSocialSignIn(new GoogleAuthProvider())}
              disabled={loading}
              className="flex items-center justify-center space-x-2 glass-card py-3 rounded-xl hover:bg-white/5 transition-colors group disabled:opacity-50"
            >
              <Chrome className="w-4 h-4 group-hover:text-primary transition-colors" />
              <span className="text-xs font-bold">Google</span>
            </button>
            <button 
              onClick={() => handleSocialSignIn(new GithubAuthProvider())}
              disabled={loading}
              className="flex items-center justify-center space-x-2 glass-card py-3 rounded-xl hover:bg-white/5 transition-colors group disabled:opacity-50"
            >
              <Github className="w-4 h-4 group-hover:text-primary transition-colors" />
              <span className="text-xs font-bold">GitHub</span>
            </button>
          </div>

          <p className="text-center text-sm text-text-secondary">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button 
              onClick={() => navigate(`/auth?mode=${isLogin ? "signup" : "login"}`)}
              className="text-primary font-bold hover:underline"
            >
              {isLogin ? "Sign Up" : "Log In"}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
