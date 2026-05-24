'use client';

import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, FileText, CheckCircle2, ChevronDown, ChevronUp, Book as BookIcon } from 'lucide-react';
import { generateChapterOutline } from '@/lib/gemini';
import Breadcrumbs from '@/components/Breadcrumbs';

interface ChapterResult {
  chapter: number;
  title: string;
  summary: string;
}

const genres = ['Mainstream Fiction', 'Literary Fiction', 'Mystery / Thriller', 'Fantasy', 'Science Fiction', 'Romance', 'Historical Fiction', 'Horror', 'Self-Help', 'Business', 'Biography', 'Children', 'Travel', 'Crime', 'True Crime', 'Contemporary'];

export default function ChapterOutlineGenerator() {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Fantasy');
  const [plot, setPlot] = useState('');
  const [chapters, setChapters] = useState(12);
  const [loading, setLoading] = useState(false);
  const [outline, setOutline] = useState<ChapterResult[]>([]);
  const [error, setError] = useState('');
  const [expandedChapter, setExpandedChapter] = useState<number | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !plot) {
      setError('Please enter a book title and plot overview.');
      return;
    }
    setLoading(true);
    setError('');
    
    try {
      const data = await generateChapterOutline(title, genre, plot, chapters);
      setOutline(data);
    } catch (err) {
      console.error(err);
      setError('AI could not generate the outline. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Chapter details copied!');
  };

  const exportAsTxt = () => {
    const content = outline.map(c => `Chapter ${c.chapter}: ${c.title}\n${c.summary}\n\n`).join('');
    const blob = new Blob([content], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.replace(/\s+/g, '-').toLowerCase()}-outline.txt`;
    link.click();
  };

  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy tracking-tight">AI Chapter Outline Generator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Build a comprehensive roadmap for your story. AI-powered chapter breakdown based on your plot, genre, and target length.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 mb-12">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Book Title</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g., The Secret of the Lost Alchemist" 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none text-navy font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Book Genre</label>
                <select value={genre} onChange={e => setGenre(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none">
                  {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Planned Chapters</label>
                <input 
                  type="number" 
                  min={5} 
                  max={30}
                  value={chapters} 
                  onChange={e => setChapters(Number(e.target.value))}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Plot Overview / Story Premise</label>
                <textarea 
                  value={plot} 
                  onChange={e => setPlot(e.target.value)}
                  placeholder="Describe your story's main hook, characters, and major turning points..." 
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
              <span>{loading ? 'Designing Your Chapters...' : 'Generate Story Outline'}</span>
            </button>
          </form>

          {error && <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-xl text-center">{error}</div>}
        </div>

        {outline.length > 0 && (
          <div className="space-y-4 mb-20">
            <div className="flex justify-between items-center px-4 mb-6">
              <h3 className="font-bold text-navy uppercase text-sm tracking-widest flex items-center">
                <BookIcon className="mr-2 text-gold" size={18} />
                Generated Roadmap
              </h3>
              <button onClick={exportAsTxt} className="text-xs font-bold text-gold hover:text-navy flex items-center transition-colors bg-white px-4 py-2 rounded-full border border-gold/20 shadow-sm">
                <FileText size={14} className="mr-1" /> EXPORT FULL OUTLINE (.TXT)
              </button>
            </div>
            {outline.map((c, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all group">
                <div 
                  className={`p-6 flex items-center justify-between cursor-pointer transition-colors ${expandedChapter === idx ? 'bg-navy/5' : 'hover:bg-gray-50'}`}
                  onClick={() => setExpandedChapter(expandedChapter === idx ? null : idx)}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-navy text-gold font-bold flex items-center justify-center rounded-lg text-sm shrink-0">
                      {c.chapter.toString().padStart(2, '0')}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-navy">{c.title}</h4>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button 
                      onClick={(e) => { e.stopPropagation(); copyToClipboard(c.summary); }} 
                      className="p-2 text-gray-300 hover:text-gold transition-colors md:opacity-0 group-hover:opacity-100"
                    >
                      <Copy size={18} />
                    </button>
                    <div className="text-gray-400">
                      {expandedChapter === idx ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                    </div>
                  </div>
                </div>
                {expandedChapter === idx && (
                  <div className="p-8 pt-0 animate-in slide-in-from-top-4 duration-300">
                    <div className="h-px bg-gray-100 mb-6"></div>
                    <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed">
                      <p className="whitespace-pre-line">{c.summary}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <article className="prose prose-lg max-w-none text-gray-600 border-t border-gray-100 pt-16">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy">Why Chapter Outlining is Crucial for Authors</h2>
          <p>The distance between a brilliant idea and a finished book is often bridged by a solid outline. Whether you are a &quot;plotter&quot; or a &quot;pantser,&quot; having a structural roadmap helps maintain narrative pace, prevents plot holes, and ensures that every chapter serves a purpose in your character&apos;s journey.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
              <h4 className="font-bold text-navy mb-3 flex items-center"><CheckCircle2 className="text-gold mr-2" size={18} /> Overcoming Writer&apos;s Block</h4>
              <p className="text-sm">Knowing exactly what needs to happen in the next scene removes the anxiety of the blank page. You can jump directly into writing without debating the next plot point.</p>
            </div>
            <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
              <h4 className="font-bold text-navy mb-3 flex items-center"><CheckCircle2 className="text-gold mr-2" size={18} /> Pacing & Flow</h4>
              <p className="text-sm">A chapter breakdown allows you to visualize the &quot;peaks and valleys&quot; of your story. You can easily spot where the action sags or where the tension needs to be dialed up.</p>
            </div>
          </div>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-navy">The AI-Assisted Planning Process</h3>
          <p>Our Chapter Outline Generator doesn&apos;t just list numbers; it analyzes your plot premise using thousands of classic and modern story structures (like The Hero&apos;s Journey or Save the Cat). Use these AI suggestions as a springboard—feel free to rearrange, combine, or expand on them to fit your unique voice.</p>

          <div className="bg-navy p-10 rounded-3xl mt-12 relative overflow-hidden text-white">
            <div className="relative z-10">
              <h4 className="text-gold font-serif italic text-2xl mb-4">Planning Tip:</h4>
              <p className="text-lg opacity-80 leading-relaxed italic">&quot;Don&apos;t be afraid to deviate from your outline as you write. Sometimes characters reveal new paths that are even better than the original plan. Treat this document as a living map, not a set of ironclad rules.&quot;</p>
            </div>
            <div className="absolute right-[-20px] bottom-[-20px] text-white opacity-5 text-9xl pointer-events-none">
              📝
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
