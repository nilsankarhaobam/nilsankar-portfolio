"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, FlaskConical } from "lucide-react";

const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-base-100">

      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#1683AE]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">

        <div className="flex flex-col items-center text-center">

          {/* Animated Atom */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.8 }}
            className="mb-8"
          >
            <svg
              viewBox="0 0 240 240"
              className="w-48 h-48 md:w-64 md:h-64"
              aria-hidden="true"
            >

              {/* Electron orbits */}
              {[0, 60, 120].map((angle) => (
                <ellipse
                  key={angle}
                  cx="120"
                  cy="120"
                  rx="38"
                  ry="100"
                  transform={`rotate(${angle} 120 120)`}
                  fill="none"
                  stroke="#1683AE"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
              ))}

              {/* Orbiting electrons */}
              {[0, 60, 120].map((angle, index) => (
                <g
                  key={angle}
                  transform={`rotate(${angle} 120 120)`}
                >
                  <motion.circle
                    r="5"
                    fill={index === 1 ? "#1683AE" : "#ED1C24"}
                    animate={{
                      cx: reduceMotion
                        ? 120
                        : [120, 158, 120, 82, 120],
                      cy: reduceMotion
                        ? 20
                        : [20, 120, 220, 120, 20],
                    }}
                    transition={{
                      duration: 4 + index,
                      repeat: reduceMotion ? 0 : Infinity,
                      ease: "linear",
                    }}
                  />
                </g>
              ))}

              {/* Nucleus glow */}
              <motion.circle
                cx="120"
                cy="120"
                r="24"
                fill="#1683AE"
                animate={{
                  opacity: reduceMotion
                    ? 0.2
                    : [0.1, 0.35, 0.1],
                }}
                transition={{
                  duration: 2,
                  repeat: reduceMotion ? 0 : Infinity,
                }}
              />

              {/* Nucleus */}
              <circle
                cx="120"
                cy="120"
                r="12"
                fill="#1683AE"
              />

            </svg>
          </motion.div>

          {/* Introductory label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
            className="flex items-center gap-2 mb-5 text-sm font-medium text-[#1683AE]"
          >
            <FlaskConical size={18} />
            Interactive Learning Laboratory
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-tight"
          >
            Beyond Theory.

            <span className="block text-[#1683AE]">
              Learn by Doing.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.2,
            }}
            className="max-w-2xl mt-6 text-base md:text-lg opacity-70 leading-relaxed"
          >
            Explore science, technology, mathematics and business
            through interactive experiments, simulations and
            practical learning.
          </motion.p>

          {/* Explore button */}
          <motion.a
            href="/labs"
            whileHover={{ scale: reduceMotion ? 1 : 1.04 }}
            whileTap={{ scale: reduceMotion ? 1 : 0.97 }}
            className="btn bg-[#1683AE] hover:bg-[#126F94] text-white border-none mt-8 px-7"
          >
            Explore Laboratories
            <ArrowDown size={18} />
          </motion.a>

        </div>
      </div>
    </section>
  );
};

export default Hero;
