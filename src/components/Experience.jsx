import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase } from 'lucide-react';

const experiences = [
  {
    role: "Associate Software Engineer",
    company: "Sagarsoft",
    duration: "Present",
    description: "Actively contributing to enterprise-level backend applications. Designing robust REST APIs and optimizing database interactions to improve performance across services."
  },
  {
    role: "Trainee Software Engineer",
    company: "Sagarsoft",
    duration: "Previous Role",
    description: "Received rigorous training in Java and Spring ecosystem. Shadowed senior developers, contributed to bug fixes, and participated in Agile development cycles."
  },
  {
    role: "Software Engineering Intern",
    company: "Sagarsoft",
    duration: "Initial Phase",
    description: "Started my professional journey learning full-stack fundamentals, version control, and writing clean, maintainable unit tests."
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-16 md:py-24 bg-background relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-16 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">Professional Experience</h2>
          <p className="text-gray-400 text-lg">My journey and career progression at Sagarsoft.</p>
        </motion.div>

        <div className="relative border-l-2 border-surface-light ml-4 md:ml-0 md:pl-0">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              className="mb-12 ml-8 md:ml-0 relative w-full md:odd:pr-12 md:even:pl-12 md:even:ml-auto md:w-1/2 md:odd:text-right"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <div 
                className={`absolute top-4 -left-10 md:left-auto ${index % 2 === 0 ? "md:-right-3" : "md:-left-3"} w-6 h-6 rounded-full bg-surface border-4 border-primary z-10 flex items-center justify-center glow-effect`}
              >
                <div className="w-2 h-2 bg-black rounded-full" />
              </div>

              <div className="bg-surface-light p-6 md:p-8 rounded-2xl border border-surface hover:border-primary/40 transition-all hover:shadow-[0_0_20px_rgba(28,231,131,0.05)] text-left group">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-primary transition-colors">{exp.role}</h3>
                  <span className="flex items-center text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                    <Calendar size={14} className="mr-1" />
                    {exp.duration}
                  </span>
                </div>
                
                <h4 className="flex items-center text-base sm:text-lg text-gray-300 font-semibold mb-4">
                  <Briefcase size={18} className="mr-2 text-primary shrink-0" />
                  {exp.company}
                </h4>
                
                <p className="text-gray-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
          {/* Timeline Center Line for Desktop */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-0.5 bg-surface-light -translate-x-1/2 -z-10" />
        </div>
      </div>
    </section>
  );
};

export default Experience;
