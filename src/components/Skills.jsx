import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: "Languages",
    items: [
      { name: "Java", level: 90 },
      { name: "Python", level: 80 },
      { name: "JavaScript", level: 75 },
      { name: "SQL", level: 85 }
    ]
  },
  {
    category: "Frameworks & Libs",
    items: [
      { name: "Spring Boot", level: 88 },
      { name: "Django", level: 70 },
      { name: "React", level: 75 },
      { name: "Hibernate/JPA", level: 80 }
    ]
  },
  {
    category: "Tools & Tech",
    items: [
      { name: "Git & GitHub", level: 90 },
      { name: "REST APIs", level: 95 },
      { name: "IntelliJ IDEA / VS Code", level: 95 },
      { name: "Postman", level: 90 },
      { name: "Docker", level: 65 }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 md:py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-16 text-center md:text-left flex flex-col md:flex-row items-center gap-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Technical Arsenal</h2>
          <div className="hidden md:block h-[1px] bg-primary/30 flex-grow ml-4 max-w-[400px]" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillsData.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              className="bg-surface-light rounded-2xl p-8 border border-surface hover:border-primary/30 transition-all hover:glow-effect"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <h3 className="text-xl sm:text-2xl font-bold mb-8 text-white flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                {skillGroup.category}
              </h3>

              <div className="space-y-6">
                {skillGroup.items.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-primary text-sm font-bold">{skill.level}%</span>
                    </div>
                    {/* Animated Progress Bar */}
                    <div className="w-full bg-background rounded-full h-2 overflow-hidden">
                      <motion.div
                        className="bg-gradient-to-r from-primary/60 to-primary h-full rounded-full relative"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (i * 0.1), ease: "easeOut" }}
                      >
                        <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/20 blur-[2px] -skew-x-12" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
