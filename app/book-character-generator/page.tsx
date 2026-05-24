'use client';

import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, UserPlus, Users, Info, CheckCircle2, ChevronRight, UserCircle } from 'lucide-react';
import { generateBulkCharacters } from '@/lib/gemini';
import Breadcrumbs from '@/components/Breadcrumbs';

interface Character {
  name: string;
  role: string;
  age: string;
  traits: string[];
  motivation: string;
}

const genres = ['Mainstream Fiction', 'Fantasy', 'Science Fiction', 'Mystery', 'Thriller', 'Historical Fiction', 'Horror', 'Romance', 'Contemporary', 'Crime', 'Western', 'Young Adult'];

export default function BookCharacterGenerator() {
  const [genre, setGenre] = useState('Fantasy');
  const [premise, setPremise] = useState('');
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!premise) {
      setError('Please provide a story premise or setting.');
      return;
    }
    setLoading(true);
    setError('');
    
    try {
      const data = await generateBulkCharacters(genre, premise, count);
      setCharacters(data);
    } catch (err) {
      console.error(err);
      setError('AI could not generate characters. Please try a different premise or try again later.');
    } finally {
      setLoading(false);
    }
  };

  const copyCharacter = (char: Character) => {
    const text = `Name: ${char.name}\nRole: ${char.role}\nAge: ${char.age}\nTraits: ${char.traits.join(', ')}\nMotivation: ${char.motivation}`;
    navigator.clipboard.writeText(text);
    alert(`${char.name}'s details copied!`);
  };

  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy tracking-tight">AI Book Character Generator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Populate your world with unique souls. Instantly generate a diverse cast of characters with histories, motivations, and distinct personalities.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 mb-16">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Book Genre</label>
                <select value={genre} onChange={e => setGenre(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none font-medium text-navy">
                  {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Number of Characters</label>
                <input 
                  type="number" 
                  min={1} 
                  max={10}
                  value={count} 
                  onChange={e => setCount(Number(e.target.value))}
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none font-medium"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Story Premise / Setting Context</label>
                <textarea 
                  value={premise} 
                  onChange={e => setPremise(e.target.value)}
                  placeholder="e.g., A dystopian city where music is banned, or A cozy mystery in a Victorian orphanage..." 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none h-32"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary h-16 text-lg flex items-center justify-center space-x-3 disabled:opacity-50 shadow-xl"
            >
              {loading ? <Loader2 className="animate-spin" /> : <UserPlus />}
              <span>{loading ? 'Assembling Your Cast...' : 'Generate New Characters'}</span>
            </button>
          </form>

          {error && <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-xl text-center">{error}</div>}
        </div>

        {characters.length > 0 && (
          <div className="space-y-8 mb-20 animate-in fade-in slide-in-from-bottom-5 duration-500">
            <div className="flex justify-between items-center px-4 mb-2">
              <h3 className="font-bold text-navy uppercase text-sm tracking-widest flex items-center">
                <Users className="text-gold mr-2" size={18} />
                Generated Cast members
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {characters.map((char, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-bl-full pointer-events-none group-hover:bg-gold/10 transition-colors"></div>
                  
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-navy text-gold rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                        <UserCircle size={28} />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-navy">{char.name}</h4>
                        <p className="text-gold text-xs font-black uppercase tracking-widest">{char.role} • {char.age}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => copyCharacter(char)} 
                      className="p-2 text-gray-300 hover:text-gold transition-colors"
                      title="Copy character details"
                    >
                      <Copy size={18} />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h5 className="text-[10px] uppercase tracking-[0.2em] font-black text-gray-400 mb-2">Core Traits</h5>
                      <div className="flex flex-wrap gap-2">
                        {char.traits.map((trait, i) => (
                          <span key={i} className="px-3 py-1 bg-offwhite text-navy text-xs font-bold rounded-full border border-gray-100">
                            {trait}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-[10px] uppercase tracking-[0.2em] font-black text-gray-400 mb-2">Driving Motivation</h5>
                      <p className="text-sm text-gray-600 leading-relaxed italic">&quot;{char.motivation}&quot;</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <article className="mt-20 prose prose-lg max-w-none text-gray-600 border-t border-gray-100 pt-16">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy tracking-tight">The Secret to Crafting Memorable Book Characters</h2>
          <p>A great book character isn&apos;t just a list of physical attributes; it&apos;s a complex web of desires, fears, and contradictions. Readers don&apos;t connect with perfection—they connect with the struggle of a character trying to achieve something in a world that pushes back.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
              <h4 className="font-bold text-navy mb-3 flex items-center"><CheckCircle2 className="text-gold mr-2" size={18} /> Give Them a &quot;Ghost&quot;</h4>
              <p className="text-sm">In writing terminology, a &quot;ghost&quot; is a past trauma or significant event that continues to haunt the character and shape their decisions. It explains why they are the way they are.</p>
            </div>
            <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm">
              <h4 className="font-bold text-navy mb-3 flex items-center"><CheckCircle2 className="text-gold mr-2" size={18} /> Specific Over General</h4>
              <p className="text-sm">Instead of saying a character is &quot;brave,&quot; describe a specific item they carry as a lucky charm or a nervous tick they have when things get tense. Specificity creates reality.</p>
            </div>
          </div>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-navy">Friction: The Character&apos;s Best Friend</h3>
          <p>When using our AI Book Character Generator, look for the &quot;friction points&quot; among the cast. If you have two characters with opposing motivations or conflicting personality traits, you have an immediate source of scene-level drama. Use these generated profiles as a foundation—add your own flair, deepen their backstories, and see how they interact in your first draft.</p>

          <div className="bg-navy p-10 rounded-3xl mt-12 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-gold font-bold uppercase text-xs tracking-widest mb-4">Craft Tip :</h4>
              <p className="text-xl italic leading-relaxed font-serif">&quot;A character is what they do, not what they say. Force your generated characters into difficult choices to reveal their true nature to the reader.&quot;</p>
            </div>
            <div className="absolute -right-10 -bottom-10 text-white opacity-5 text-[150px] rotate-12 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6 select-none pointer-events-none">
              👤
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
