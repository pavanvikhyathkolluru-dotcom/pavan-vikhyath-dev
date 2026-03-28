import React from 'react';
import { Code2, Globe, Mail, Heart } from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => {
  return (
    <footer className="bg-background border-t border-surface py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <Link to="home" smooth={true} duration={800} className="cursor-pointer">
            <h2 className="text-2xl font-bold tracking-tighter mb-2">
              Pavan<span className="text-primary">.dev</span>
            </h2>
          </Link>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Pavan Vikhyath Kolluru. All rights reserved.
          </p>
        </div>

        <div className="flex space-x-6">
          <a href="#" className="w-12 h-12 rounded-full bg-surface-light border border-surface flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all hover:glow-effect group">
            <Code2 size={20} className="group-hover:scale-110 transition-transform" />
          </a>
          <a href="#" className="w-12 h-12 rounded-full bg-surface-light border border-surface flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all hover:glow-effect group">
            <Globe size={20} className="group-hover:scale-110 transition-transform" />
          </a>
          <a href="#" className="w-12 h-12 rounded-full bg-surface-light border border-surface flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all hover:glow-effect group">
            <Mail size={20} className="group-hover:scale-110 transition-transform" />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
