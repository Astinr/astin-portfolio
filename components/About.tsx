"use client";

import { motion } from "framer-motion";
import {
  User,
  Code2,
  BrainCircuit,
  GraduationCap,
  MapPin,
  Terminal,
  Sparkles,
} from "lucide-react";

import { portfolio } from "@/data/portfolio";

const stats = [
  {
    icon: Code2,
    value: `${portfolio.projects.length}`,
    label: "Featured Projects",
    color: "text-purple-400",
  },
  {
    icon: BrainCircuit,
    value: `${new Set(
      portfolio.skills.flatMap((skill) => skill.technologies)
    ).size}`,
    label: "Technologies",
    color: "text-cyan-400",
  },
  {
    icon: GraduationCap,
    value: "MCA",
    label: "Graduate",
    color: "text-blue-400",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 px-6 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 text-purple-400 mb-4">
            <User size={18} />

            <span className="text-sm tracking-widest">
              01 / ABOUT ME
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold">
            Beyond the{" "}
            <span className="gradient-text">
              Code.
            </span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl">
            Developer by passion. Innovator by curiosity.
            Always exploring what technology can achieve.
          </p>
        </motion.div>

        {/* Bento Grid */}

        <div className="grid lg:grid-cols-5 gap-6">

          {/* Introduction Card */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass-card rounded-3xl
            p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20
            w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />

            <div className="relative z-10">

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl
                bg-purple-500/15 flex items-center justify-center">
                  <Sparkles
                    size={24}
                    className="text-purple-400"
                  />
                </div>

                <span className="text-purple-400 font-medium">
                  A little about myself
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Hello, I&apos;m{" "}

                <span className="gradient-text">
                  Astin.
                </span>
              </h3>

              <p className="text-gray-300 leading-loose">
                {portfolio.about}
              </p>

              <div className="flex flex-wrap items-center gap-5 mt-8">

                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin
                    size={18}
                    className="text-purple-400"
                  />

                  {portfolio.location}
                </div>

                <div className="flex items-center gap-2 text-green-400">
                  <span className="w-2 h-2 rounded-full
                  bg-green-400 animate-pulse" />

                  {portfolio.availability}
                </div>
              </div>

              {/* Interests */}

              <div className="mt-8">

                <h4 className="text-sm text-gray-400 mb-4">
                  Areas of Interest
                </h4>

                <div className="flex flex-wrap gap-2">

                  {portfolio.interests.map((interest) => (
                    <motion.span
                      key={interest}
                      whileHover={{ scale: 1.05 }}
                      className="px-3 py-2 rounded-lg text-xs
                      bg-purple-500/10
                      border border-purple-500/20
                      text-purple-300"
                    >
                      {interest}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Python Code Editor */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 glass-card
            rounded-3xl overflow-hidden min-w-0"
          >

            {/* Editor Header */}

            <div className="flex items-center justify-between
            px-5 py-4 bg-white/5 border-b border-white/10">

              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Terminal size={15} />
                astin.py
              </div>
            </div>

            {/* Editor Content */}

            <div className="p-6 font-mono text-sm leading-8 overflow-x-auto">

              <p className="text-gray-500">
                # Meet the developer
              </p>

              <p>
                <span className="text-purple-400">
                  class
                </span>{" "}

                <span className="text-yellow-300">
                  Developer
                </span>:
              </p>

              <div className="pl-4">

                <p>
                  <span className="text-purple-400">
                    def
                  </span>{" "}

                  <span className="text-blue-400">
                    __init__
                  </span>
                  (self):
                </p>

                <div className="pl-4 text-gray-300">

                  <p>
                    self.name ={" "}
                    <span className="text-green-400">
                      &quot;{portfolio.name}&quot;
                    </span>
                  </p>

                  <p>
                    self.degree ={" "}
                    <span className="text-green-400">
                      &quot;MCA&quot;
                    </span>
                  </p>

                  <p className="mt-3">
                    self.skills = [
                  </p>

                  <div className="pl-4 text-green-400">
                    <p>&quot;Python&quot;,</p>
                    <p>&quot;Generative AI&quot;,</p>
                    <p>&quot;Machine Learning&quot;,</p>
                    <p>&quot;Full Stack&quot;,</p>
                    <p>&quot;Data Analytics&quot;</p>
                  </div>

                  <p>]</p>

                  <p className="mt-3">
                    self.passion ={" "}
                    <span className="text-green-400">
                      &quot;Innovation&quot;
                    </span>
                  </p>

                  <p>
                    self.open_to_work ={" "}
                    <span className="text-purple-400">
                      True
                    </span>
                  </p>
                </div>

                <p className="mt-4">
                  <span className="text-purple-400">
                    def
                  </span>{" "}

                  <span className="text-blue-400">
                    future
                  </span>
                  (self):
                </p>

                <p className="pl-4">
                  <span className="text-purple-400">
                    return
                  </span>{" "}

                  <span className="text-green-400">
                    &quot;Keep Building&quot;
                  </span>
                </p>
              </div>

              <p className="text-gray-500 mt-5">
                # Always learning...
              </p>

              <div className="flex items-center gap-2 mt-4">
                <span className="text-green-400">
                  &gt;&gt;&gt;
                </span>

                <span className="w-2 h-5 bg-green-400 animate-pulse" />
              </div>
            </div>
          </motion.div>

          {/* Statistics Cards */}

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-card rounded-3xl p-7
                hover:border-purple-500/50 transition"
              >
                <Icon
                  size={28}
                  className={stat.color}
                />

                <h3 className="text-3xl font-bold mt-5">
                  {stat.value}
                </h3>

                <p className="text-gray-400 text-sm mt-2">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}

          {/* Creative Quote Card */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="lg:col-span-2 glass-card rounded-3xl
            p-7 flex flex-col justify-center
            bg-linear-to-br from-purple-500/10 to-cyan-500/5"
          >
            <Sparkles
              size={28}
              className="text-purple-400 mb-4"
            />

            <h3 className="text-xl md:text-2xl font-bold">
              Turning curiosity into{" "}

              <span className="gradient-text">
                innovation.
              </span>
            </h3>

            <p className="text-sm text-gray-400 mt-3">
              Learn continuously. Build creatively.
              Solve meaningful problems.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}