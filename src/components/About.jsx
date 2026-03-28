import React from 'react';
import { motion } from 'framer-motion';
import { Award, Code, Terminal, Briefcase } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-surface relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">About Me</h2>
            <div className="h-[1px] bg-primary/30 flex-grow max-w-[200px]" />
          </div>
          <p className="text-gray-400 max-w-2xl text-base sm:text-lg">
            A snapshot of who I am, what I do, and the value I bring.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="space-y-6 text-gray-300 leading-relaxed text-base sm:text-lg"
          >
            <motion.p variants={itemVariants}>
              I'm <strong className="text-white font-semibold">Pavan Vikhyath Kolluru</strong>, an <strong className="text-primary font-medium">Associate Software Engineer</strong> with a deep passion for building robust backend systems, RESTful APIs, and scalable architectures.
            </motion.p>
            <motion.p variants={itemVariants}>
              Recently, I've been working extensively with <strong className="text-white">Java</strong> and <strong className="text-white">Spring Boot</strong> at Sagarsoft, transitioning from Intern to Trainee, and now serving as an Associate. I love taking complex business requirements and translating them into clean, efficient, and well-tested code.
            </motion.p>
            <motion.p variants={itemVariants}>
              Whether analyzing a massive codebase, squashing critical bugs, or learning the latest state-of-the-art frameworks, my goal is always to deliver software that makes a real impact.
            </motion.p>
          </motion.div>

          {/* Cards for Certifications / Leadership */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {/* Leadership Box */}
            <motion.div variants={itemVariants} className="bg-surface-light p-6 rounded-2xl border border-surface hover:border-primary/50 transition-colors group">
              <Award className="text-primary mb-4 w-8 h-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Leadership</h3>
              <p className="text-sm text-gray-400">
                Led multiple technical initiatives, mentored juniors, and championed clean code practices.
              </p>
            </motion.div>

            {/* Certifications Box */}
            <motion.div variants={itemVariants} className="bg-surface-light p-6 rounded-2xl border border-surface hover:border-primary/50 transition-colors group">
              <Code className="text-primary mb-4 w-8 h-8 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">Certifications</h3>
              <p className="text-sm text-gray-400">
                Certified in Java, Spring Boot, and cloud fundamentals, continuously expanding my skill set.
              </p>
            </motion.div>

            {/* Exp Box */}
            <motion.div variants={itemVariants} className="bg-surface-light p-6 rounded-2xl border border-surface hover:border-primary/50 transition-colors group sm:col-span-2 flex items-start gap-4">
              <div className="bg-background p-3 rounded-lg text-primary mt-1 group-hover:glow-effect transition-all">
                <Briefcase size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">Sagarsoft</h3>
                <p className="text-sm text-gray-400 mb-2">Associate Software Engineer</p>
                <p className="text-xs text-primary font-medium">Intern → Trainee → Associate</p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
