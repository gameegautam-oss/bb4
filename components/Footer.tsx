import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy pt-20 pb-10 px-8 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="text-3xl font-serif font-bold mb-6">
              📚 Book<span className="text-gold">Boss</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Free AI-powered tools for readers, writers, and students. We believe quality literary assistance should be accessible to everyone, everywhere.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center rounded hover:bg-white/5 transition-colors cursor-pointer">
                <i className="fab fa-twitter opacity-60"></i>
              </div>
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center rounded hover:bg-white/5 transition-colors cursor-pointer">
                <i className="fab fa-facebook-f opacity-60"></i>
              </div>
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center rounded hover:bg-white/5 transition-colors cursor-pointer">
                <i className="fab fa-instagram opacity-60"></i>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest text-gold mb-6">Book Tools</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link href="/word-counter" className="hover:text-gold transition-colors">Word Counter</Link></li>
              <li><Link href="/book-summary" className="hover:text-gold transition-colors">Book Summarizer</Link></li>
              <li><Link href="/genre-detector" className="hover:text-gold transition-colors">Genre Detector</Link></li>
              <li><Link href="/quote-generator" className="hover:text-gold transition-colors">Quote Generator</Link></li>
              <li><Link href="/reading-tracker" className="hover:text-gold transition-colors">Reading Tracker</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest text-gold mb-6">Learn More</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Support</Link></li>
              <li><Link href="/sitemap" className="hover:text-gold transition-colors">Sitemap</Link></li>
              <li><a href="#" className="hover:text-gold transition-colors">Research Methodology</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">API for Developers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest text-gold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><Link href="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/disclaimer" className="hover:text-gold transition-colors">Disclaimer</Link></li>
              <li><Link href="/terms" className="hover:text-gold transition-colors">Terms & Conditions</Link></li>
              <li><a href="mailto:contact@bookboss.in" className="hover:text-gold transition-colors">contact@bookboss.in</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold tracking-widest text-white/30">
          <p>© {currentYear} BookBoss.in — All Systems Operational</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer transition-colors underline decoration-gold/30 underline-offset-4">Server Status: Online</span>
            <span className="hover:text-white cursor-pointer transition-colors underline decoration-gold/30 underline-offset-4">Region: Global</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
