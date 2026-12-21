"use client";

import ProjectPreview from "./ProjectPreview";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderKanban,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

import { FaGithub as Github } from "react-icons/fa";
import { portfolio } from "@/data/portfolio";

const categories = [
  "All",
  ...new Set(portfolio.projects.map((project) => project.category)),
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const [expandedProject, setExpandedProject] =
    useState<string | number | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? portfolio.projects
      : portfolio.projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section
      id="projects"
      className="relative py-24 px-6 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 text-purple-400 mb-4">
            <FolderKanban size={18} />

            <span className="text-sm tracking-widest">
              02 / FEATURED PROJECTS
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            Featured{" "}

            <span className="gradient-text">
              Projects
            </span>
          </h2>
        </motion.div>

        {/* Category Filters */}

        <div className="grid grid-cols-[auto_1fr] gap-2 mb-6 sm:flex sm:flex-wrap sm:gap-3 sm:mb-10">

          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveCategory(category);
                setExpandedProject(null);
              }}
              aria-pressed={activeCategory === category}
              className={`min-h-11 px-2 py-2 rounded-xl text-xs sm:min-h-0 sm:px-5 sm:py-2.5 sm:text-sm
              border transition-all cursor-pointer
              ${
                activeCategory === category
                  ? "bg-purple-500/20 border-purple-500/50 text-purple-300"
                  : "bg-white/5 border-white/10 text-gray-400 hover:text-white"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* Projects Grid */}

        <motion.div
          layout
          className="grid md:grid-cols-2 gap-6 items-start"
        >
          <AnimatePresence mode="popLayout">

            {filteredProjects.map((project) => {
              const wide = project.featured || filteredProjects.length === 1;
              const open = expandedProject === project.id;

              return (
                <motion.article key={project.id} layout
                  initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
                  className={`glass-card rounded-3xl overflow-hidden hover:border-purple-500/40 ${wide ? "md:col-span-2 lg:grid lg:grid-cols-2" : ""}`}>
                  <ProjectPreview id={project.id} />
                  <div className="p-5 md:p-8 min-w-0">
                    <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
                      {project.featured && <span className="text-amber-300 uppercase tracking-widest">Flagship project</span>}
                      <span className="text-purple-300">{project.category}</span>
                      <span className="ml-auto text-gray-400">{project.year}</span>
                    </div>
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <p className="text-sm text-cyan-200 mt-1">{project.subtitle}</p>
                    <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                      {[
                        ["Problem", project.problem],
                        ["My contribution", project.contribution],
                        ["How it works", project.scope],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt className="font-semibold">{label}</dt>
                          <dd className="text-gray-300">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="flex flex-wrap items-center gap-4 mt-6 border-t border-white/10 pt-5 text-sm">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/20 hover:border-purple-400">
                          <Github size={18} /> GitHub repository
                        </a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                          <ExternalLink size={17} /> Live demo
                        </a>
                      )}
                      <button type="button" aria-expanded={open} onClick={() => setExpandedProject(open ? null : project.id)}
                        className="cursor-pointer text-purple-300 hover:text-purple-200 py-2">
                        {open ? "Hide details −" : "Technical details +"}
                      </button>
                    </div>
                    {open && (
                      <div className="mt-4 text-sm">
                        {project.technologies.length > 0 && (
                          <ul aria-label="Technology stack" className="flex flex-wrap gap-2 mb-4">
                            {project.technologies.map(tech => (
                              <li key={tech} className="rounded-lg px-3 py-1 bg-purple-500/10 text-purple-200">{tech}</li>
                            ))}
                          </ul>
                        )}
                        <ul className="list-disc pl-5 space-y-2 marker:text-cyan-300 text-gray-300">
                          {project.features.map(feature => <li key={feature}>{feature}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* GitHub Profile Button */}

        <div className="flex justify-center mt-12">

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={portfolio.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-7 py-3.5
            rounded-xl border border-purple-500/30
            bg-purple-500/10 text-purple-300
            hover:bg-purple-500/20 transition"
          >
            <Github size={21} />

            Explore My GitHub

            <ArrowUpRight size={18} />
          </motion.a>
        </div>
      </div>
    </section>
  );
}