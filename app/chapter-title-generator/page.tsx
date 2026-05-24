'use client';

import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, Bookmark, CheckCircle2, RefreshCw, Layout } from 'lucide-react';
import { generateChapterTitles } from '@/lib/gemini';
import Breadcrumbs from '@/components/Breadcrumbs';

const genres = ['Mainstream Fiction', 'Literary Fiction', 'Mystery', 'Thriller', 'Fantasy', 'Science Fiction', 'Romance', 'Historical Fiction', 'Horror', 'Self-Help', 'Business', 'Biography', 'Contemporary'];
const moods = ['Dark', 'Hopeful', 'Suspenseful', 'Mysterious', 'Poetic', 'Action-packed', 'Emotional', 'Whimsical', 'Serious', 'Academic'];

export default function ChapterTitleGenerator() {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Fantasy');
  const [mood, setMood] = useState('Mysterious');
  const [description, setDescription] = useState('');
  const [count, setCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      setError('Please provide a book title and some context.');
      return;
    }
    setLoading(true);
    setError('');
    
    try {
      const data = await generateChapterTitles(title, genre, mood, description, count);
      setResults(data);
    } catch (err) {
      console.error(err);
      setError('AI could not generate titles at this time. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Chapter title copied!');
  };

  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy tracking-tight">AI Chapter Title Generator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Stop naming your chapters &quot;Chapter 1.&quot; Use AI to generate evocative, thematic, and intriguing titles that hook your readers.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 mb-16">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Main Book Title</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g., The Midnight Library" 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none text-navy font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Book Genre</label>
                <select value={genre} onChange={e => setGenre(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none font-medium">
                  {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Chapter Mood / Vibe</label>
                <select value={mood} onChange={e => setMood(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none font-medium">
                  {moods.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">What happens in these chapters?</label>
                <textarea 
                  value={description} 
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Enter a brief summary of the events, key items, or character feelings to guide the AI..." 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none h-32"
                ></textarea>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Quantity</label>
                <input 
                  type="number" 
                  min={5} 
                  max={20}
                  value={count} 
                  onChange={e => setCount(Number(e.target.value))}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary h-16 text-lg flex items-center justify-center space-x-3 disabled:opacity-50 shadow-xl"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
              <span>{loading ? 'Consulting the Muses...' : 'Generate Creative Titles'}</span>
            </button>
          </form>

          {error && <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-xl text-center">{error}</div>}
        </div>

        {results.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-20 animate-in fade-in slide-in-from-bottom-5 duration-500">
            <div className="sm:col-span-2 flex justify-between items-center mb-4 px-4">
              <h3 className="font-bold text-navy uppercase text-sm tracking-widest flex items-center">
                <Bookmark className="text-gold mr-2" size={18} />
                Title Suggestions
              </h3>
              <button 
                onClick={handleGenerate}
                className="text-xs font-bold text-gray-400 hover:text-gold flex items-center transition-colors"
                disabled={loading}
              >
                <RefreshCw size={14} className={`mr-1 ${loading ? 'animate-spin' : ''}`} /> REGENERATE
              </button>
            </div>
            {results.map((r, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center justify-between group hover:border-gold/30 hover:shadow-md transition-all">
                <span className="text-navy font-bold text-lg">{r}</span>
                <button onClick={() => copyToClipboard(r)} className="p-2 text-gray-300 hover:text-gold transition-colors opacity-0 group-hover:opacity-100">
                  <Copy size={18} />
                </button>
              </div>
            ))}
          </div>
        )}

        <article className="prose prose-lg max-w-none text-gray-600 border-t border-gray-100 pt-16">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy">The Impact of a Great Chapter Title</h2>
          <p>Chapter titles are more than mere placeholders; they are micro-hooks. A compelling title can set the tone for the coming pages, hint at a mystery, or create an emotional resonance before the first sentence is even read. Whether you prefer the simplicity of numeric chapters or the richness of thematic titles, choosing the right naming convention is key to your book&apos;s personality.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
              <h4 className="font-bold text-navy mb-3 flex items-center"><Layout className="text-gold mr-2" size={18} /> Thematic Titles</h4>
              <p className="text-sm">These reflect the core emotion or theme of the chapter (e.g., &quot;The Weight of Silence,&quot; &quot;A Choice of Shadows&quot;). They work well for literary and character-driven fiction.</p>
            </div>
            <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
              <h4 className="font-bold text-navy mb-3 flex items-center"><Layout className="text-gold mr-2" size={18} /> Narrative Titles</h4>
              <p className="text-sm">These titles describe an event or place (e.g., &quot;The Road to Oakhaven,&quot; &quot;Meeting the Alchemist&quot;). They are excellent for adventure, fantasy, and non-fiction.</p>
            </div>
          </div>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-navy">Storytelling Styles: One-word vs Phrases</h3>
          <p>Consider the &quot;pacing&quot; of your titles. One-word titles (e.g., &quot;Betrayal,&quot; &quot;Uprising&quot;) feel sharp, modern, and clinical. Descriptive phrases feel more traditional and atmospheric. Our AI Chapter Title Generator allows you to experiment with different vibes based on your input description, helping you find the perfect match for your book&apos;s unique voice.</p>

          <div className="bg-navy p-10 rounded-3xl mt-12 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-gold font-bold uppercase text-xs tracking-widest mb-4">Pro Writing Tip:</h4>
              <p className="text-lg italic leading-relaxed">&quot;If your book uses multiple POVs, try giving each character a distinct naming style for their chapters. One character might have abstract titles, while another has very literal, gritty ones.&quot;</p>
            </div>
            <div className="absolute right-[-20px] bottom-[-20px] text-white opacity-5 text-9xl pointer-events-none select-none">
              ✒️
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
