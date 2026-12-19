"use client";

import { motion } from "framer-motion";

import {
  Briefcase,
  CalendarDays,
  MapPin,
  ChevronRight,
  Code2,
} from "lucide-react";

import { portfolio } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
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

            <Briefcase size={18} />

            <span className="text-sm tracking-widest">
              03 / EXPERIENCE
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            Professional{" "}

            <span className="gradient-text">
              Journey.
            </span>
          </h2>

          <p className="text-gray-400 mt-4">
            Applying knowledge beyond the classroom.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative ml-3 pl-7 md:pl-12
        border-l-2 border-purple-500/30">

          {portfolio.experience.map((item, index) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative mb-8"
            >

              {/* Glowing Timeline Dot */}

              <div className="absolute -left-[39px]
              md:-left-[59px] top-9 w-5 h-5
              rounded-full bg-purple-500
              border-4 border-[#050510]
              shadow-[0_0_20px_#8b5cf6]" />

              <div className="glass-card rounded-3xl
              p-7 md:p-10 hover:border-purple-500/50 transition">

                <div className="flex flex-wrap items-start justify-between gap-5">

                  <div className="flex items-start gap-5">

                    <div className="w-14 h-14 shrink-0
                    rounded-2xl bg-purple-500/15
                    flex items-center justify-center">

                      <Briefcase
                        size={28}
                        className="text-purple-400"
                      />
                    </div>

                    <div>

                      <h3 className="text-xl md:text-2xl font-bold">
                        {item.role}
                      </h3>

                      <p className="text-purple-400 mt-2">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <span className="px-4 py-2 rounded-full
                  bg-green-500/10 border border-green-500/20
                  text-green-400 text-xs">

                    {item.type}
                  </span>
                </div>

                {/* Duration and Location */}

                <div className="flex flex-wrap gap-6 mt-7 text-sm text-gray-400">

                  <span className="flex items-center gap-2">

                    <CalendarDays size={17} />

                    {item.duration}
                  </span>

                  <span className="flex items-center gap-2">

                    <MapPin size={17} />

                    {item.location}
                  </span>
                </div>

                {/* Responsibilities */}

                <div className="mt-8 pt-7 border-t border-white/10">

                  <h4 className="font-semibold mb-6">
                    What I Worked On
                  </h4>

                  <div className="space-y-4">

                    {item.responsibilities.map((responsibility) => (
                      <div
                        key={responsibility}
                        className="flex items-start gap-3"
                      >

                        <ChevronRight
                          size={20}
                          className="text-purple-400 shrink-0"
                        />

                        <p className="text-gray-400 leading-relaxed">
                          {responsibility}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technology Stack */}

                <div className="mt-8 pt-7 border-t border-white/10">

                  <h4 className="flex items-center gap-3 font-semibold mb-5">

                    <Code2
                      size={20}
                      className="text-cyan-400"
                    />

                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-3">

                    {item.technologies.map((technology) => (
                      <motion.span
                        key={technology}
                        whileHover={{ scale: 1.06 }}
                        className="px-4 py-2 rounded-xl
                        text-sm bg-cyan-500/10
                        border border-cyan-500/20
                        text-cyan-300"
                      >

                        {technology}
                      </motion.span>
                    ))}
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