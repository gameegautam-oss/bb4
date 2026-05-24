'use client';

import React, { useState } from 'react';
import { Sparkles, Loader2, Copy, FileText, User, UserPlus, Info, CheckCircle2, ChevronRight } from 'lucide-react';
import { generateCharacterProfile } from '@/lib/gemini';
import Breadcrumbs from '@/components/Breadcrumbs';

interface CharacterResult {
  name: string;
  age: string;
  physicalAppearance: string;
  personality: string;
  background: string;
  motivation: string;
  internalConflict: string;
  externalConflict: string;
}

const genres = ['Mainstream Fiction', 'Fantasy', 'Science Fiction', 'Mystery / Thriller', 'Historical Fiction', 'Horror', 'Romance', 'Contemporary'];
const roles = ['Protagonist', 'Antagonist', 'Mentor', 'Sidekick', 'Love Interest', 'Reluctant Hero', 'Anti-Hero'];

export default function CharacterProfileDesigner() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Protagonist');
  const [genre, setGenre] = useState('Fantasy');
  const [traits, setTraits] = useState('');
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<CharacterResult | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !traits) {
      setError('Please provide a name and some basic traits.');
      return;
    }
    setLoading(true);
    setError('');
    
    try {
      const data = await generateCharacterProfile(name, role, genre, traits);
      setProfile(data);
    } catch (err) {
      console.error(err);
      setError('AI could not craft the character. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyProfile = () => {
    if (!profile) return;
    const text = Object.entries(profile).map(([k, v]) => `${k.toUpperCase()}: ${v}`).join('\n\n');
    navigator.clipboard.writeText(text);
    alert('Full profile copied!');
  };

  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy tracking-tight">AI Character Profile Designer</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Breathe life into your cast. Generate deep, psychological profiles including background, motivation, and conflicts for your characters.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 mb-16">
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Character Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                  <input 
                    type="text" 
                    value={name} 
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g., Elara Vance" 
                    className="w-full p-4 pl-12 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none text-navy font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Narrative Role</label>
                <select value={role} onChange={e => setRole(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none">
                  {roles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Genre / World Type</label>
                <select value={genre} onChange={e => setGenre(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none">
                  {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Initial Traits / Vibe</label>
                <input 
                  type="text" 
                  value={traits} 
                  onChange={e => setTraits(e.target.value)}
                  placeholder="e.g., cynical, expert archer, hidden royal heritage" 
                  className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary h-16 text-lg flex items-center justify-center space-x-3 disabled:opacity-50 shadow-xl"
            >
              {loading ? <Loader2 className="animate-spin" /> : <UserPlus />}
              <span>{loading ? 'Consulting Your Character...' : 'Generate Full Character Profile'}</span>
            </button>
          </form>

          {error && <div className="mt-8 p-4 bg-red-50 text-red-600 rounded-xl text-center">{error}</div>}
        </div>

        {profile && (
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden mb-20 animate-in zoom-in-95 duration-500">
            <div className="bg-navy p-8 text-white flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold font-serif text-gold">{profile.name}</h2>
                <p className="text-white/60 text-sm uppercase tracking-widest mt-1">{profile.age} • {role} • {genre}</p>
              </div>
              <button 
                onClick={copyProfile} 
                className="bg-white/10 hover:bg-white/20 p-3 rounded-xl transition-colors flex items-center space-x-2 text-gold font-bold text-xs"
              >
                <Copy size={16} /> <span>COPY ALL</span>
              </button>
            </div>
            
            <div className="p-8 md:p-12 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <section>
                  <h4 className="flex items-center text-xs font-black uppercase tracking-widest text-gold mb-4">
                    <span className="w-6 h-px bg-gold mr-2"></span> Physical Appearance
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{profile.physicalAppearance}</p>
                </section>
                <section>
                  <h4 className="flex items-center text-xs font-black uppercase tracking-widest text-gold mb-4">
                    <span className="w-6 h-px bg-gold mr-2"></span> Personality
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{profile.personality}</p>
                </section>
              </div>

              <div className="h-px bg-gray-50 w-full"></div>

              <section>
                <h4 className="flex items-center text-xs font-black uppercase tracking-widest text-gold mb-4">
                  <span className="w-6 h-px bg-gold mr-2"></span> Origin & Background
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed italic">{profile.background}</p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 bg-gray-50 rounded-3xl border border-gray-100">
                <div className="space-y-2">
                  <h5 className="font-bold text-navy text-sm uppercase tracking-tight">Core Motivation</h5>
                  <p className="text-xs text-gray-500">{profile.motivation}</p>
                </div>
                <div className="space-y-2 border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-8">
                  <h5 className="font-bold text-navy text-sm uppercase tracking-tight">Internal Conflict</h5>
                  <p className="text-xs text-gray-500">{profile.internalConflict}</p>
                </div>
                <div className="space-y-2 border-t md:border-t-0 md:border-l border-gray-200 pt-4 md:pt-0 md:pl-8">
                  <h5 className="font-bold text-navy text-sm uppercase tracking-tight">External Conflict</h5>
                  <p className="text-xs text-gray-500">{profile.externalConflict}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <article className="mt-20 prose prose-lg max-w-none text-gray-600 border-t border-gray-100 pt-16">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy tracking-tight">Crafting Believable Characters for Your Novel</h2>
          <p>Great stories aren&apos;t just about events; they are about how characters change in response to those events. A truly memorable character needs to be more than a set of tropes—they need &quot;wants&quot; and &quot;needs&quot; that drive the narrative forward.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="p-8 bg-white border border-gray-100 rounded-3xl flex items-start">
              <div className="w-10 h-10 bg-gold/10 text-gold rounded-lg flex items-center justify-center shrink-0 mr-4">
                <ChevronRight size={20} />
              </div>
              <div>
                <h4 className="font-bold text-navy mb-1">External Goals (The Want)</h4>
                <p className="text-sm">What is the tangible thing the character is trying to achieve? A lost treasure, a promotion, survival in a post-apocalyptic world.</p>
              </div>
            </div>
            <div className="p-8 bg-white border border-gray-100 rounded-3xl flex items-start">
              <div className="w-10 h-10 bg-gold/10 text-gold rounded-lg flex items-center justify-center shrink-0 mr-4">
                <ChevronRight size={20} />
              </div>
              <div>
                <h4 className="font-bold text-navy mb-1">The Internal Void (The Need)</h4>
                <p className="text-sm">What is the emotional or psychological lesson the character must learn? To forgive themselves, to trust others, to find self-worth.</p>
              </div>
            </div>
          </div>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-navy">The Power of Conflict</h3>
          <p>Conflict is the engine of fiction. Our generator focuses heavily on Internal and External conflict because that is where drama lives. Internal conflict represents the character at war with themselves (fear, doubt, conflicting values), while external conflict is the character at war with the world around them (enemies, society, nature).</p>

          <div className="p-8 bg-navy text-white rounded-3xl mt-12 flex items-center space-x-6">
            <div className="hidden sm:block">
              <FileText size={48} className="text-gold opacity-50" />
            </div>
            <div>
              <h4 className="font-bold text-gold uppercase text-xs tracking-widest mb-2">Writing Exercise:</h4>
              <p className="text-sm italic leading-relaxed">&quot;Once you have your profile, try writing a short 100-word scene where this character is ordering coffee while running late for something important. How does their personality and internal conflict leak through in that small moment?&quot;</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
