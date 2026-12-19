"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa";

import { portfolio } from "@/data/portfolio";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certifications" },
  { name: "Resumes", href: "#resumes" },
  { name: "Terminal", href: "#terminal" },
  { name: "Contact", href: "#contact" },
];
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleMobileNavigation = (href: string) => {
    setIsOpen(false);

    setTimeout(() => {
      const section = document.getElementById(
        href.replace("#", "")
      );

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        window.history.replaceState(null, "", href);
      }
    }, 300);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 w-full z-50
      border-b border-white/10
      bg-[#050510]/70 backdrop-blur-xl"
    >
      <nav
        className="max-w-7xl mx-auto px-6
        h-20 flex items-center justify-between"
      >

        {/* Logo */}

        <a
          href="#home"
          className="text-2xl font-bold gradient-text"
        >
          {portfolio.logo}
        </a>

        {/* Desktop Navigation */}

        <div className="hidden lg:flex items-center gap-8">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-gray-400
              hover:text-purple-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* GitHub Button */}

        <a
          href={portfolio.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-2
          px-5 py-2.5 rounded-xl
          border border-purple-500/40
          hover:bg-purple-500/10 transition"
        >
          <Github size={18} />

          GitHub
        </a>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="lg:hidden text-white"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Navigation */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0b0b18]
            border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col gap-5 p-6
max-h-[calc(100dvh-80px)] overflow-y-auto
overscroll-contain">

              {links.map((link) => (
  <a
    key={link.name}
    href={link.href}
    onClick={(event) => {
      event.preventDefault();
      handleMobileNavigation(link.href);
    }}
    className="text-gray-300 hover:text-purple-400
    block py-1 touch-manipulation"
  >
    {link.name}
  </a>
))}

              <a
                href={portfolio.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300"
              >
                <Github size={20} />

                GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}