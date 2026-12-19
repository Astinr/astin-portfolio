"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderKanban,
  ArrowUpRight,
  ExternalLink,
  BrainCircuit,
  Code2,
  Sparkles,
  ChevronDown,
  CheckCircle2,
  Layers,
} from "lucide-react";

import { FaGithub as Github } from "react-icons/fa";
import { portfolio } from "@/data/portfolio";

const categories = [
  "All",
  ...new Set(portfolio.projects.map((project) => project.category)),
];

const projectStyles = [
  {
    icon: BrainCircuit,
    color: "text-purple-400",
    background: "bg-purple-500/10",
    gradient: "from-purple-600/20 to-blue-600/5",
    border: "border-purple-500/20",
  },
  {
    icon: Sparkles,
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
    gradient: "from-cyan-600/20 to-blue-600/5",
    border: "border-cyan-500/20",
  },
  {
    icon: Code2,
    color: "text-pink-400",
    background: "bg-pink-500/10",
    gradient: "from-pink-600/20 to-purple-600/5",
    border: "border-pink-500/20",
  },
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
              05 / FEATURED PROJECTS
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            Ideas Into{" "}

            <span className="gradient-text">
              Reality.
            </span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl">
            Exploring the intersection of artificial intelligence,
            software development and real-world problem solving.
          </p>
        </motion.div>

        {/* Category Filters */}

        <div className="flex flex-wrap gap-3 mb-10">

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
              className={`px-5 py-2.5 rounded-xl text-sm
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
              const originalIndex =
                portfolio.projects.findIndex(
                  (item) => item.id === project.id
                );

              const style =
                projectStyles[
                  originalIndex % projectStyles.length
                ];

              const Icon = style.icon;

              const isExpanded =
                expandedProject === project.id;

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 30, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  className={`glass-card rounded-3xl
                  overflow-hidden group
                  hover:border-purple-500/40 transition-colors
                  ${
                    project.featured &&
                    activeCategory === "All"
                      ? "md:col-span-2"
                      : ""
                  }`}
                >

                  {/* Project Visual */}

                  <div
                    className={`relative h-56 overflow-hidden
                    bg-linear-to-br ${style.gradient}
                    flex items-center justify-center`}
                  >

                    <div className="absolute inset-0 grid-background opacity-30" />

                    <div className="absolute w-48 h-48
                    rounded-full bg-purple-500/10 blur-3xl" />

                    <div className="absolute top-5 left-5 z-10">

                      <span
                        className={`px-3 py-1.5 rounded-full
                        text-xs border ${style.border}
                        ${style.background} ${style.color}`}
                      >
                        {project.category}
                      </span>
                    </div>

                    {project.featured && (
                      <div className="absolute top-5 right-5
                      flex items-center gap-2 px-3 py-1.5
                      rounded-full bg-yellow-500/10
                      border border-yellow-500/20
                      text-yellow-300 text-xs">

                        <Sparkles size={14} />

                        Featured
                      </div>
                    )}

                    <motion.div
                      whileHover={{
                        scale: 1.15,
                        rotate: 5,
                      }}
                      className={`relative w-28 h-28 rounded-3xl
                      border ${style.border}
                      ${style.background}
                      flex items-center justify-center
                      backdrop-blur-xl`}
                    >
                      <Icon
                        size={55}
                        className={style.color}
                      />
                    </motion.div>

                    <span className="absolute bottom-5 right-5
                    text-gray-500 text-sm font-mono">

                      {project.year}
                    </span>
                  </div>

                  {/* Project Content */}

                  <div className="p-7 md:p-8">

                    <div className="flex items-start justify-between gap-4">

                      <div>
                        <h3 className="text-2xl font-bold
                        group-hover:text-purple-300 transition">

                          {project.title}
                        </h3>

                        <p className={`text-sm mt-2 ${style.color}`}>
                          {project.subtitle}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={24}
                        className="text-gray-500 shrink-0
                        group-hover:text-purple-400 transition"
                      />
                    </div>

                    <p className="text-gray-400 leading-relaxed mt-5">
                      {project.description}
                    </p>

                    {/* Technologies */}

                    <div className="flex items-center gap-2 mt-7 mb-4">

                      <Layers
                        size={17}
                        className="text-purple-400"
                      />

                      <span className="text-sm text-gray-400">
                        Technology Stack
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">

                      {project.technologies.map((technology) => (
                        <motion.span
                          key={technology}
                          whileHover={{ scale: 1.07 }}
                          className={`px-3 py-1.5 rounded-lg
                          text-xs border ${style.border}
                          ${style.background} ${style.color}`}
                        >
                          {technology}
                        </motion.span>
                      ))}
                    </div>

                    {/* Expandable Features */}

                    <button
                      onClick={() =>
                        setExpandedProject(
                          isExpanded ? null : project.id
                        )
                      }
                      aria-expanded={isExpanded}
                      className="flex items-center gap-2 mt-7
                      text-sm text-purple-400 hover:text-purple-300
                      cursor-pointer"
                    >
                      {isExpanded
                        ? "Hide Project Details"
                        : "Explore Project Details"}

                      <motion.span
                        animate={{
                          rotate: isExpanded ? 180 : 0,
                        }}
                      >
                        <ChevronDown size={17} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>

                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 space-y-4">

                            <h4 className="font-semibold">
                              Key Features
                            </h4>

                            {project.features.map((feature) => (
                              <div
                                key={feature}
                                className="flex items-start gap-3"
                              >
                                <CheckCircle2
                                  size={18}
                                  className="text-green-400 shrink-0 mt-1"
                                />

                                <p className="text-sm text-gray-400
                                leading-relaxed">

                                  {feature}
                                </p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Project Links */}

                    {(project.github || project.demo) && (
                      <div className="flex flex-wrap gap-3 mt-7
                      pt-6 border-t border-white/10">

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2
                            px-4 py-2.5 rounded-xl text-sm
                            bg-white/5 border border-white/10
                            hover:border-purple-500/50 transition"
                          >
                            <Github size={18} />

                            Source Code
                          </a>
                        )}

                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2
                            px-4 py-2.5 rounded-xl text-sm
                            bg-purple-500/15
                            border border-purple-500/30
                            text-purple-300
                            hover:bg-purple-500/25 transition"
                          >
                            <ExternalLink size={17} />

                            Live Demo
                          </a>
                        )}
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