"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import {
  ArrowRight,
  Download,
  BrainCircuit,
  Code2,
  Sparkles,
  ChevronDown,
} from "lucide-react";

import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from "react-icons/fa";

import { portfolio } from "@/data/portfolio";

const technologies = [
  {
    title: "Artificial Intelligence",
    description: "ML · LLMs · Generative AI",
    icon: BrainCircuit,
    color: "text-purple-400",
  },
  {
    title: "Software Development",
    description: "Python · Full Stack",
    icon: Code2,
    color: "text-blue-400",
  },
  {
    title: "Innovation",
    description: "AI Agents · Automation",
    icon: Sparkles,
    color: "text-cyan-400",
  },
];
const Background3D = dynamic(
  () => import("@/components/Background3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-48 h-48 rounded-full bg-purple-500/10" />
      </div>
    ),
  }
);

const heroRoles = [portfolio.title, ...portfolio.roles];

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 80rem)");
    const resize = () => setWide(media.matches);
    resize();
    media.addEventListener("change", resize);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (hero.current) observer.observe(hero.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", resize);
    };
  }, []);

  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !inView) return;

    const interval = setInterval(() => {
      setRoleIndex(
        (previous) =>
          (previous + 1) % heroRoles.length
      );
    }, 2500);

    return () => clearInterval(interval);
  }, [reduceMotion, inView]);

  return (
    <section
      ref={hero} id="home"
      className="relative min-h-screen flex
      items-center justify-center px-6 pt-32 pb-24"
    >
      {/* Interactive 3D AI Visual */}

      {wide && inView && !reduceMotion && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[24%] h-[420px]
          pointer-events-none [mask-image:linear-gradient(to_right,transparent,black_35%)] opacity-70">
          <Background3D />
        </div>
      )}
      <div className="relative z-10 min-w-0 max-w-6xl mx-auto text-center">

        {/* Availability Badge */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-3
          px-5 py-2 rounded-full
          border border-green-500/20
          bg-green-500/5 mb-8"
        >
          <span className="relative flex h-3 w-3">
            <span
              className="animate-ping absolute
              inline-flex h-full w-full rounded-full
              bg-green-400 opacity-75"
            />

            <span
              className="relative inline-flex
              rounded-full h-3 w-3 bg-green-500"
            />
          </span>

          <span className="text-sm text-green-400">
            Available for Opportunities
          </span>
        </motion.div>

        {/* Introduction */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-purple-400 tracking-[0.3em]
          text-sm font-semibold mb-5"
        >
          HELLO WORLD, I&apos;M
        </motion.p>

        {/* Name */}

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-[clamp(2.25rem,12vw,3.5rem)] sm:text-7xl lg:text-[clamp(4rem,7.5vw,8rem)]
          font-black tracking-tight gradient-text"
        >
          {portfolio.name}
        </motion.h1>

        {/* Animated Roles */}

        <div
          className="h-24 mt-5 flex
          items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.h2
              key={roleIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="text-2xl md:text-4xl
              font-semibold text-white"
            >
              {heroRoles[roleIndex]}

              <span className="text-purple-500 animate-pulse">
                _
              </span>
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* Description */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="max-w-2xl mx-auto text-gray-200
          text-lg leading-relaxed"
        >
          {portfolio.description}
        </motion.p>

        {/* Buttons */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center
          gap-4 mt-10"
        >
          <a
            href="#projects"
            className="glow-button flex items-center
            justify-center gap-3 px-7 py-4
            rounded-xl font-semibold"
          >
            Explore Projects
            <ArrowRight size={20} />
          </a>

          <a
            href={portfolio.resume}
            download
            className="flex items-center justify-center
            gap-3 px-7 py-4 rounded-xl
            border border-white/15
            hover:border-purple-500
            hover:bg-purple-500/10 transition"
          >
            <Download size={20} />
            Download Resume
          </a>
        </motion.div>

        {/* Social Links */}

        <div className="flex justify-center gap-5 mt-8">
          <a
            href={portfolio.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="glass-card p-3 rounded-xl
            text-gray-400 hover:text-white
            hover:-translate-y-1 transition"
          >
            <Github size={24} />
          </a>

          {portfolio.linkedin && (
            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="glass-card p-3 rounded-xl
              text-gray-400 hover:text-blue-400
              hover:-translate-y-1 transition"
            >
              <Linkedin size={24} />
            </a>
          )}
        </div>

        {/* Technology Cards */}

        <div
          className="grid grid-cols-1 sm:grid-cols-3
          gap-4 max-w-3xl mx-auto mt-14"
        >
          {technologies.map((technology, index) => {
            const Icon = technology.icon;

            return (
              <motion.div
                key={technology.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.15 }}
                whileHover={{ y: -8 }}
                className="glass-card rounded-2xl p-6
                hover:border-purple-500/50 transition"
              >
                <Icon
                  size={34}
                  className={`mx-auto mb-4 ${technology.color}`}
                />

                <h3 className="font-semibold">
                  {technology.title}
                </h3>

                <p className="text-sm text-gray-400 mt-2">
                  {technology.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Scroll Indicator */}

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        animate={reduceMotion ? {} : { y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-5 left-1/2
        -translate-x-1/2 text-purple-400"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}