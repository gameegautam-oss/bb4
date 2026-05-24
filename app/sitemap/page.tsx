'use client';

import React from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

const links = [
  { name: 'Home', path: '/' },
  { name: 'Word Counter', path: '/word-counter' },
  { name: 'Book Summary Generator', path: '/book-summary' },
  { name: 'Genre Detector', path: '/genre-detector' },
  { name: 'Quote Generator', path: '/quote-generator' },
  { name: 'Reading Goal Tracker', path: '/reading-tracker' },
  { name: 'Plagiarism Checker (Similarity)', path: '/plagiarism-checker' },
  { name: 'Book Name Generator', path: '/book-name-generator' },
  { name: 'Chapter Outline Generator', path: '/chapter-outline-generator' },
  { name: 'Book Blurb Generator', path: '/book-blurb-generator' },
  { name: 'Character Profile Designer', path: '/character-profile-designer' },
  { name: 'Chapter Title Generator', path: '/chapter-title-generator' },
  { name: 'Book Character Generator', path: '/book-character-generator' },
  { name: 'Reading Speed Calculator', path: '/reading-speed-calculator' },
  { name: 'Vocabulary Extractor', path: '/vocabulary-extractor' },
  { name: 'Writing Prompt Generator', path: '/writing-prompt-generator' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Privacy Policy', path: '/privacy-policy' },
  { name: 'Terms of Service', path: '/terms' },
  { name: 'Disclaimer', path: '/disclaimer' },
];

export default function Sitemap() {
  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-16 border border-gray-100">
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-navy mb-8 border-b border-gray-100 pb-8">Sitemap</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-navy flex items-center">
                <span className="w-2 h-2 bg-gold rounded-full mr-2"></span>
                Primary Tools
              </h2>
              <ul className="space-y-3 pl-4">
                {links.slice(1, 16).map(link => (
                  <li key={link.path}>
                    <Link href={link.path} className="text-gray-600 hover:text-gold transition-colors block py-1 border-b border-gray-50 uppercase text-xs font-bold tracking-widest">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-navy flex items-center">
                <span className="w-2 h-2 bg-navy rounded-full mr-2"></span>
                Company & Info
              </h2>
              <ul className="space-y-3 pl-4">
                {[links[0], ...links.slice(16)].map(link => (
                  <li key={link.path}>
                    <Link href={link.path} className="text-gray-600 hover:text-gold transition-colors block py-1 border-b border-gray-50 uppercase text-xs font-bold tracking-widest">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 p-8 bg-gray-50 rounded-2xl border border-gray-100 text-center">
            <p className="text-sm text-gray-500 italic">This sitemap is provided for easier navigation and search engine indexing of the bookboss.in platform.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
