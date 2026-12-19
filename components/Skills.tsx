"use client";

import { motion } from "framer-motion";

import {
  Code2,
  BrainCircuit,
  Bot,
  Globe,
  Database,
  BarChart3,
  Layers,
} from "lucide-react";

import { portfolio } from "@/data/portfolio";

const cardStyles = [
  {
    icon: Code2,
    color: "text-purple-400",
    background: "bg-purple-500/10",
    border: "border-purple-500/20",
    badge: "text-purple-300",
    span: "lg:col-span-1",
  },
  {
    icon: BrainCircuit,
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    badge: "text-cyan-300",
    span: "lg:col-span-2",
  },
  {
    icon: Bot,
    color: "text-pink-400",
    background: "bg-pink-500/10",
    border: "border-pink-500/20",
    badge: "text-pink-300",
    span: "lg:col-span-1",
  },
  {
    icon: Globe,
    color: "text-blue-400",
    background: "bg-blue-500/10",
    border: "border-blue-500/20",
    badge: "text-blue-300",
    span: "lg:col-span-1",
  },
  {
    icon: Database,
    color: "text-green-400",
    background: "bg-green-500/10",
    border: "border-green-500/20",
    badge: "text-green-300",
    span: "lg:col-span-1",
  },
  {
    icon: BarChart3,
    color: "text-orange-400",
    background: "bg-orange-500/10",
    border: "border-orange-500/20",
    badge: "text-orange-300",
    span: "lg:col-span-3",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 px-6 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 text-purple-400 mb-4">
            <Layers size={18} />

            <span className="text-sm tracking-widest">
              02 / TECHNICAL SKILLS
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            My Technical{" "}

            <span className="gradient-text">
              Arsenal.
            </span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl">
            A collection of technologies, frameworks and tools
            I use to build intelligent digital experiences.
          </p>
        </motion.div>

        {/* Bento Grid */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {portfolio.skills.map((skill, index) => {
            const style =
              cardStyles[index % cardStyles.length];

            const Icon = style.icon;

            return (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className={`glass-card rounded-3xl p-7
                relative overflow-hidden group
                hover:border-purple-500/40
                transition-colors ${style.span}`}
              >

                {/* Background Glow */}

                <div
                  className={`absolute -top-16 -right-16
                  w-48 h-48 rounded-full blur-3xl
                  ${style.background}
                  group-hover:scale-150 transition-transform
                  duration-700`}
                />

                <div className="relative z-10">

                  <div className="flex items-center justify-between mb-6">

                    <div
                      className={`w-14 h-14 rounded-2xl
                      flex items-center justify-center
                      ${style.background}`}
                    >
                      <Icon
                        size={28}
                        className={style.color}
                      />
                    </div>

                    <span className="text-xs font-mono text-gray-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-6">
                    {skill.category}
                  </h3>

                  <div className="flex flex-wrap gap-3">

                    {skill.technologies.map((technology) => (
                      <motion.span
                        key={technology}
                        whileHover={{
                          scale: 1.08,
                          y: -2,
                        }}
                        className={`px-4 py-2 rounded-xl
                        text-sm border cursor-default
                        ${style.background}
                        ${style.border}
                        ${style.badge}`}
                      >
                        {technology}
                      </motion.span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 mt-7 text-xs text-gray-500">

                    <span
                      className={`w-2 h-2 rounded-full bg-current ${style.color}`}
                    />

                    {skill.technologies.length} Technologies
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}