import { GraduationCap, Github, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-xl font-extrabold tracking-tight font-display logo-gradient uppercase italic">
                UniSphere
              </span>
            </Link>
            <p className="text-text-secondary text-xs leading-relaxed max-w-xs">
              Empowering the next generation of scholars with data-driven college insights and AI recommendations.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link to="/dashboard" className="hover:text-primary transition-colors">Colleges</Link></li>
              <li><Link to="/compare" className="hover:text-primary transition-colors">Comparison Tool</Link></li>
              <li><Link to="/shortlist" className="hover:text-primary transition-colors">My Shortlist</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Scholarships</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">Guide to Admissions</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Financial Aid 101</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Alumni Success</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Tech Stack</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Contact Us</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Support Center</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-xs">
          © {new Date().getFullYear()} UniSphere. All rights reserved. Designed for the future of education.
        </div>
      </div>
    </footer>
  );
}
