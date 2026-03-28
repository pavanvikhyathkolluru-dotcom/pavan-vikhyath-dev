import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowRight, ChevronDown } from 'lucide-react';
import heroImage from '../assets/hero.png';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full text-center md:text-left flex flex-col md:flex-row items-center justify-between z-10">
        
        {/* Text Content */}
        <motion.div 
          className="md:w-3/5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-block px-4 py-1.5 rounded-full bg-surface-light border border-surface text-primary text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Available for new opportunities
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-4 leading-tight">
            Pavan <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-hover drop-shadow-[0_0_15px_rgba(28,231,131,0.3)]">
              Vikhyath Kolluru
            </span>
          </h1>
          
          <motion.h2 
            className="text-lg sm:text-xl md:text-2xl text-gray-300 font-medium mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Associate Software Engineer | Java & Spring Boot Developer
          </motion.h2>

          <motion.p 
            className="text-gray-400 max-w-xl text-base sm:text-lg mb-10 mx-auto md:mx-0 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Building scalable backend systems with clean and efficient code. 
            Passionate about modern architectures and solving complex problems.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <Link to="projects" smooth={true} duration={800} offset={-80}>
              <button className="w-full sm:w-auto px-8 py-3.5 bg-primary text-black font-semibold rounded-full hover:bg-primary-hover transition-all glow-effect flex items-center justify-center gap-2 group">
                View Projects 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link to="contact" smooth={true} duration={800} offset={-80}>
              <button className="w-full sm:w-auto px-8 py-3.5 bg-transparent border-2 border-surface-light hover:border-primary text-white font-medium rounded-full transition-all flex items-center justify-center">
                Contact Me
              </button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Abstract Visual / Image Placeholder */}
        <motion.div 
          className="hidden md:flex md:w-2/5 justify-end"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <div className="relative w-72 h-96 rounded-2xl bg-surface-light border border-surface overflow-hidden glow-effect flex items-center justify-center group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none"/>
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-pulse"/>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}/>
            <img 
              src={heroImage} 
              alt="Pavan Vikhyath Kolluru" 
              className="w-full h-full object-cover relative z-10"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-gray-500 text-sm mb-2 font-medium tracking-widest uppercase">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }} 
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="text-primary opacity-70" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
