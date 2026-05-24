'use client';

import React, { useState, useEffect } from 'react';
import { Copy, Trash2, Clock, MessageSquare, Type as TypeIcon } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function WordCounter() {
  const [text, setText] = useState('');
  const stats = React.useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = text.split(/[.!?]+/).filter(Boolean).length;
    const paragraphs = text.split(/\n+/).filter(Boolean).length;
    
    // Reading time: 200 words/min
    const readingTime = Math.ceil(words / 200);
    // Speaking time: 130 words/min
    const speakingTime = Math.ceil(words / 130);

    return {
      words,
      charsWithSpaces,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingTime,
      speakingTime
    };
  }, [text]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    // Simple alert or toast logic
    alert('Text copied to clipboard!');
  };

  return (
    <div className="bg-offwhite min-h-screen">
      <Breadcrumbs />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy">Word Count & Reading Time Estimator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Count words, characters, sentences and estimate reading time for free. Perfect for writers, bloggers and students.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Input Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Your Text</span>
                <div className="flex space-x-2">
                  <button onClick={copyToClipboard} className="p-2 hover:bg-gray-200 rounded-lg text-gray-600 transition-colors" title="Copy text">
                    <Copy size={20} />
                  </button>
                  <button onClick={() => setText('')} className="p-2 hover:bg-red-50 hover:text-red-600 rounded-lg text-gray-600 transition-colors" title="Clear All">
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your text here or start typing..."
                className="w-full h-80 p-8 focus:outline-none resize-none text-lg leading-relaxed"
              ></textarea>
            </div>


            {/* SEO Content Area */}
            <article className="mt-16 prose prose-lg max-w-none text-gray-600">
              <h2 className="text-3xl font-bold mb-6 font-serif text-navy">How to Use a Word Counter for Better Writing</h2>
              <p>In the digital age, a word counter is more than just a tool for hitting specific character limits. Whether you are a student working on a 1500-word essay, a blogger optimizing for SEO, or an author drafting a novel, understanding your text metrics helps you craft more balanced and engaging content.</p>
              
              <h3 className="text-xl font-bold mt-8 mb-4 text-navy">Why Word Count Matters</h3>
              <p>Word counts often dictate the pace and clarity of your communication. Shorter pieces, like tweets (maximum 280 characters) or marketing hooks, require brevity and punchiness. Longer pieces, such as long-form blog posts (1500-2500 words) or academic papers, allow for in-depth exploration of topics but risk becoming verbose if not monitored.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
                <div className="bg-white p-6 rounded-xl border border-gray-100">
                  <h4 className="font-bold text-gold mb-3">Ideal Word Counts</h4>
                  <ul className="space-y-2 text-sm">
                    <li><strong>Tweet:</strong> 100-240 characters</li>
                    <li><strong>Blog Post:</strong> 1000-2000 words</li>
                    <li><strong>Essay:</strong> 800-1500 words</li>
                    <li><strong>Novel Chapter:</strong> 2500-5000 words</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100">
                  <h4 className="font-bold text-gold mb-3">Writing Tips</h4>
                  <ul className="space-y-2 text-sm">
                    <li>Monitor reading time to keep your audience engaged.</li>
                    <li>Avoid unnecessary &quot;filler&quot; words to strengthen your message.</li>
                    <li>Use statistics to balance sentence lengths and improve flow.</li>
                  </ul>
                </div>
              </div>
              
              <p>Our real-time word counter provides instant feedback so you can focus on the creative process. By tracking estimated reading and speaking times, you can tailor your content specifically for your target platform—be it a podcast script, a public speech, or a website landing page.</p>
            </article>
          </div>

          {/* Stats Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-navy text-white rounded-2xl p-6 shadow-xl sticky top-28">
              <h3 className="text-lg font-bold mb-6 border-b border-white/10 pb-4">Live Statistics</h3>
              <div className="space-y-4">
                <StatItem label="Words" value={stats.words} icon={<TypeIcon size={18} />} />
                <StatItem label="Chars (with spaces)" value={stats.charsWithSpaces} />
                <StatItem label="Chars (no spaces)" value={stats.charsNoSpaces} />
                <StatItem label="Sentences" value={stats.sentences} />
                <StatItem label="Paragraphs" value={stats.paragraphs} />
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock size={18} className="text-gold mr-2" />
                    <span className="text-sm opacity-80">Reading Time</span>
                  </div>
                  <span className="font-bold text-gold">{stats.readingTime} min</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MessageSquare size={18} className="text-gold mr-2" />
                    <span className="text-sm opacity-80">Speaking Time</span>
                  </div>
                  <span className="font-bold text-gold">{stats.speakingTime} min</span>
                </div>
              </div>
              
              <div className="mt-8 text-center text-[10px] text-gray-400">
                Data is processed locally in your browser and never stored.
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}

function StatItem({ label, value, icon }: { label: string, value: number, icon?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center">
        {icon && <span className="mr-2 text-gold opacity-80">{icon}</span>}
        <span className="text-sm opacity-80">{label}</span>
      </div>
      <span className="font-bold font-mono">{value}</span>
    </div>
  );
}
