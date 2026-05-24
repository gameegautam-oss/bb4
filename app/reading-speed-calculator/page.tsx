'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Timer, 
  Play, 
  CheckCircle2, 
  BookOpen, 
  History, 
  AlertCircle, 
  Clock, 
  Info,
  RotateCcw,
  Book as BookIcon
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';

const SAMPLE_PASSAGE = `In the heart of the city, where the neon lights flickered like dying stars, a small clock shop stood as a quiet sentinel of a bygone era. Mr. Abernathy, a man whose wrinkles seemed to tell more stories than the books on his shelves, meticulously adjusted the gears of a delicate pocket watch. The rhythmic ticking of a hundred clocks created a mechanical heartbeat that filled the room, a sound both comforting and relentless. Outside, the world moved with a frantic urgency that he had long since abandoned. He preferred the steady pulse of his workshop, where time was something to be measured and mended, rather than something to be feared. As he worked, a single ray of golden sunlight pierced through the dust motes dancing in the air, illuminating a stack of ancient journals tucked away in the corner. Each one represented a life observed, a series of moments captured in ink. He smiled to himself, knowing that while the city might roar and rush, here in his sanctuary, every second was treated with the reverence it deserved. In this place, time didn't just pass; it hummed with purpose.`;

const SAMPLE_WORD_COUNT = SAMPLE_PASSAGE.trim().split(/\s+/).length;

const BOOK_PRESETS = [
  { name: 'Average Novel', words: 90000 },
  { name: 'Short Story', words: 5000 },
  { name: 'Non-Fiction / Business', words: 50000 },
  { name: 'Epic Fantasy', words: 250000 },
  { name: 'Quick Read / Novella', words: 25000 },
];

