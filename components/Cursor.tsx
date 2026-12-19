"use client";

import { useEffect, useState } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const cursorX = useSpring(mouseX, {
    stiffness: 300,
    damping: 25,
  });

  const cursorY = useSpring(mouseY, {
    stiffness: 300,
    damping: 25,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    );

    const updateDevice = () => {
      setEnabled(mediaQuery.matches);
    };

    updateDevice();

    mediaQuery.addEventListener("change", updateDevice);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        updateDevice
      );
    };
  }, []);

  useEffect(() => {
    if (!enabled || reduceMotion) return;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      setVisible(true);

      const target = event.target;

      if (target instanceof Element) {
        setHovering(
          Boolean(
            target.closest(
              "a, button, input, textarea, select, [role='button']"
            )
          )
        );
      }
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    document.documentElement.addEventListener(
      "mouseleave",
      handleMouseLeave
    );

    window.addEventListener(
      "blur",
      handleMouseLeave
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );

      window.removeEventListener(
        "blur",
        handleMouseLeave
      );
    };
  }, [enabled, reduceMotion, mouseX, mouseY]);

  if (!enabled || reduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999]"
    >

      {/* Cursor Dot */}

      <motion.div
        style={{
          left: mouseX,
          top: mouseY,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovering ? 0.5 : 1,
        }}
        className="fixed w-2 h-2 rounded-full
        bg-purple-400
        shadow-[0_0_15px_#a855f7]"
      />

      {/* Outer Cursor Ring */}

      <motion.div
        style={{
          left: cursorX,
          top: cursorY,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          opacity: visible ? 0.8 : 0,
          scale: hovering ? 1.6 : 1,
          borderColor: hovering
            ? "#22d3ee"
            : "#a855f7",
        }}
        className="fixed w-9 h-9 rounded-full
        border border-purple-400
        shadow-[0_0_15px_#a855f733]"
      />

      {/* Cursor Glow */}

      <motion.div
        style={{
          left: cursorX,
          top: cursorY,
          x: "-50%",
          y: "-50%",
        }}
        animate={{
          opacity: visible ? 0.15 : 0,
          scale: hovering ? 1.5 : 1,
        }}
        className="fixed w-24 h-24 rounded-full
        bg-purple-500 blur-2xl"
      />

    </div>
  );
}