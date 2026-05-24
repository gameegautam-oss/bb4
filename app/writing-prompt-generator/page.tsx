'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Lightbulb, 
  PenTool, 
  RefreshCcw, 
  Copy, 
  ChevronRight, 
  BookOpen, 
  Zap,
  Info,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { generateWritingPrompts } from '@/lib/gemini';
import Breadcrumbs from '@/components/Breadcrumbs';

const genres = [
  "Fantasy", "Science Fiction", "Mystery", "Romance", "Thriller", 
  "Horror", "Historical Fiction", "Literary Fiction", "Young Adult", "Middle Grade"
];

const promptTypes = [
  { id: 'scenario', name: '"What If" Scenarios', icon: <Lightbulb size={18} /> },
  { id: 'opening', name: 'Opening Lines', icon: <Zap size={18} /> },
  { id: 'mixed', name: 'Random Mix', icon: <RefreshCcw size={18} /> },
];

export default function WritingPromptGenerator() {
  const [selectedGenre, setSelectedGenre] = useState(genres[0]);
  const [selectedType, setSelectedType] = useState<'scenario' | 'opening' | 'mixed'>('mixed');
  const [loading, setLoading] = useState(false);
  const [prompts, setPrompts] = useState<string[]>([]);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await generateWritingPrompts(selectedType, selectedGenre);
      setPrompts(data);
    } catch (err) {
      console.error(err);
      setError('Failed to generate prompts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Prompt copied to clipboard!');
  };

  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block p-3 bg-gold/10 rounded-2xl mb-4"
          >
            <PenTool className="text-gold w-8 h-8" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy tracking-tight">Writing Prompt Generator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Beat writer&apos;s block with AI-generated creative sparks. Explore unique scenarios and evocative opening lines tailored to your genre.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Select Genre</label>
                <div className="grid grid-cols-2 gap-2">
                  {genres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => setSelectedGenre(genre)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${selectedGenre === genre ? 'bg-navy text-white border-navy shadow-md' : 'bg-gray-50 text-gray-500 border-gray-100 hover:border-gold/30'}`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Prompt Style</label>
                <div className="space-y-2">
                  {promptTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id as any)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${selectedType === type.id ? 'border-gold bg-gold/5 text-navy font-bold' : 'border-gray-100 text-gray-500 hover:border-gray-200'}`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className={selectedType === type.id ? 'text-gold' : 'text-gray-300'}>{type.icon}</span>
                        <span>{type.name}</span>
                      </div>
                      <ChevronRight size={14} className={selectedType === type.id ? 'text-gold' : 'text-gray-300'} />
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full btn-primary h-16 text-lg flex items-center justify-center space-x-3 shadow-xl disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                <span>{loading ? 'Igniting Inspiration...' : 'Generate New Prompts'}</span>
              </button>
            </div>

            <div className="bg-navy rounded-3xl p-8 text-white relative overflow-hidden flex flex-col justify-center">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <BookOpen size={120} />
              </div>
              
              <div className="relative z-10">
                <h3 className="text-gold text-xs font-black uppercase tracking-[0.2em] mb-6">Inspiration Hub</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-8">
                  Select your parameters and click generate. Our AI will craft bespoke creative containers designed to push your story into uncharted territory.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="mt-1 bg-gold/20 p-1 rounded-md"><CheckCircle2 size={12} className="text-gold" /></div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">Context-Aware Plots</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-1 bg-gold/20 p-1 rounded-md"><CheckCircle2 size={12} className="text-gold" /></div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">Character-Driven Conflict</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-1 bg-gold/20 p-1 rounded-md"><CheckCircle2 size={12} className="text-gold" /></div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">Atmospheric Openings</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-white/10 relative z-10">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Info className="text-gold" size={18} />
                  </div>
                  <p className="text-[10px] text-white/40 leading-tight uppercase font-bold tracking-[0.1em]">
                    Prompts are generated in real-time. No two set of results are identical.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="space-y-6">
          <AnimatePresence mode="wait">
            {prompts.length > 0 ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 gap-4"
              >
                {prompts.map((prompt, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm relative group hover:border-gold/30 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    <div className="flex-grow">
                      <div className="text-[10px] font-black uppercase text-gold tracking-widest mb-2 flex items-center">
                        <span className="w-4 h-[1px] bg-gold/30 mr-2"></span>
                        Prompt #{idx + 1}
                      </div>
                      <p className="text-lg font-serif text-navy leading-relaxed italic">{prompt}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(prompt)}
                      className="shrink-0 p-4 bg-gray-50 rounded-2xl text-gray-300 hover:text-gold hover:bg-gold/5 transition-all flex items-center justify-center"
                      title="Copy Prompt"
                    >
                      <Copy size={20} />
                    </button>
                  </motion.div>
                ))}
              </motion.div>
            ) : !loading && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 bg-gray-50/50 rounded-3xl border-2 border-dashed border-gray-100"
              >
                <div className="max-w-xs mx-auto opacity-20">
                  <Lightbulb size={64} className="mx-auto mb-4" />
                  <p className="uppercase text-[10px] font-black tracking-[0.3em]">Ignition Sequence Pending</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-center justify-center space-x-2">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}
        </section>

        <article className="prose prose-lg max-w-none text-gray-600 border-t border-gray-100 pt-20 mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 font-serif text-navy">The Science of a Great Prompt</h2>
              <p>A great writing prompt isn&apos;t just a request; it&apos;s a container. It provides enough structure to give you direction, but enough negative space to allow your imagination to take root.</p>
              <p>Whether it&apos;s a &quot;What If&quot; scenario that forces two unlikely truths together, or a sharp opening line that establishes a vivid mood, a prompt creates a state of creative urgency that bypasses the inner critic.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-navy mb-4 flex items-center uppercase text-sm tracking-widest">How to use these sparks:</h4>
              <ul className="space-y-4 m-0 p-0 list-none">
                <li className="flex items-start space-x-3 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-2"></span>
                  <span><strong>The 10-Minute Sprint:</strong> Set a timer for 10 minutes and write continuously without editing based on a single prompt.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-2"></span>
                  <span><strong>Flip the Perspective:</strong> Take a prompt and write it from the antagonist&apos;s point of view instead of the hero.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-2"></span>
                  <span><strong>Genre Mash:</strong> Take a Sci-Fi prompt and try to write it as a Historical Romance.</span>
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
