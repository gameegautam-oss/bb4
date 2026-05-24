'use client';

import React, { useState } from 'react';
import { Search, Loader2, Sparkles, Book as BookIcon, CheckCircle2, ChevronRight } from 'lucide-react';
import { detectGenre } from '@/lib/gemini';
import Breadcrumbs from '@/components/Breadcrumbs';

interface GenreResult {
  primaryGenre: string;
  secondaryGenre: string;
  confidence: number;
  explanation: string;
  similarBooks: string[];
}

export default function GenreDetector() {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenreResult | null>(null);
  const [error, setError] = useState('');

  const handleDetect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (description.length < 20) {
      setError('Please enter a longer description (min 20 characters).');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const data = await detectGenre(description);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('AI could not analyze the text. Please check your text or try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-offwhite min-h-screen">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy">Book Genre Detector</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Not sure what genre your book falls into? Paste your description or first page, and let our AI categorize it for you instantly.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-8">
          <form onSubmit={handleDetect} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-navy mb-2 uppercase tracking-tight">Book Description or Chapter Excerpt</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Paste your book description, back cover blurb, or the first 500 words here..."
                className="w-full h-64 p-6 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all resize-none text-lg"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center space-x-2 h-16 text-lg disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin text-navy" size={24} />
                  <span>Analyzing Literary Elements...</span>
                </>
              ) : (
                <>
                  <Search size={24} />
                  <span>Detect Genre</span>
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="mt-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-center">
              {error}
            </div>
          )}

          {result && (
            <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Detected Genre</h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-navy text-gold px-6 py-2 rounded-full font-bold text-lg border border-gold/30">
                        {result.primaryGenre}
                      </span>
                      {result.secondaryGenre && (
                        <span className="bg-gold/10 text-gold px-4 py-2 rounded-full font-semibold border border-gold/20">
                          {result.secondaryGenre}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">AI Confidence</h3>
                    <div className="w-full bg-gray-100 rounded-full h-3">
                      <div 
                        className="bg-gold h-3 rounded-full transition-all duration-1000 ease-out" 
                        style={{ width: `${result.confidence}%` }}
                      ></div>
                    </div>
                    <p className="text-right text-xs mt-1 font-bold text-navy">{result.confidence}% Confidence</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h3 className="text-sm font-bold text-navy uppercase tracking-widest mb-3 flex items-center">
                    <Sparkles size={16} className="text-gold mr-2" />
                    AI Reasoning
                  </h3>
                  <p className="text-gray-600 text-sm italic leading-relaxed">
                    &quot;{result.explanation}&quot;
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-8">
                <h3 className="text-navy font-bold mb-4 flex items-center">
                  <BookIcon size={18} className="text-gold mr-2" />
                  Similar Famous Books
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {result.similarBooks?.map((book, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-lg border border-gray-100 flex items-center space-x-3 hover:border-gold transition-colors">
                      <div className="text-gold"><ChevronRight size={16}/></div>
                      <span className="text-sm font-medium text-navy">{book}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>


        <article className="mt-20 prose prose-lg max-w-none text-gray-600">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy">Understanding Book Genres: A Complete Guide</h2>
          <p>Book classification is more than just a label—it&apos;s a promise to the reader about the experience they are about to have. For writers, identifying the correct genre is essential for effective marketing, finding the right publishing house, and meeting reader expectations.</p>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-navy">The Complexity of Cross-Genre Fiction</h3>
          <p>Modern storytelling often blurs the lines between traditional categories. Is a story about a high-tech future society that uses magic &apos;Science Fiction&apos; or &apos;Fantasy&apos;? At BookBoss, our AI analyzes core literary elements—language patterns, worldbuilding cues, and character archetypes—to provide a detailed breakdown of your book&apos;s primary and secondary influences.</p>

          <div className="bg-navy text-white p-8 rounded-2xl my-10 relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-gold font-bold mb-4">Five Popular Genres and Their Hallmarks:</h4>
              <ul className="space-y-4">
                <li className="flex items-start"><CheckCircle2 className="text-gold mr-3 mt-1 flex-shrink-0" size={18} /> <span><strong>Literary Fiction:</strong> Focuses on character introspection and thematic depth over plot.</span></li>
                <li className="flex items-start"><CheckCircle2 className="text-gold mr-3 mt-1 flex-shrink-0" size={18} /> <span><strong>Thriller:</strong> Characterized by high stakes, fast pacing, and frequent plot twists.</span></li>
                <li className="flex items-start"><CheckCircle2 className="text-gold mr-3 mt-1 flex-shrink-0" size={18} /> <span><strong>Romance:</strong> Primary focus is on the emotional relationship between protagonists.</span></li>
              </ul>
            </div>
          </div>
          
          <p>Whether you are self-publishing on Amazon Kindle or submitting to a traditional publisher, knowing your exact niche helps you stand out. Use our detector to refine your meta-data and reach the audience that is actively looking for stories just like yours.</p>
        </article>
      </div>
    </div>
  );
}
