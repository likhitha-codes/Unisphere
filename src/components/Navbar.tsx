import { Link, useLocation } from "react-router-dom";
import { GraduationCap, Heart, LayoutDashboard, BarChart3, Menu, X, LogIn, UserPlus, LogOut, Settings, Search, MessageSquare } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();

  const navLinks = [
    { name: "Explore", path: "/dashboard", icon: LayoutDashboard },
    { name: "Search", path: "/search", icon: Search },
    { name: "Scholarships", path: "/scholarships", icon: GraduationCap },
    { name: "Compare", path: "/compare", icon: BarChart3 },
    { name: "Reviews", path: "/reviews", icon: MessageSquare },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <span className="text-xl font-extrabold tracking-tight font-display logo-gradient uppercase italic">
              UniSphere
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-xs font-bold uppercase tracking-widest transition-all hover:text-primary",
                  location.pathname === link.path ? "text-primary" : "text-text-secondary"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {!user ? (
              <>
                <Link 
                  to="/auth?mode=login" 
                  className="hidden sm:flex items-center space-x-2 text-xs font-bold text-text-secondary uppercase tracking-widest hover:text-primary transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </Link>
                <Link 
                  to="/auth?mode=signup" 
                  className="flex items-center space-x-2 bg-primary text-background px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)]"
                >
                  <UserPlus className="w-4 h-4" />
                  <span className="hidden xs:inline">Join Now</span>
                </Link>
              </>
            ) : (
              <div className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-3 glass-card pl-2 pr-4 py-1.5 rounded-full hover:neon-border transition-all"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-[10px] font-bold text-background uppercase">
                    {user.displayName?.[0] || user.email?.[0] || 'U'}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-secondary hidden sm:inline">
                    {user.displayName?.split(' ')[0] || 'Profile'}
                  </span>
                </button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setIsProfileOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className="absolute right-0 mt-4 w-56 glass-card rounded-2xl p-2 z-20 shadow-2xl"
                      >
                        <div className="px-4 py-3 border-b border-white/5 space-y-1">
                          <p className="text-xs font-bold text-white truncate">{user.displayName || 'UniSphere Student'}</p>
                          <p className="text-[10px] text-text-secondary truncate">{user.email}</p>
                        </div>
                        <div className="p-2 space-y-1">
                          <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-medium text-text-secondary hover:text-white hover:bg-white/5 transition-all">
                            <Settings className="w-4 h-4" />
                            <span>Preferences</span>
                          </button>
                          <button 
                            onClick={signOut}
                            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-medium text-red-500 hover:bg-red-500/5 transition-all"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-3 rounded-lg text-base font-medium transition-colors",
                    location.pathname === link.path 
                      ? "bg-primary/10 text-primary border border-primary/20" 
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <link.icon className="w-5 h-5" />
                  <span>{link.name}</span>
                </Link>
              ))}
              {!user ? (
                <div className="pt-4 grid grid-cols-2 gap-3 mt-4">
                  <Link
                    to="/auth?mode=login"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center space-x-2 glass-card py-3 rounded-lg font-bold text-sm text-text-secondary hover:text-white"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    to="/auth?mode=signup"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center space-x-2 bg-primary text-background py-3 rounded-lg font-bold text-sm"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Sign Up</span>
                  </Link>
                </div>
              ) : (
                <div className="pt-4 space-y-3 mt-4">
                  <div className="flex items-center space-x-3 p-3 glass-card rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-background">
                      {user.displayName?.[0] || 'U'}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{user.displayName || 'Account'}</p>
                      <p className="text-xs text-text-secondary">{user.email}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      signOut();
                      setIsOpen(false);
                    }}
                    className="w-full flex items-center justify-center space-x-2 bg-red-500/10 text-red-500 py-3 rounded-xl font-bold text-sm"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
