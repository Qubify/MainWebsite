'use client';
import React from 'react';
import { FloatingNav } from '../ui/floating-navbar';

export function Navbar() {
  const navItems = [
    {
      name: 'Home',
      link: '#home',
    },
    {
      name: 'About Us',
      link: '#about',
    },
    {
      name: 'Solutions',
      link: '#solutions',
    },
    {
      name: 'Why us',
      link: '#why-us',
    },
    {
      name: 'Contact',
      link: '#contact',
    },
  ];

  return (
    <div className="relative w-full">
      <FloatingNav navItems={navItems} />
    </div>
  );
}
