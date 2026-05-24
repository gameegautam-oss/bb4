'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Loader2, Copy, Heart, CheckCircle2, FileText, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { generateBookNames } from '@/lib/gemini';
import Breadcrumbs from '@/components/Breadcrumbs';

interface TitleResult {
  title: string;
  tagline: string;
  explanation: string;
}

const genres = ['Mainstream Fiction', 'Literary Fiction', 'Mystery / Thriller', 'Fantasy', 'Science Fiction', 'Romance', 'Historical Fiction', 'Horror', 'Self-Help', 'Business', 'Biography', 'Children', 'Travel', 'Crime', 'True Crime', 'Contemporary'];
const audiences = ['Children', 'Middle Grade', 'Young Adult', 'Adult', 'Academic / Specialist'];
const tones = ['Dark', 'Funny', 'Romantic', 'Thrilling', 'Inspirational', 'Sarcastic', 'Serious', 'Poetic'];

export default function BookNameGenerator() {
  const [genre, setGenre] = useState('Fantasy');
  const [themes, setThemes] = useState('');
  const [audience, setAudience] = useState('Adult');
  const [tone, setTone] = useState('Inspirational');
  const [count, setCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const [titles, setTitles] = useState<TitleResult[]>([]);
  const [error, setError] = useState('');
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('bb-fav-titles');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    // favorites are already initialized, this just ensures persistence on change
    if (typeof window !== 'undefined') {
      localStorage.setItem('bb-fav-titles', JSON.stringify(favorites));
    }
  }, [favorites]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const data = await generateBookNames(genre, themes, audience, tone, count);
      setTitles(data);
    } catch (err) {
      console.error(err);
      setError('AI could not generate names. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (title: string) => {
    let newFavs;
    if (favorites.includes(title)) {
      newFavs = favorites.filter(f => f !== title);
    } else {
      newFavs = [...favorites, title];
    }
    setFavorites(newFavs);
    localStorage.setItem('bb-fav-titles', JSON.stringify(newFavs));
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const exportAsTxt = () => {
    const content = titles.map(t => `${t.title}\n${t.tagline}\n\n`).join('');
    const blob = new Blob([content], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'book-titles-bookboss.txt';
    link.click();
  };

  return (
    <div className="bg-offwhite min-h-screen">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy tracking-tight">AI Book Name Generator for Authors</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Brainstorm the perfect title for your next bestseller. AI-powered creative suggestions tailored to your genre, theme, and tone.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 mb-12">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Book Genre</label>
                <select value={genre} onChange={e => setGenre(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none">
                  {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Target Audience</label>
                <select value={audience} onChange={e => setAudience(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none">
                  {audiences.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Main Themes / Keywords</label>
                <input 
                  type="text" 
                  value={themes} 
                  onChange={e => setThemes(e.target.value)}
                  placeholder="e.g., betrayal, lost cities, hope, time travel" 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Primary Tone</label>
                <select value={tone} onChange={e => setTone(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none">
                  {tones.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Suggestions</label>
                <select value={count} onChange={e => setCount(Number(e.target.value))} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none">
                  <option value={5}>5 Suggestions</option>
                  <option value={10}>10 Suggestions</option>
                  <option value={15}>15 Suggestions</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary h-16 text-lg flex items-center justify-center space-x-3 disabled:opacity-50 shadow-xl"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
              <span>{loading ? 'Curating Potential Bestsellers...' : 'Generate Book Names'}</span>
            </button>
          </form>

          {error && <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-xl text-center">{error}</div>}
        </div>

        {titles.length > 0 && (
          <div className="space-y-4 mb-16">
            <div className="flex justify-between items-center px-4">
              <h3 className="font-bold text-navy uppercase text-sm tracking-widest">Suggestions</h3>
              <button onClick={exportAsTxt} className="text-xs font-bold text-gold hover:text-navy flex items-center transition-colors">
                <FileText size={14} className="mr-1" /> EXPORT ALL (.TXT)
              </button>
            </div>
            {titles.map((t, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="p-6 flex items-center justify-between">
                  <div className="flex-grow">
                    <h4 className="text-xl font-bold text-navy mb-1">{t.title}</h4>
                    <p className="text-gray-400 text-sm italic">{t.tagline}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button onClick={() => toggleFavorite(t.title)} className={`p-2 transition-colors ${favorites.includes(t.title) ? 'text-red-500' : 'text-gray-300 hover:text-red-300'}`}>
                      <Heart size={20} fill={favorites.includes(t.title) ? 'currentColor' : 'none'} />
                    </button>
                    <button onClick={() => copyToClipboard(t.title)} className="p-2 text-gray-300 hover:text-gold transition-colors">
                      <Copy size={20} />
                    </button>
                    <button onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)} className="p-2 text-gray-400 hover:text-navy transition-colors">
                      {expandedIdx === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </button>
                  </div>
                </div>
                {expandedIdx === idx && (
                  <div className="px-6 pb-6 pt-0 animate-in slide-in-from-top-2 duration-300">
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 flex items-start">
                      <Info size={16} className="text-gold mr-3 mt-1 flex-shrink-0" />
                      <p className="text-xs text-gray-600 leading-relaxed">
                        <strong className="text-navy">Why this title?</strong> {t.explanation}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}


        <article className="mt-20 prose prose-lg max-w-none text-gray-600">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy">Choosing the Perfect Book Title: A Guide for Authors</h2>
          <p>They say &quot;don&apos;t judge a book by its cover,&quot; but readers judge books by their titles every single day. A book&apos;s title is often the first point of contact between your story and its potential audience. It needs to be catchy, relevant, and consistent with the genre&apos;s expectations.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="p-8 bg-white border border-gray-100 rounded-2xl">
              <h4 className="font-bold text-gold mb-3">1. The Genre Signal</h4>
              <p className="text-sm">Your title should immediately signal what kind of book it is. A mystery title should evoke curiosity or danger, while a self-help title should promise a solution or growth.</p>
            </div>
            <div className="p-8 bg-white border border-gray-100 rounded-2xl">
              <h4 className="font-bold text-gold mb-3">2. The &quot;Search&quot; Factor</h4>
              <p className="text-sm">In the age of Amazon and Goodreads, SEO for books is real. Using relevant keywords in your title or tagline can help your book surface when readers search for specific themes.</p>
            </div>
          </div>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-navy">How AI Boosts Your Creativity</h3>
          <p>Writer&apos;s block isn&apos;t limited to the story; it often hits hardest when trying to name the work. Our AI generator uses millions of best-selling title patterns to provide you with a diverse starting point. Use these suggestions as a foundation, mix and match your favorites, and find the name that truly speaks to your vision.</p>

          <div className="bg-navy text-white p-8 rounded-2xl mt-12 flex items-center">
            <div className="flex-grow">
              <h4 className="text-gold font-black italic mb-2 tracking-widest text-lg">PRO TIP:</h4>
              <p className="text-sm uppercase tracking-tight">Test your top 3 titles with a small focus group or social media poll to see which one sticks before finalizing your manuscript!</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
