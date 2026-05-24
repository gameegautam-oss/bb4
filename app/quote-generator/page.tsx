'use client';

import React, { useState, useRef } from 'react';
import { Quote as QuoteIcon, Loader2, Copy, Share2, Download, Sparkles, MessageCircle } from 'lucide-react';
import { generateQuotes } from '@/lib/gemini';
import Breadcrumbs from '@/components/Breadcrumbs';
import html2canvas from 'html2canvas';

interface QuoteResult {
  quote: string;
  author: string;
  book: string;
}

const topics = ['Motivation', 'Love', 'Life', 'Wisdom', 'Adventure', 'Mystery', 'Loneliness', 'Friendship', 'Success'];
const moods = ['Inspiring', 'Dark', 'Funny', 'Romantic', 'Philosophical', 'Melancholic', 'Heroic'];

export default function QuoteGenerator() {
  const [topic, setTopic] = useState('Motivation');
  const [mood, setMood] = useState('Inspiring');
  const [count, setCount] = useState(3);
  const [loading, setLoading] = useState(false);
  const [quotes, setQuotes] = useState<QuoteResult[]>([]);
  const [error, setError] = useState('');
  
  const quoteRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const data = await generateQuotes(topic, mood, count);
      setQuotes(data);
    } catch (err) {
      console.error(err);
      setError('AI could not generate quotes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Quote copied!');
  };

  const shareOnWhatsApp = (quote: string) => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(quote)}`;
    window.open(url, '_blank');
  };

  const downloadAsImage = async (index: number) => {
    const element = quoteRefs.current[index];
    if (!element) return;
    
    try {
      const canvas = await html2canvas(element, {
        backgroundColor: '#1a1a2e',
        scale: 2,
      });
      const image = canvas.toDataURL("image/png");
      const link = document.createElement('a');
      link.href = image;
      link.download = `bookboss-quote-${index + 1}.png`;
      link.click();
    } catch (err) {
      console.error('Failed to generate image', err);
    }
  };

  return (
    <div className="bg-offwhite min-h-screen">
      <Breadcrumbs />
      
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy">AI Book Quote Generator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Generate unique, deep, and literary-style quotes for any occasion. Perfect for social media, journals, or inspiration.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 mb-12">
          <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Genre/Topic</label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none transition-all"
              >
                {topics.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Mood</label>
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none transition-all"
              >
                {moods.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Number of Quotes</label>
              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none transition-all"
              >
                <option value={1}>1 Quote</option>
                <option value={3}>3 Quotes</option>
                <option value={5}>5 Quotes</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary h-16 text-lg flex items-center justify-center space-x-3 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                <span>{loading ? 'Generating Literary Magic...' : 'Generate AI Quotes'}</span>
              </button>
            </div>
          </form>

          {error && <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-xl text-center">{error}</div>}
        </div>

        {quotes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8 mb-16">
            {quotes.map((q, idx) => (
              <div key={idx} className="group relative">
                {/* Visual Card for Download */}
                <div 
                  ref={(el) => { quoteRefs.current[idx] = el; }}
                  className="bg-navy p-12 md:p-20 rounded-3xl text-center shadow-2xl border border-gold/20 flex flex-col items-center justify-center min-h-[400px]"
                >
                  <QuoteIcon className="text-gold opacity-30 mb-8" size={48} />
                  <p className="text-2xl md:text-4xl font-serif text-white italic leading-relaxed mb-10 decoration-gold/30">
                    &quot;{q.quote}&quot;
                  </p>
                  <div className="text-gold font-bold text-lg mb-1">— {q.author}</div>
                  <div className="text-gray-400 text-sm italic">{q.book}</div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  <button 
                    onClick={() => copyToClipboard(`"${q.quote}" — ${q.author}`)}
                    className="flex items-center space-x-2 bg-white px-6 py-3 rounded-full text-navy font-bold shadow-sm hover:bg-gold transition-colors text-sm"
                  >
                    <Copy size={16} /> <span>Copy</span>
                  </button>
                  <button 
                    onClick={() => shareOnWhatsApp(`"${q.quote}" — ${q.author}`)}
                    className="flex items-center space-x-2 bg-green-500 px-6 py-3 rounded-full text-white font-bold shadow-sm hover:bg-green-600 transition-colors text-sm"
                  >
                    <MessageCircle size={16} /> <span>WhatsApp</span>
                  </button>
                  <button 
                    onClick={() => downloadAsImage(idx)}
                    className="flex items-center space-x-2 bg-navy px-6 py-3 rounded-full text-white font-bold shadow-sm hover:bg-black transition-colors text-sm"
                  >
                    <Download size={16} /> <span>Download Image</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}


        <article className="mt-20 prose prose-lg max-w-none text-gray-600">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy">Why Literary Quotes Resonate With Us</h2>
          <p>Quotes have a unique ability to condense complex human emotions into a single, punchy sentence. From the epic wisdom of classics to the sharp wit of modern thrillers, a well-placed quote can inspire a movement, mend a broken heart, or shift a perspective.</p>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-navy">Using Quotes for Content Creation</h3>
          <p>In today&apos;s visual-centric digital world, sharing quotes has become a primary form of expression. Whether you&apos;re decorating your Instagram feed, adding flair to a blog post, or choosing a meaningful signature for your emails, literary quotes add an air of sophistication and depth.</p>

          <div className="bg-gold/5 p-8 rounded-2xl border-l-4 border-gold my-10">
            <h4 className="font-bold text-navy mb-2">Quote Social Media Tip:</h4>
            <p className="text-sm italic">&quot;When sharing a quote on Instagram, use high-contrast backgrounds and serif fonts to evoke a &apos;dark academic&apos; or &apos;classic literature&apos; vibe. Our download tool handles this for you automatically!&quot;</p>
          </div>
          
          <p>Our AI quote generator is trained on millions of literary patterns, ensuring that every result sounds like it was penned by a world-class author. Stop searching for the same tired clichés and start generating fresh, impactful literary wisdom with BookBoss.</p>
        </article>
      </div>
    </div>
  );
}
