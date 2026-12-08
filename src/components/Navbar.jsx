"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { FlaskConical, Menu } from "lucide-react";
import Image from "next/image";
import NavigationDrawer from "./NavigationDrawer";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 bg-base-100 border-b border-base-300">

        <nav className="navbar max-w-7xl mx-auto px-4 py-3">

          {/* Brand */}
          <div className="flex-1">
            <Link href="/" className="flex items-center gap-3">

              <Image
                    src="/images/logo-main.png"
                    alt="Nilsankar's Lab Logo"
                    width={60}
                    height={60}
                    className="w-12 h-12 object-contain"
                    preload
                    />

              <div>
                <h1 className="text-lg font-bold">
                  Nilsankar&apos;s Lab
                </h1>

                <p className="text-xs opacity-70">
                  Explore. Experiment. Discover.
                </p>
              </div>

            </Link>
          </div>

          {/* Navbar controls */}
          <div className="flex items-center gap-1">

       

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="btn btn-ghost btn-circle"
              aria-label="Open navigation"
              aria-expanded={isOpen}
              aria-controls={isOpen ? "navigation-drawer" : undefined}
            >
              

          <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 7H21" />
              <path d="M3 15H14" />
            </svg>

            </button>

          </div>

        </nav>
      </header>

      <NavigationDrawer
        isOpen={isOpen}
        onClose={closeDrawer}
      />
    </>
  );
};

export default Navbar;