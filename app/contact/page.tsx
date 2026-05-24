'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function Contact() {
  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy">Get in Touch</h1>
          <p className="text-gray-600 max-w-xl mx-auto">Have questions, feedback, or a tool suggestion? We&apos;d love to hear from you. Drop us a message below.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-navy text-white p-10 rounded-3xl shadow-xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150"></div>
              
              <h3 className="text-2xl font-bold font-serif mb-8 text-gold relative z-10">Contact Information</h3>
              <div className="space-y-8 relative z-10">
                <div className="flex items-start">
                  <div className="p-3 bg-white/10 rounded-xl mr-4 text-gold"><Mail size={24} /></div>
                  <div>
                    <div className="text-xs font-bold uppercase text-gray-400 mb-1">Email Us</div>
                    <div className="text-lg">contact@bookboss.in</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-3 bg-white/10 rounded-xl mr-4 text-gold"><MapPin size={24} /></div>
                  <div>
                    <div className="text-xs font-bold uppercase text-gray-400 mb-1">Location</div>
                    <div className="text-lg">Pune, Maharashtra, India</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="p-3 bg-white/10 rounded-xl mr-4 text-gold"><Clock size={24} /></div>
                  <div>
                    <div className="text-xs font-bold uppercase text-gray-400 mb-1">Response Time</div>
                    <div className="text-lg">Usually within 24-48 hours</div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-white/10 flex space-x-4">
                {/* Social Placeholders */}
                <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold transition-colors cursor-pointer text-white">
                  <i className="fab fa-facebook-f"></i>
                </div>
                <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold transition-colors cursor-pointer text-white">
                  <i className="fab fa-twitter"></i>
                </div>
                <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-gold hover:border-gold transition-colors cursor-pointer text-white">
                  <i className="fab fa-instagram"></i>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm flex items-start">
              <MessageSquare className="text-gold mr-4 flex-shrink-0" size={32} />
              <div>
                <h4 className="font-bold text-navy mb-2">Frequently Asked Questions</h4>
                <p className="text-sm text-gray-500 mb-4">Most questions regarding tool usage and privacy can be found in our FAQ section on the homepage.</p>
                <Link href="/#faq" className="text-gold font-bold text-xs uppercase hover:underline">View FAQs →</Link>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
              <form action="https://formspree.io/f/YOUR_ID" method="POST" className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Your Name</label>
                  <input 
                    name="name" 
                    type="text" 
                    required 
                    placeholder="Enter full name" 
                    className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:ring-2 focus:ring-gold outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Email Address</label>
                  <input 
                    name="email" 
                    type="email" 
                    required 
                    placeholder="name@email.com" 
                    className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:ring-2 focus:ring-gold outline-none transition-all"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Subject</label>
                  <select 
                    name="subject" 
                    className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:ring-2 focus:ring-gold outline-none transition-all appearance-none"
                  >
                    <option>General Inquiry</option>
                    <option>Tool Suggestion</option>
                    <option>Report a Bug</option>
                    <option>Partnership</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Message</label>
                  <textarea 
                    name="message" 
                    required 
                    placeholder="What can we help you with?" 
                    className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:ring-2 focus:ring-gold outline-none transition-all h-48"
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button 
                    type="submit" 
                    className="w-full btn-primary h-16 text-lg flex items-center justify-center space-x-3 shadow-gold/20 shadow-xl"
                  >
                    <Send size={24} /> <span>Send Message</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
