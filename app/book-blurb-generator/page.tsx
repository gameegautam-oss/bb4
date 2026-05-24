'use client';

import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, CheckCircle2, MessageSquare, BookOpen, Quote as QuoteIcon } from 'lucide-react';
import { generateBlurb } from '@/lib/gemini';
import Breadcrumbs from '@/components/Breadcrumbs';

interface BlurbResult {
  type: string;
  content: string;
}

const genres = ['Mainstream Fiction', 'Literary Fiction', 'Mystery / Thriller', 'Fantasy', 'Science Fiction', 'Romance', 'Historical Fiction', 'Horror', 'Self-Help', 'Business', 'Biography', 'Contemporary'];

export default function BookBlurbGenerator() {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Mystery / Thriller');
  const [plot, setPlot] = useState('');
  const [target, setTarget] = useState('Adult Readers');
  const [loading, setLoading] = useState(false);
  const [blurbs, setBlurbs] = useState<BlurbResult[]>([]);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !plot) {
      setError('Please provide a title and plot summary.');
      return;
    }
    setLoading(true);
    setError('');
    
    try {
      const data = await generateBlurb(title, genre, plot, target);
      setBlurbs(data);
    } catch (err) {
      console.error(err);
      setError('The AI could not craft your blurbs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Blurb copied to clipboard!');
  };

  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy tracking-tight">AI Book Blurb Generator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Craft compelling, professional back-cover copy that turns browsers into buyers. AI-optimized for hook intensity and emotional resonance.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 mb-16">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Book Title</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={e => setTitle(e.target.value)}
                  placeholder="The title of your manuscript..." 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none text-navy font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Primary Genre</label>
                <select value={genre} onChange={e => setGenre(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none">
                  {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Target Audience</label>
                <input 
                  type="text" 
                  value={target} 
                  onChange={e => setTarget(e.target.value)}
                  placeholder="e.g., Young Adults, Business Professionals" 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Detailed Plot Summary (For AI Context)</label>
                <textarea 
                  value={plot} 
                  onChange={e => setPlot(e.target.value)}
                  placeholder="Give us the main hook, the stakes, and the mood. Don't worry about being fancy—the AI will handle the polishing." 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none h-32"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary h-16 text-lg flex items-center justify-center space-x-3 disabled:opacity-50 shadow-xl"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
              <span>{loading ? 'Polishing Your Hook...' : 'Generate 3 Blurb Options'}</span>
            </button>
          </form>

          {error && <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-xl text-center">{error}</div>}
        </div>

        {blurbs.length > 0 && (
          <div className="grid grid-cols-1 gap-10 mb-20 animate-in fade-in slide-in-from-bottom-5 duration-500">
            {blurbs.map((b, idx) => (
              <div key={idx} className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="p-6 bg-navy flex justify-between items-center text-white">
                  <div className="flex items-center">
                    <BookOpen size={18} className="mr-2 text-gold" />
                    <span className="text-xs font-black uppercase tracking-widest">{b.type} Style</span>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(b.content)} 
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gold"
                    title="Copy to Clipboard"
                  >
                    <Copy size={18} />
                  </button>
                </div>
                <div className="p-8 md:p-12 relative overflow-hidden">
                  <QuoteIcon className="absolute top-4 left-4 text-gold opacity-10" size={64} />
                  <div className="relative z-10 text-gray-700 leading-relaxed text-lg prose max-w-none italic">
                    {b.content.split('\n').map((para, i) => (
                      <p key={i} className="mb-4">{para}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <article className="mt-20 prose prose-lg max-w-none text-gray-600 border-t border-gray-100 pt-16">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy tracking-tight">The Art of the Bestselling Book Blurb</h2>
          <p>The average reader spends less than 15 seconds reading the back of a book before deciding to buy it or put it back. Your blurb isn&apos;t a summary—it&apos;s a sales pitch. It needs to establish the stakes, introduce the conflict, and promise an emotional resolution without giving away the ending.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
            <div className="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm">
              <h4 className="font-black text-xs uppercase tracking-widest text-gold mb-3">01. The Hook</h4>
              <p className="text-sm">Start with a sentence that grabs attention immediately. It should pose a question or present an impossible situation.</p>
            </div>
            <div className="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm">
              <h4 className="font-black text-xs uppercase tracking-widest text-gold mb-3">02. The Stakes</h4>
              <p className="text-sm">What does the character have to lose? If there are no consequences, there is no tension.</p>
            </div>
            <div className="bg-white p-6 border border-gray-100 rounded-2xl shadow-sm">
              <h4 className="font-black text-xs uppercase tracking-widest text-gold mb-3">03. The Twist</h4>
              <p className="text-sm">Hint at a complication that makes the resolution feel earned and unpredictable.</p>
            </div>
          </div>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-navy">Why Use AI for Your Back Cover?</h3>
          <p>Writers are often too close to their own work to see what makes it marketable. Our AI Blurb Generator acts as an impartial editor, extracting the most exciting elements of your plot and presenting them through different marketing lenses—whether you want an atmospheric, character-driven, or high-octane action focus.</p>

          <div className="bg-gold/5 p-8 rounded-3xl mt-12 border border-gold/10 flex items-start">
            <MessageSquare className="text-gold mr-4 mt-1 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-navy mb-2 uppercase text-xs tracking-widest">A Note for Authors:</h4>
              <p className="text-sm italic text-gray-600 leading-relaxed">&quot;A great blurb creates an open loop in the reader&apos;s mind that can only be closed by reading the actual book. Our generator provides three distinct styles so you can see which emotional hook best fits your target demographic.&quot;</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
