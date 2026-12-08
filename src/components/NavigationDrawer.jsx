"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Link from "next/link";
import { FlaskConical, Home, Info, Microscope, X } from "lucide-react";
import { laboratories } from "@/lib/laboratories";

const NavigationDrawer = ({ isOpen, onClose }) => {
  const reduceMotion = useReducedMotion();

  // Prevent background scrolling and handle Escape
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Background overlay */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
          />

          {/* Navigation drawer */}
          <motion.aside
            key="drawer"
            id="navigation-drawer"
            aria-label="Navigation menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "tween",
              duration: reduceMotion ? 0 : 0.35,
              ease: "easeInOut",
            }}
            className="fixed top-0 right-0 z-[110] h-dvh w-[85%] max-w-sm bg-base-100 shadow-2xl overflow-y-auto flex flex-col"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between p-5 border-b border-base-300">
              <h2 className="text-xl font-bold">
                Navigation
              </h2>

              <button
                type="button"
                onClick={onClose}
                className="btn btn-ghost btn-circle"
                aria-label="Close navigation"
                autoFocus
              >
                <X size={24} />
              </button>
            </div>

            {/* Navigation links */}
            <nav className="flex-1 p-4">
              <ul className="menu w-full gap-2">

                <li>
                  <Link href="/" onClick={onClose}>
                    <Home size={20} />
                    Home
                  </Link>
                </li>

                <li className="mt-4">
                  <Link href="/labs" onClick={onClose}>
                    <FlaskConical size={20} aria-hidden="true" />
                    Laboratories
                  </Link>
                </li>

                {Object.values(laboratories).map((lab) => (
                  <li key={lab.href}>
                    <Link href={lab.href} onClick={onClose}>
                      <lab.icon size={20} />
                      {lab.name}
                    </Link>
                  </li>
                ))}

                <li className="mt-4 border-t border-base-300 pt-4">
                  <Link href="/experiments" onClick={onClose}>
                    <FlaskConical size={20} aria-hidden="true" />
                    Experiments
                  </Link>
                </li>

                <li>
                  <Link href="/research" onClick={onClose}>
                    <Microscope size={20} aria-hidden="true" />
                    Research
                  </Link>
                </li>

                <li>
                  <Link href="/about" onClick={onClose}>
                    <Info size={20} />
                    About
                  </Link>
                </li>

              </ul>
            </nav>

            {/* Drawer footer */}
            <div className="p-5 border-t border-base-300">
              <p className="text-sm font-semibold">
                Nilsankar&apos;s Lab
              </p>

              <p className="text-xs opacity-60 mt-1">
                Explore. Experiment. Discover.
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default NavigationDrawer;
