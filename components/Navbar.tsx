'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Book, ChevronDown, Menu, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const tools = [
  { name: 'Word Counter', href: '/word-counter' },
  { name: 'Book Summary', href: '/book-summary' },
  { name: 'Genre Detector', href: '/genre-detector' },
  { name: 'Reading Goal Tracker', href: '/reading-tracker' },
  { name: 'Chapter Title Gen', href: '/chapter-title-generator' },
  { name: 'Reading Speed', href: '/reading-speed-calculator' },
  { name: 'Vocab Extractor', href: '/vocabulary-extractor' },
  { name: 'Writing Prompts', href: '/writing-prompt-generator' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [navHovered, setNavHovered] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav 
      onMouseEnter={() => setNavHovered(true)}
      onMouseLeave={() => setNavHovered(false)}
      className="bg-navy h-16 flex items-center shadow-lg border-b border-white/10 sticky top-0 z-50 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold font-serif flex items-center">
            <span className="text-white">📚 Book</span><span className="text-gold">Boss</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="/" className={`${isActive('/') ? 'text-gold' : 'text-white hover:text-gold'} transition-colors`}>
            Home
          </Link>
          
          <div className="relative">
            <button 
              onMouseEnter={() => setDropdownOpen(true)}
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`flex items-center space-x-1 ${tools.some(t => isActive(t.href)) ? 'text-gold' : 'text-white hover:text-gold'} transition-colors cursor-pointer focus:outline-none`}
            >
              <span>Tools</span>
              <ChevronDown size={14} className={dropdownOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>
            
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  onMouseLeave={() => setDropdownOpen(false)}
                  className="absolute top-full left-0 w-56 bg-white text-navy rounded-b-lg shadow-2xl py-2 mt-4 border border-gray-100"
                >
                  {tools.map((tool) => (
                    <Link 
                      key={tool.href}
                      href={tool.href}
                      className={`block px-4 py-2.5 text-sm ${isActive(tool.href) ? 'bg-gold/10 text-navy font-bold border-l-4 border-gold' : 'hover:bg-gray-50 hover:text-gold'} transition-colors`}
                      onClick={() => setDropdownOpen(false)}
                    >
                      {tool.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/about" className={`${isActive('/about') ? 'text-gold' : 'text-white hover:text-gold'} transition-colors`}>
            About
          </Link>
          <Link href="/contact" className={`${isActive('/contact') ? 'text-gold' : 'text-white hover:text-gold'} transition-colors`}>
            Contact
          </Link>

          <div className="hidden lg:flex items-center space-x-4">
            {/* Pulsing Search Area */}
            <motion.div 
              animate={navHovered ? {
                scale: [1, 1.05, 1],
                opacity: [1, 0.8, 1],
              } : {}}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full cursor-pointer hover:bg-white/10 transition-colors"
            >
              <Search size={14} className="text-gold" />
              <span className="text-[10px] uppercase font-bold text-white/50 tracking-widest leading-none">Search Tools...</span>
            </motion.div>

            <div className="text-[10px] uppercase font-bold text-white/50 bg-white/10 px-3 py-1 rounded-full tracking-widest whitespace-nowrap">
              No Registration Needed
            </div>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-gold p-2">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy-light border-t border-gray-700 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/" className="block px-3 py-2 rounded-md hover:bg-gray-800">Home</Link>
              <div className="px-3 py-2 font-bold text-gold border-b border-gray-700 mb-1">Tools</div>
              {tools.map((tool) => (
                <Link 
                  key={tool.href} 
                  href={tool.href} 
                  className="block px-6 py-2 rounded-md hover:bg-gray-800 text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {tool.name}
                </Link>
              ))}
              <Link href="/about" className="block px-3 py-2 rounded-md hover:bg-gray-800">About</Link>
              <Link href="/contact" className="block px-3 py-2 rounded-md hover:bg-gray-800">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
