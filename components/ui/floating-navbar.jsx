'use client';
import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from 'motion/react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';

export const FloatingNav = ({ navItems, className }) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollYProgress, 'change', (current) => {
    if (typeof current === 'number') {
      let direction = current - scrollYProgress.getPrevious();

      if (scrollYProgress.get() < 0.05) {
        setVisible(true); // Always show at top of page
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: 0,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          'flex max-w-5xl w-11/12 fixed top-10 inset-x-0 mx-auto rounded-full bg-black shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] px-6 py-3 items-center justify-between',
          className
        )}
      >
        {/* Logo */}
        <div className="flex-shrink-0">
          <Image src="/Logo.png" alt="Qubify Logo" width={120} height={40} />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex items-center"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((navItem, idx) => (
            <Link
              key={`link-${idx}`}
              href={navItem.link}
              className="text-white hover:text-gray-300 transition-colors text-sm"
            >
              {navItem.name}
            </Link>
          ))}
        </div>

        {/* Get In Touch Button - Desktop */}
        <Link
          href="/contact"
          className="hidden md:block bg-base-green text-black font-medium px-6 py-2 rounded-full hover:bg-opacity-90 transition-colors text-sm whitespace-nowrap"
        >
          Get In Touch
        </Link>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-black rounded-lg py-3 px-4 md:hidden">
            {navItems.map((navItem, idx) => (
              <Link
                key={`mobile-link-${idx}`}
                href={navItem.link}
                className="block text-white hover:text-gray-300 py-2 transition-colors text-sm"
                onClick={() => setMobileMenuOpen(false)}
              >
                {navItem.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="block bg-base-green text-black font-medium px-4 py-2 mt-2 rounded-full hover:bg-opacity-90 transition-colors text-center text-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get In Touch
            </Link>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
