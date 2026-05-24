'use client';

import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, AlertCircle, Copy, Trash2, Search, Info } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function PlagiarismChecker() {
  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('');
  const [result, setResult] = useState<{
    percentage: number;
    commonPhrases: string[];
    unique1: number;
    unique2: number;
    totalWords: number;
  } | null>(null);

  const checkSimilarity = () => {
    if (!text1.trim() || !text2.trim()) return;

    const words1 = text1.toLowerCase().match(/\w+/g) || [];
    const words2 = text2.toLowerCase().match(/\w+/g) || [];

    // Simple 3-word phrase matching
    const getPhrases = (words: string[]) => {
      let phrases = [];
      for (let i = 0; i < words.length - 2; i++) {
        phrases.push(words.slice(i, i + 3).join(' '));
      }
      return phrases;
    };

    const phrases1 = getPhrases(words1);
    const phrases2 = new Set(getPhrases(words2));
    
    const common = phrases1.filter(p => phrases2.has(p));
    const uniqueCommon = Array.from(new Set(common));
    
    // Similarity calculation (simple ratio)
    const combinedUnique = new Set([...words1, ...words2]);
    const intersection = words1.filter(w => new Set(words2).has(w));
    const similarity = (intersection.length / Math.max(words1.length, words2.length)) * 100;

    setResult({
      percentage: Math.round(similarity),
      commonPhrases: uniqueCommon.slice(0, 10), // Show top 10
      unique1: new Set(words1).size,
      unique2: new Set(words2).size,
      totalWords: words1.length + words2.length
    });
  };

  const clearAll = () => {
    setText1('');
    setText2('');
    setResult(null);
  };

  const getStatusColor = (percent: number) => {
    if (percent < 20) return 'text-green-500 bg-green-50 border-green-100';
    if (percent < 50) return 'text-yellow-600 bg-yellow-50 border-yellow-100';
    return 'text-red-500 bg-red-50 border-red-100';
  };

  return (
    <div className="bg-offwhite min-h-screen">
      <Breadcrumbs />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy">Text Similarity Checker</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Analyze two texts side-by-side to find similarities, common phrases, and word frequency matches.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-12">
          <div className="p-4 bg-navy text-white flex justify-between items-center px-8">
            <div className="flex items-center space-x-2">
              <Info size={16} className="text-gold" />
              <span className="text-xs font-bold uppercase tracking-widest">Privacy Protected: No data leaves your browser</span>
            </div>
            <button onClick={clearAll} className="text-xs font-bold hover:text-gold transition-colors flex items-center">
              <Trash2 size={14} className="mr-1" /> RESET
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <div className="p-8">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">Original Text</label>
              <textarea
                value={text1}
                onChange={(e) => setText1(e.target.value)}
                placeholder="Paste your original content here..."
                className="w-full h-80 focus:outline-none resize-none text-gray-700 leading-relaxed"
              ></textarea>
            </div>
            <div className="p-8">
              <label className="block text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">Comparison Text</label>
              <textarea
                value={text2}
                onChange={(e) => setText2(e.target.value)}
                placeholder="Paste the text you want to compare against..."
                className="w-full h-80 focus:outline-none resize-none text-gray-700 leading-relaxed"
              ></textarea>
            </div>
          </div>

          <div className="p-8 bg-gray-50 border-t border-gray-100 flex flex-col items-center">
            <button 
              onClick={checkSimilarity}
              className="btn-primary px-12 h-16 text-lg flex items-center space-x-3 shadow-lg"
            >
              <Search size={24} /> <span>Check Similarity Now</span>
            </button>
            
            <p className="mt-4 text-[10px] text-gray-400 max-w-lg text-center">
              <strong>DISCLAIMER:</strong> This tool checks text similarity between two locally provided inputs. It does NOT check against the internet or published books. For academic purposes, use verified tools like Turnitin.
            </p>
          </div>
        </div>

        {result && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 animate-in fade-in slide-in-from-bottom-4">
            <div className={`p-10 rounded-2xl border text-center flex flex-col items-center justify-center ${getStatusColor(result.percentage)}`}>
              <div className="text-xs font-bold uppercase tracking-widest mb-4">Similarity Score</div>
              <div className="text-7xl font-black mb-4">{result.percentage}%</div>
              <div className="font-bold flex items-center">
                {result.percentage < 20 ? <CheckCircle2 className="mr-2" /> : <AlertCircle className="mr-2" />}
                {result.percentage < 20 ? 'Highly Unique' : result.percentage < 50 ? 'Moderate Similarity' : 'High Similarity Detected'}
              </div>
            </div>

            <div className="lg:col-span-2 bg-white p-10 rounded-2xl border border-gray-100">
              <h3 className="font-bold text-navy mb-6 flex items-center uppercase tracking-widest text-sm">
                <ShieldAlert size={18} className="text-gold mr-2" /> Comparison Details
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                <div>
                  <div className="text-2xl font-bold text-navy">{result.totalWords}</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Words Total</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-navy">{result.unique1}</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Unique Words Base</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-navy">{result.unique2}</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Unique Words Comp</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gold">{result.commonPhrases.length}</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase">Phrases Matched</div>
                </div>
              </div>

              {result.commonPhrases.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Identified Common Phrases:</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.commonPhrases.map((phrase, i) => (
                      <span key={i} className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg text-sm border border-gray-200">
                        &quot;{phrase}...&quot;
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}


        <article className="mt-20 prose prose-lg max-w-none text-gray-600">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy">Understanding Plagiarism: A Guide for Writers and Students</h2>
          <p>Plagiarism is more than just &quot;copying someone else&apos;s work.&quot; It involves the presentation of another person&apos;s ideas, expressions, or data as your own without proper credit. While intentional plagiarism is a serious ethical violation, accidental similarity is a common hurdle for students and writers alike.</p>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-navy">How Similarity Checkers Work</h3>
          <p>Our tool uses a &quot;Jaccard Similarity&quot; inspired algorithm. It breaks your text into small segments (called n-grams) and compares them against segments of your target text. By looking for exact string matches and common phrase patterns, it provides a high-level overview of how much content your two documents share.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-10 text-center">
            <div className="p-6 bg-white border border-gray-100 rounded-xl">
              <div className="text-gold font-bold mb-2">&lt; 20%</div>
              <p className="text-xs">Normal level of thematic overlap or common terminology usage.</p>
            </div>
            <div className="p-6 bg-white border border-gray-100 rounded-xl">
              <div className="text-yellow-600 font-bold mb-2">20% - 50%</div>
              <p className="text-xs">Moderate similarity. Ensure you are citing sources correctly.</p>
            </div>
            <div className="p-6 bg-white border border-gray-100 rounded-xl">
              <div className="text-red-500 font-bold mb-2">&gt; 50%</div>
              <p className="text-xs">Significant similarity. High risk of plagiarism detected.</p>
            </div>
          </div>
          
          <p>Remember, no automated tool can replace academic judgment. If you are a student, always double-check your citations (APA, MLA, or Harvard) and consult with your professor if you are unsure about the originality of your work.</p>
        </article>
      </div>
    </div>
  );
}
