"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

import { portfolio } from "@/data/portfolio";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Resume", href: "#resumes" },
  { name: "Contact", href: "#contact" },
];
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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
          href="#home" onClick={() => setIsOpen(false)}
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

        {/* Mobile Menu Button */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="lg:hidden text-white p-3 -mr-3"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Navigation */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: 0.12 }}
            className="lg:hidden bg-[#0b0b18]
            border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col gap-2 p-6 max-h-[calc(100dvh-80px)] overflow-y-auto overscroll-contain">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    const section = document.getElementById(link.href.slice(1));
                    if (!section) return;
                    event.preventDefault();
                    setIsOpen(false);
                    window.history.pushState(null, "", link.href);
                    section.scrollIntoView({ behavior: "instant" });
                  }}
                  className="block py-3 text-gray-300 hover:text-purple-400 touch-manipulation"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}