export default function ReadingSpeedCalculator() {
  const [testStarted, setTestStarted] = useState(false);
  const [testFinished, setTestFinished] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [wpm, setWpm] = useState<number | null>(null);
  const [bookWordCount, setBookWordCount] = useState(90000);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (testStarted && !testFinished) {
      timerRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [testStarted, testFinished]);

  const startTest = () => {
    setTestStarted(true);
    setTestFinished(false);
    setWpm(null);
    setElapsedTime(0);
    setStartTime(Date.now());
  };

  const finishTest = () => {
    if (!startTime) return;
    const finalTimeInSeconds = (Date.now() - startTime) / 1000;
    const calculatedWpm = Math.round((SAMPLE_WORD_COUNT / finalTimeInSeconds) * 60);
    setWpm(calculatedWpm);
    setTestFinished(true);
  };

  const reset = () => {
    setTestStarted(false);
    setTestFinished(false);
    setElapsedTime(0);
    setWpm(null);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateEstimate = () => {
    if (!wpm) return null;
    const totalMinutes = bookWordCount / wpm;
    const hours = Math.floor(totalMinutes / 60);
    const minutes = Math.round(totalMinutes % 60);
    return { hours, minutes };
  };

  const estimate = calculateEstimate();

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
            <Timer className="text-gold w-8 h-8" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif text-navy tracking-tight">Reading Speed Calculator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Discover your Words Per Minute (WPM) and accurately estimate exactly how many hours it will take you to finish your next book.</p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Test Section */}
          <section className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="p-8 md:p-12 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-navy text-white">
              <div>
                <h2 className="text-2xl font-bold flex items-center">
                  <Play className="text-gold mr-2" size={20} />
                  Speed Test
                </h2>
                <p className="text-white/60 text-sm mt-1">Ready your mind and click start to begin reading the passage.</p>
              </div>
              <div className="bg-white/10 px-6 py-4 rounded-2xl flex items-center space-x-6 min-w-[200px] justify-center">
                <div className="text-center">
                  <div className="text-gold font-mono text-2xl font-bold">{formatTime(elapsedTime)}</div>
                  <div className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Elapsed Time</div>
                </div>
                {wpm && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-center border-l border-white/20 pl-6"
                  >
                    <div className="text-gold font-mono text-2xl font-bold">{wpm}</div>
                    <div className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Your WPM</div>
                  </motion.div>
                )}
              </div>
            </div>

            <div className="p-8 md:p-12">
              <AnimatePresence mode="wait">
                {!testStarted ? (
                  <motion.div 
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12"
                  >
                    <div className="max-w-md mx-auto">
                      <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <BookOpen className="text-gray-300" size={40} />
                      </div>
                      <h3 className="text-xl font-bold text-navy mb-4">How it works:</h3>
                      <ul className="text-gray-500 text-sm space-y-3 mb-10 text-left list-disc pl-5">
                        <li>The passage below is approximately {SAMPLE_WORD_COUNT} words long.</li>
                        <li>Read at your <strong>natural comfortably pace</strong> (don&apos;t rush).</li>
                        <li>Click &quot;Done&quot; as soon as you finish the last word.</li>
                      </ul>
                      <button 
                        onClick={startTest}
                        className="btn-primary w-full h-16 text-lg flex items-center justify-center space-x-3 shadow-xl hover:scale-[1.02] transition-transform"
                      >
                        <Play size={20} />
                        <span>Start Reading Test</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="active"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative"
                  >
                    <div className={`text-xl leading-relaxed font-serif text-navy transition-all duration-700 ${testFinished ? 'opacity-30 blur-[2px]' : 'opacity-100'}`}>
                      {SAMPLE_PASSAGE}
                    </div>

                    {!testFinished ? (
                      <div className="mt-12">
                        <button 
                          onClick={finishTest}
                          className="btn-primary w-full h-16 text-lg flex items-center justify-center space-x-3 shadow-lg"
                        >
                          <CheckCircle2 size={24} />
                          <span>I&apos;m Done Reading</span>
                        </button>
                      </div>
                    ) : (
                      <div className="mt-12 flex flex-col md:flex-row gap-4">
                        <button 
                          onClick={reset}
                          className="flex-1 bg-navy text-white h-16 rounded-xl font-bold flex items-center justify-center space-x-2"
                        >
                          <RotateCcw size={20} />
                          <span>Try Again</span>
                        </button>
                        <a 
                          href="#estimator"
                          className="flex-1 border-2 border-gold text-gold h-16 rounded-xl font-bold flex items-center justify-center space-x-2"
                        >
                          <span>See Your Estimation</span>
                          <CheckCircle2 size={20} />
                        </a>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* Estimation Section */}
          <section id="estimator" className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 mb-20 scroll-mt-24">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center">
                <History className="text-gold" size={24} />
              </div>
              <h2 className="text-2xl font-bold text-navy font-serif">Completion Estimator</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Target Book Word Count</label>
                  <div className="relative">
                    <input 
                      type="number"
                      value={bookWordCount}
                      onChange={(e) => setBookWordCount(Number(e.target.value))}
                      className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gold outline-none text-navy font-bold text-lg"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 font-bold">WORDS</div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Popular Presets</label>
                  <div className="grid grid-cols-1 gap-2">
                    {BOOK_PRESETS.map((preset) => (
                      <button 
                        key={preset.name}
                        onClick={() => setBookWordCount(preset.words)}
                        className={`flex justify-between items-center p-4 rounded-xl border text-sm transition-all ${bookWordCount === preset.words ? 'border-gold bg-gold/5 text-navy font-bold' : 'border-gray-100 hover:border-gray-200 text-gray-500'}`}
                      >
                        <span>{preset.name}</span>
                        <span className="opacity-50">{preset.words.toLocaleString()} words</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-navy rounded-3xl p-10 text-white relative overflow-hidden flex flex-col justify-center">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Clock size={120} />
                </div>
                
                <h3 className="text-gold text-xs font-black uppercase tracking-[0.2em] mb-6">Estimated Reading Time</h3>
                
                {wpm ? (
                  <div className="relative z-10">
                    <div className="flex items-baseline space-x-2 mb-2">
                      <span className="text-6xl font-bold tracking-tighter">{estimate?.hours}</span>
                      <span className="text-gold font-bold text-xl uppercase">Hours</span>
                      <span className="text-6xl font-bold tracking-tighter">{estimate?.minutes}</span>
                      <span className="text-gold font-bold text-xl uppercase">Mins</span>
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed max-w-[280px]">
                      Based on your current speed of <span className="text-white font-bold">{wpm} WPM</span>.
                    </p>
                  </div>
                ) : (
                  <div className="relative z-10 border-2 border-dashed border-white/20 rounded-2xl p-8 text-center">
                    <AlertCircle className="mx-auto mb-4 opacity-50" size={32} />
                    <p className="text-white/40 text-sm italic">Take the speed test above to see your estimated completion time.</p>
                  </div>
                )}

                <div className="mt-10 pt-8 border-t border-white/10 relative z-10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Info className="text-gold" size={18} />
                    </div>
                    <p className="text-[10px] text-white/40 leading-tight uppercase font-bold tracking-[0.1em]">
                      Note: Reading speed varies based on complexity and focus level.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <article className="prose prose-lg max-w-none text-gray-600 border-t border-gray-100 pt-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 font-serif text-navy">Understanding Your Reading Pace</h2>
                <p>The average adult reads at a speed of 200 to 250 words per minute. Prolific readers, or those who have mastered speed-reading techniques, often sit comfortably between 400 and 700 WPM.</p>
                <p>However, speed is rarely the primary goal of reading. For fiction enthusiasts, a slower pace often allows for better visualization and emotional connection with the characters. For students and technical readers, comprehension is vastly more important than the clock.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gold/10 text-gold p-2 rounded-lg mt-1"><Clock size={20} /></div>
                  <div>
                    <h4 className="font-bold text-navy text-sm uppercase tracking-wide">Deep Reading</h4>
                    <p className="text-xs text-gray-500">100 - 150 WPM. Used for poetry, dense technical manuals, or spiritual texts where every syllable carries weight.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-navy text-white p-2 rounded-lg mt-1"><BookIcon size={20} /></div>
                  <div>
                    <h4 className="font-bold text-navy text-sm uppercase tracking-wide">Pleasure Reading</h4>
                    <p className="text-xs text-gray-500">200 - 300 WPM. The standard for novels and news articles. Fast enough to gain momentum, slow enough to enjoy.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gold/10 text-gold p-2 rounded-lg mt-1"><Timer size={20} /></div>
                  <div>
                    <h4 className="font-bold text-navy text-sm uppercase tracking-wide">Skimming</h4>
                    <p className="text-xs text-gray-500">500+ WPM. Useful for identifying main ideas in reports or finding specific information in larger bodies of text.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-navy p-10 rounded-3xl mt-16 text-white relative overflow-hidden text-center">
              <h3 className="text-2xl font-bold mb-6 font-serif relative z-10">How word counts vary across genres:</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                <div className="p-4 bg-white/5 rounded-2xl">
                  <div className="text-gold font-bold">~40k</div>
                  <div className="text-[10px] uppercase text-white/40 font-bold">Middle Grade</div>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl">
                  <div className="text-gold font-bold">~80k</div>
                  <div className="text-[10px] uppercase text-white/40 font-bold">YA Fiction</div>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl">
                  <div className="text-gold font-bold">~100k</div>
                  <div className="text-[10px] uppercase text-white/40 font-bold">Fantasy / Sci-Fi</div>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl">
                  <div className="text-gold font-bold">~1M+</div>
                  <div className="text-[10px] uppercase text-white/40 font-bold">Wheel of Time</div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
