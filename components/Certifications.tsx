"use client";

import { motion } from "framer-motion";

import {
  Award,
  ShieldCheck,
  BrainCircuit,
  Monitor,
  CalendarDays,
  ExternalLink,
  BadgeCheck,
} from "lucide-react";

import { portfolio } from "@/data/portfolio";

const certificateStyles = [
  {
    icon: Monitor,
    color: "text-blue-400",
    background: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
  {
    icon: BrainCircuit,
    color: "text-purple-400",
    background: "bg-purple-500/10",
    border: "border-purple-500/20",
  },
  {
    icon: ShieldCheck,
    color: "text-cyan-400",
    background: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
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

            <Award size={18} />

            <span className="text-sm tracking-widest">
              06 / CERTIFICATIONS
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            Continuous{" "}

            <span className="gradient-text">
              Learning.
            </span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl">
            Professional certifications reflecting my commitment
            to expanding my technical knowledge.
          </p>
        </motion.div>

        {/* Certification Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {portfolio.certifications.map((certificate, index) => {
            const style =
              certificateStyles[
                index % certificateStyles.length
              ];

            const Icon = style.icon;

            return (
              <motion.article
                key={certificate.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="glass-card rounded-3xl p-7
                relative overflow-hidden group
                hover:border-purple-500/40 transition"
              >

                {/* Background Glow */}

                <div
                  className={`absolute -top-16 -right-16
                  w-48 h-48 rounded-full blur-3xl
                  ${style.background}`}
                />

                <div className="relative z-10">

                  <div className="flex items-center justify-between mb-7">

                    <div
                      className={`w-16 h-16 rounded-2xl
                      flex items-center justify-center
                      ${style.background}
                      border ${style.border}`}
                    >
                      <Icon
                        size={32}
                        className={style.color}
                      />
                    </div>

                    <BadgeCheck
                      size={26}
                      className="text-green-400"
                    />
                  </div>

                  <h3 className="text-xl font-bold leading-relaxed">

                    {certificate.title}
                  </h3>

                  <p className={`mt-3 text-sm ${style.color}`}>

                    {certificate.organization}
                  </p>

                  <div className="flex items-center gap-2
                  text-sm text-gray-400 mt-5">

                    <CalendarDays size={17} />

                    {certificate.date}
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/10">

                    {certificate.credential ? (
                      <a
                        href={certificate.credential}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2
                        text-sm text-purple-400 hover:text-purple-300"
                      >
                        View Credential

                        <ExternalLink size={16} />
                      </a>
                    ) : (
                      <span className="flex items-center gap-2
                      text-sm text-green-400">

                        <Award size={17} />

                        Certification Completed
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}