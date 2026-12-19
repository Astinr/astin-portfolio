"use client";

import { motion } from "framer-motion";

import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
  Award,
} from "lucide-react";

import { portfolio } from "@/data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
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

            <GraduationCap size={18} />

            <span className="text-sm tracking-widest">
              04 / EDUCATION
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            Academic{" "}

            <span className="gradient-text">
              Journey.
            </span>
          </h2>

          <p className="text-gray-400 mt-4">
            The foundation behind my technical knowledge.
          </p>
        </motion.div>

        {/* Education Cards */}

        <div className="grid lg:grid-cols-2 gap-6">

          {portfolio.education.map((item, index) => (
            <motion.article
              key={item.degree}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-3xl p-8
              relative overflow-hidden
              hover:border-purple-500/50 transition"
            >

              <div className="absolute -top-16 -right-16
              w-48 h-48 rounded-full bg-purple-500/10 blur-3xl" />

              <div className="relative z-10">

                <div className="flex justify-between items-start mb-7">

                  <div className="w-16 h-16 rounded-2xl
                  bg-purple-500/15 flex items-center justify-center">

                    <GraduationCap
                      size={34}
                      className="text-purple-400"
                    />
                  </div>

                  <span className="px-4 py-2 rounded-full
                  bg-purple-500/10 border border-purple-500/20
                  text-purple-300 text-sm">

                    {item.shortName}
                  </span>
                </div>

                <h3 className="text-2xl font-bold">
                  {item.degree}
                </h3>

                <div className="flex items-start gap-3 mt-5 text-gray-300">

                  <BookOpen
                    size={20}
                    className="text-purple-400 shrink-0"
                  />

                  {item.institution}
                </div>

                <div className="flex flex-wrap gap-5 mt-5 text-sm text-gray-400">

                  <span className="flex items-center gap-2">

                    <CalendarDays size={17} />

                    {item.duration}
                  </span>

                  <span className="flex items-center gap-2">

                    <MapPin size={17} />

                    {item.location}
                  </span>
                </div>

                <p className="text-gray-400 leading-relaxed mt-6">
                  {item.description}
                </p>

                {/* Animated Academic Percentage */}

                <div className="mt-7 p-5 rounded-2xl
                bg-white/5 border border-white/10">

                  <div className="flex items-center justify-between gap-3 mb-4">

                    <div className="flex items-center gap-2 text-gray-400 text-sm">

                      <Award
                        size={20}
                        className="text-green-400 shrink-0"
                      />

                      Academic Percentage
                    </div>

                    <span className="text-2xl font-bold text-green-400">
                      {item.percentage}
                    </span>
                  </div>

                  <div
                    role="progressbar"
                    aria-label={`${item.shortName} academic percentage`}
                    aria-valuenow={parseFloat(item.percentage)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="w-full h-2 rounded-full bg-white/10 overflow-hidden"
                  >

                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: item.percentage,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        delay: 0.2,
                      }}
                      className="h-full rounded-full
                      bg-linear-to-r from-purple-500 to-cyan-400"
                    />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}