'use client';

import React from 'react';
import { Heart, Users, Target, BookOpen, Sparkles, ShieldCheck } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function About() {
  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      {/* Hero Section */}
      <section className="bg-navy text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold font-serif mb-6">Our Story</h1>
          <div className="w-20 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 font-light leading-relaxed">
            Founded by passionate readers, writers, and tech enthusiasts, BookBoss was born from a simple observation: the literary world needed smarter tools.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 -mt-12">
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-16 border border-gray-100">
          <article className="prose prose-lg max-w-none text-gray-600">
            <h2 className="text-3xl font-bold text-navy font-serif mb-8 text-center">Empowering Every Reader and Writer</h2>
            <p>At BookBoss, we believe that technology should be an enabler, not a barrier. As students, we often struggled with long reading lists and complex text analysis. As writers, we faced the common hurdles of naming characters and identifying genres. As readers, we wanted a way to capture the magic of books more efficiently.</p>
            
            <p>That&apos;s why we built this platform. We&apos;ve combined the latest advancements in Artificial Intelligence with a deep love for literature to create a suite of tools that help you understand more, create faster, and read better.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 my-16 text-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-navy text-gold rounded-2xl flex items-center justify-center mb-4">
                  <Target size={32} />
                </div>
                <h4 className="font-bold text-navy">Our Mission</h4>
                <p className="text-sm">To democratize access to advanced literary intelligence tools for everyone.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-navy text-gold rounded-2xl flex items-center justify-center mb-4">
                  <Sparkles size={32} />
                </div>
                <h4 className="font-bold text-navy">Our Vision</h4>
                <p className="text-sm">Becoming the world&apos;s most trusted companion for the digital bookshelf.</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-navy text-gold rounded-2xl flex items-center justify-center mb-4">
                  <Heart size={32} />
                </div>
                <h4 className="font-bold text-navy">Our Values</h4>
                <p className="text-sm">Privacy, Accessibility, and Human-Centric AI development.</p>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-navy font-serif mt-12 mb-6">Why BookBoss?</h3>
            <p>Unlike other platforms that hide features behind expensive paywalls or complex registration forms, BookBoss is and always will be 100% free. We operate on a minimal ad-revenue model that allows us to cover our server costs while keeping the user experience clean and focused.</p>
            
            <p>We&apos;ve integrated Gemini AI to power our most complex features, from book summaries to name generators, ensuring that the results you get are not just randomized algorithms, but intelligent, context-aware suggestions.</p>
          </article>

          {/* Stats Bar */}
          <div className="mt-16 pt-16 border-t border-gray-100">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-black text-gold mb-1">7+</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tools Ready</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-gold mb-1">100%</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Always Free</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-gold mb-1">24/7</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">AI Support</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-gold mb-1">0</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">User Logins</div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <section className="mt-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-serif text-navy mb-4">Meet the Team</h2>
            <p className="text-gray-600">The bibliophiles behind the code.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Arjun Sharma', role: 'Lead Developer', emoji: '🧑‍💻' },
              { name: 'Priya Patel', role: 'Content Strategist', emoji: '👩‍🏫' },
              { name: 'Vikram Rao', role: 'UX Designer', emoji: '🎨' }
            ].map(member => (
              <div key={member.name} className="bg-white p-8 rounded-3xl text-center shadow-sm border border-gray-50 flex flex-col items-center">
                <div className="w-24 h-24 bg-navy text-navy rounded-full flex items-center justify-center text-4xl mb-6 shadow-navy/20 shadow-lg">
                  {member.emoji}
                </div>
                <h4 className="text-xl font-bold text-navy mb-1">{member.name}</h4>
                <p className="text-gold font-bold text-xs uppercase tracking-widest">{member.role}</p>
                <div className="mt-6 flex space-x-3">
                  <div className="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gold transition-colors cursor-pointer text-gray-400 hover:text-navy">
                    <i className="fab fa-linkedin-in text-xs"></i>
                  </div>
                  <div className="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gold transition-colors cursor-pointer text-gray-400 hover:text-navy">
                    <i className="fab fa-twitter text-xs"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
