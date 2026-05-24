'use client';

import React, { useState } from 'react';
import { Sparkles, Copy, RefreshCw, BookOpen, Loader2, CheckCircle2 } from 'lucide-react';
import { generateBookSummary } from '@/lib/gemini';
import Breadcrumbs from '@/components/Breadcrumbs';
import ReactMarkdown from 'react-markdown';

export default function BookSummary() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [length, setLength] = useState('Medium');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    setLoading(true);
    setError('');
    
    try {
      const result = await generateBookSummary(title, author, length);
      setSummary(result || 'Could not generate summary.');
    } catch (err) {
      console.error(err);
      setError('Unable to reach the AI server. Please check your API key/connection.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(summary);
    alert('Summary copied to clipboard!');
  };

  return (
    <div className="bg-offwhite min-h-screen">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy">AI Book Summary Generator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Get comprehensive, AI-generated summaries of any book instantly. Deep insights into themes, plots, and characters.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-8">
            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-navy mb-2 uppercase tracking-tight">Book Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., The Great Gatsby"
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-navy mb-2 uppercase tracking-tight">Author Name (Optional)</label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g., F. Scott Fitzgerald"
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-navy mb-2 uppercase tracking-tight">Summary Length</label>
                <select
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all appearance-none"
                >
                  <option value="Short">Short (Quick Overview)</option>
                  <option value="Medium">Medium (Balanced Analysis)</option>
                  <option value="Detailed">Detailed (In-depth Breakdown)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary flex items-center justify-center space-x-2 h-16 text-lg disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin text-navy" size={24} />
                    <span>Analyzing Book...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={24} />
                    <span>Generate Summary</span>
                  </>
                )}
              </button>
            </form>


            {error && (
              <div className="mt-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-center">
                {error}
              </div>
            )}

            {summary && (
              <div className="mt-12 bg-gray-50 rounded-2xl p-8 border border-gray-100 relative group">
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button onClick={copyToClipboard} className="p-2 bg-white shadow-sm hover:text-gold rounded-lg transition-colors" title="Copy Summary">
                    <Copy size={18} />
                  </button>
                  <button onClick={() => setSummary('')} className="p-2 bg-white shadow-sm hover:text-gold rounded-lg transition-colors" title="Clear">
                    <RefreshCw size={18} />
                  </button>
                </div>
                <div className="prose prose-navy max-w-none prose-headings:text-navy prose-strong:text-navy">
                  <div className="mb-6 pb-4 border-b border-gray-200 flex items-center text-navy font-bold">
                    <BookOpen className="mr-2 text-gold" size={20} />
                    Summary of: {title}
                  </div>
                  <ReactMarkdown>{summary}</ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        </div>


        {/* SEO CONTENT */}
        <article className="mt-20 prose prose-lg max-w-none text-gray-600 border-t border-gray-200 pt-16">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy text-center">How AI Book Summaries Help You Read More</h2>
          <p>The average person wants to read around 12 to 25 books a year, yet many struggle to finish even five. In a world of endless information, time is the ultimate luxury. This is where our AI Book Summary tool becomes your greatest asset. By providing smart, concise, and structured summaries, we help you pre-screen books and extract core knowledge in minutes.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 my-12">
            <div>
              <h4 className="flex items-center text-xl font-bold text-navy mb-4">
                <CheckCircle2 size={20} className="text-gold mr-2" />
                Preview Before You Buy
              </h4>
              <p className="text-sm">Don&apos;t spend money on books that don&apos;t resonate with you. Use summaries to understand the author&apos;s tone and main arguments before committing to the full read.</p>
            </div>
            <div>
              <h4 className="flex items-center text-xl font-bold text-navy mb-4">
                <CheckCircle2 size={20} className="text-gold mr-2" />
                Reinforce What You Learned
              </h4>
              <p className="text-sm">Studies show that reviewing key points after reading significantly boosts retention. Use our generator to recap books you&apos;ve already finished.</p>
            </div>
          </div>

          <p>Our generator doesn&apos;t just skim the surface. It analyzes the underlying themes, character motivations, and pivotal plot points. Whether you are a student preparing for a book club or a professional looking to stay ahead in your industry, BookBoss provides the literary edge you need.</p>
        </article>
      </div>
    </div>
  );
}
