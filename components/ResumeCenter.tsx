"use client";

import { motion } from "framer-motion";

import {
  FileText,
  Download,
  Eye,
  BrainCircuit,
  Code2,
  Globe,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import { portfolio } from "@/data/portfolio";

const resumeStyles = [
  {
    icon: FileText,
    color: "text-purple-400",
    background: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
  {
    icon: BrainCircuit,
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    icon: Code2,
    color: "text-yellow-400",
    background: "bg-yellow-500/10",
    border: "border-yellow-500/20",
  },
  {
    icon: Globe,
    color: "text-pink-400",
    background: "bg-pink-500/10",
    border: "border-pink-500/20",
  },
];

export default function ResumeCenter() {
  return (
    <section
      id="resumes"
      className="relative py-24 px-6 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 text-purple-400 mb-4">

            <FileText size={18} />

            <span className="text-sm tracking-widest">
              07 / RESUME CENTER
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            One Developer.{" "}

            <span className="gradient-text">
              Multiple Strengths.
            </span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl">
            Explore role-specific versions of my resume,
            tailored to different technical opportunities.
          </p>
        </motion.div>

        {/* Resume Cards */}

        <div className="grid md:grid-cols-2 gap-6">

          {portfolio.resumes.map((resume, index) => {
            const style =
              resumeStyles[index % resumeStyles.length];

            const Icon = style.icon;

            return (
              <motion.article
                key={resume.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-card rounded-3xl p-7 md:p-8
                relative overflow-hidden
                hover:border-purple-500/40 transition"
              >

                <div
                  className={`absolute -top-16 -right-16
                  w-48 h-48 rounded-full blur-3xl
                  ${style.background}`}
                />

                <div className="relative z-10">

                  <div className="flex items-center justify-between mb-6">

                    <div
                      className={`w-16 h-16 rounded-2xl
                      flex items-center justify-center
                      border ${style.border}
                      ${style.background}`}
                    >
                      <Icon
                        size={30}
                        className={style.color}
                      />
                    </div>

                    {index === 0 ? (
                      <span className="flex items-center gap-2
                      px-3 py-1.5 rounded-full text-xs
                      bg-green-500/10 text-green-400
                      border border-green-500/20">

                        <Sparkles size={14} />

                        Primary Resume
                      </span>
                    ) : (
                      <span className="text-xs font-mono text-gray-500">
                        PDF DOCUMENT
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold">

                    {resume.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed mt-4">

                    {resume.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-7">

                    {/* Preview */}

                    <motion.a
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      href={resume.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2
                      px-5 py-3 rounded-xl text-sm
                      bg-white/5 border border-white/10
                      hover:border-purple-500/50 transition"
                    >
                      <Eye size={18} />

                      Preview

                      <ArrowUpRight size={15} />
                    </motion.a>

                    {/* Download */}

                    <motion.a
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      href={resume.file}
                      download
                      className={`flex items-center gap-2
                      px-5 py-3 rounded-xl text-sm border
                      ${style.background}
                      ${style.border}
                      ${style.color}`}
                    >
                      <Download size={18} />

                      Download PDF
                    </motion.a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Information Card */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-7 mt-6
          flex flex-col md:flex-row items-start
          md:items-center justify-between gap-5"
        >
          <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-xl
            bg-purple-500/10 flex items-center justify-center shrink-0">

              <Sparkles
                size={24}
                className="text-purple-400"
              />
            </div>

            <div>
              <h4 className="font-semibold">
                Open to New Opportunities
              </h4>

              <p className="text-sm text-gray-400 mt-1">
                Available for fresher and entry-level technical roles.
              </p>
            </div>
          </div>

          <a
            href={`mailto:${portfolio.email}`}
            className="px-5 py-3 rounded-xl
            bg-purple-500/15 border border-purple-500/30
            text-purple-300 text-sm
            hover:bg-purple-500/25 transition"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}