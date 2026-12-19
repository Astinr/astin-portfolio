"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Background() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      <div className="absolute inset-0 grid-background opacity-60" />

      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, 100, 0],
                y: [0, 80, 0],
                scale: [1, 1.2, 1],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-32 -left-32
        w-[500px] h-[500px] rounded-full
        bg-purple-700/20 blur-[130px]"
      />

      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, -100, 0],
                y: [0, -80, 0],
                scale: [1, 1.3, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 right-0
        w-[500px] h-[500px] rounded-full
        bg-cyan-600/20 blur-[130px]"
      />

      <div
        className="absolute top-1/2 left-1/2
        -translate-x-1/2 -translate-y-1/2
        w-[400px] h-[400px] rounded-full
        bg-blue-600/10 blur-[150px]"
      />
    </div>
  );
}