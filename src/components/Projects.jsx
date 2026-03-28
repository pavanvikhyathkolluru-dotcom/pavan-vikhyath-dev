import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Folder } from 'lucide-react';

const projects = [
  {
    title: "UPRR-SOA (Featured)",
    description: "Developed and maintained highly scalable backend services for Union Pacific Railroad. Implemented core business logic, automated workflows, and significantly improved enterprise asset management processes.",
    tech: ["Java", "Spring Boot", "Hibernate", "REST API", "Oracle DB"],
    featured: true,
  },
  {
    title: "E-Commerce Backend System",
    description: "Built a robust inventory and order management system. Implemented JWT authentication, role-based access control, and optimized complex SQL queries for faster data retrieval.",
    tech: ["Python", "Django", "PostgreSQL", "Redis"],
    featured: false,
  },
  {
    title: "Portfolio Website",
    description: "Designed and developed a premium, responsive portfolio interface using modern React principles, Tailwind CSS, and Framer Motion for highly interactive user experiences.",
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    featured: false,
  },
  {
    title: "Employee Management API",
    description: "A centralized API gateway for HR systems. Managed CRUD operations for thousands of employee records with strict validation pipelines and comprehensive unit testing.",
    tech: ["Java", "Spring MVC", "Postman", "JUnit"],
    featured: false,
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 md:py-24 bg-surface relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-16 flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Featured Projects</h2>
            <div className="hidden md:block h-[1px] w-24 bg-primary/30" />
          </div>
          <p className="text-gray-400 max-w-sm text-right md:text-left text-sm md:text-base">
            Showcasing some of my best work in backend architecture and full-stack development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className={`group relative bg-surface-light rounded-2xl p-8 border ${project.featured ? 'border-primary/50 glow-effect' : 'border-surface'} hover:border-primary transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden flex flex-col h-full`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Background Glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="flex justify-between items-start mb-6 z-10">
                <div className="p-3 bg-background rounded-xl text-primary border border-surface group-hover:border-primary/30 transition-colors">
                  <Folder size={28} />
                </div>
                <div className="flex space-x-3 items-center">
                  {project.featured && (
                    <span className="text-xs font-bold text-black bg-primary px-3 py-1 rounded-full uppercase tracking-wider">
                      Featured Work
                    </span>
                  )}
                  <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                    <Code2 size={22} />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                    <ExternalLink size={22} />
                  </a>
                </div>
              </div>

              <div className="z-10 flex-grow">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="z-10 mt-auto">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs font-medium text-gray-400 font-mono bg-background px-3 py-1.5 rounded-md border border-surface">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
