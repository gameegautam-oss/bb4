'use client';

import React, { useState, useEffect } from 'react';
import { 
  BarChart2, 
  Plus, 
  Trash2, 
  Edit2, 
  Download, 
  Star, 
  BookOpen, 
  CheckCircle2,
  PieChart as PieIcon,
  Calendar
} from 'lucide-react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement 
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import Breadcrumbs from '@/components/Breadcrumbs';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  BarElement, 
  ArcElement,
  Title, 
  Tooltip, 
  Legend
);

interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  startDate: string;
  endDate: string;
  rating: number;
  notes: string;
}

export default function ReadingTracker() {
  const [books, setBooks] = useState<Book[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('bb-books');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  const [goal, setGoal] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('bb-goal');
      return saved ? Number(saved) : 12;
    }
    return 12;
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: 'Fiction',
    startDate: '',
    endDate: '',
    rating: 5,
    notes: ''
  });

  // Load data - removed as it's now in state initializer
  
  // Save data
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('bb-books', JSON.stringify(books));
      localStorage.setItem('bb-goal', goal.toString());
    }
  }, [books, goal]);

  const resetForm = React.useCallback(() => {
    setFormData({ title: '', author: '', genre: 'Fiction', startDate: '', endDate: '', rating: 5, notes: '' });
    setEditingId(null);
    setIsFormOpen(false);
  }, []);

  const handleAddBook = React.useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setBooks(books.map(b => b.id === editingId ? { ...formData, id: editingId } : b));
    } else {
      const newBook = { ...formData, id: Math.random().toString(36).substring(2, 9) };
      setBooks([newBook, ...books]);
    }
    resetForm();
  }, [editingId, books, formData, resetForm]);

  const editBook = (book: Book) => {
    setFormData(book);
    setEditingId(book.id);
    setIsFormOpen(true);
  };

  const deleteBook = (id: string) => {
    if (confirm('Are you sure you want to delete this book?')) {
      setBooks(books.filter(b => b.id !== id));
    }
  };

  const exportToCSV = () => {
    const headers = ['Title', 'Author', 'Genre', 'Start Date', 'End Date', 'Rating', 'Notes'];
    const rows = books.map(b => [b.title, b.author, b.genre, b.startDate, b.endDate, b.rating, b.notes]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "reading-tracker-export.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Chart Data
  const genreData = {
    labels: Array.from(new Set(books.map(b => b.genre))),
    datasets: [{
      label: '# of Books',
      data: Array.from(new Set(books.map(b => b.genre))).map(g => books.filter(b => b.genre === g).length),
      backgroundColor: ['#1a1a2e', '#f5a623', '#4a4a4a', '#8e8e8e', '#d1d1d1'],
      borderWidth: 1,
    }]
  };

  const monthlyLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyData = {
    labels: monthlyLabels,
    datasets: [{
      label: 'Books Read',
      data: monthlyLabels.map((_, i) => books.filter(b => b.endDate && new Date(b.endDate).getMonth() === i).length),
      backgroundColor: '#f5a623',
    }]
  };

  return (
    <div className="bg-offwhite min-h-screen pb-20">
      <Breadcrumbs />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 font-serif text-navy">Reading Goal Tracker (Advanced)</h1>
            <p className="text-gray-600">Track your literacy goals, visualize progress with interactive dashboards, and archive your collection.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center">
              <span className="text-sm font-bold text-gray-400 mr-3">YEARLY GOAL</span>
              <input 
                type="number" 
                value={goal} 
                onChange={(e) => setGoal(Number(e.target.value))}
                className="w-16 font-bold text-lg text-navy focus:outline-none"
              />
            </div>
            <button 
              onClick={() => setIsFormOpen(true)}
              className="btn-primary h-14 flex items-center space-x-2"
            >
              <Plus size={20} /> <span>Add Book</span>
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h4 className="text-gray-400 text-xs font-bold uppercase mb-2">Total Books</h4>
            <div className="text-3xl font-black text-navy">{books.length}</div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 md:col-span-2">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-gray-400 text-xs font-bold uppercase">Yearly Progress</h4>
              <span className="text-navy font-bold">{Math.round((books.length / goal) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
              <div 
                className="bg-gold h-full rounded-full transition-all duration-1000" 
                style={{ width: `${Math.min(100, (books.length / goal) * 100)}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-gray-400 mt-2">{books.length} of {goal} books read</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h4 className="text-gray-400 text-xs font-bold uppercase mb-2">Rating Avg</h4>
            <div className="text-3xl font-black text-navy">
              {books.length > 0 ? (books.reduce((acc, b) => acc + b.rating, 0) / books.length).toFixed(1) : '0.0'}
              <span className="text-gold text-lg ml-1">★</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold flex items-center text-navy">
                  <BookOpen className="mr-2 text-gold" size={20} /> My Bookshelf
                </h3>
                {books.length > 0 && (
                  <button onClick={exportToCSV} className="text-xs font-bold text-gold hover:text-navy flex items-center transition-colors">
                    <Download size={14} className="mr-1" /> EXPORT CSV
                  </button>
                )}
              </div>
              
              <div className="divide-y divide-gray-50">
                {books.length === 0 ? (
                  <div className="py-24 text-center">
                    <BookOpen size={48} className="mx-auto text-gray-200 mb-4" />
                    <p className="text-gray-400 italic">Your bookshelf is empty. Add your first book above!</p>
                  </div>
                ) : (
                  books.map(book => (
                    <div key={book.id} className="p-6 hover:bg-gray-50 transition-colors flex items-start justify-between">
                      <div className="flex-grow">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-bold text-lg text-navy">{book.title}</h4>
                          <span className="text-xs bg-gold/10 text-gold px-2 py-0.5 rounded font-bold uppercase">{book.genre}</span>
                        </div>
                        <p className="text-gray-500 text-sm mb-3">by {book.author}</p>
                        <div className="flex space-x-4 text-xs text-gray-400">
                          <span className="flex items-center"><Calendar size={12} className="mr-1" /> {book.endDate || 'In Progress'}</span>
                          <span className="flex items-center text-gold">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={12} fill={i < book.rating ? 'currentColor' : 'none'} className="mr-0.5" />
                            ))}
                          </span>
                        </div>
                        {book.notes && <p className="text-gray-600 text-sm mt-3 border-l-2 border-gray-200 pl-4 italic">&quot;{book.notes}&quot;</p>}
                      </div>
                      <div className="flex flex-col space-y-2 opacity-0 group-hover:opacity-100 md:opacity-100 transition-opacity">
                        <button onClick={() => editBook(book)} className="p-2 text-gray-400 hover:text-gold transition-colors"><Edit2 size={16}/></button>
                        <button onClick={() => deleteBook(book.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={16}/></button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Charts Sidebar */}
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold mb-6 flex items-center text-navy text-sm uppercase tracking-widest">
                <PieIcon className="mr-2 text-gold" size={16} /> Genre Breakdown
              </h3>
              <div className="h-64">
                <Pie data={genreData} options={{ maintainAspectRatio: false }} />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="font-bold mb-6 flex items-center text-navy text-sm uppercase tracking-widest">
                <BarChart2 className="mr-2 text-gold" size={16} /> Reading Over Time
              </h3>
              <div className="h-64">
                <Bar data={monthlyData} options={{ maintainAspectRatio: false }} />
              </div>
            </div>

          </div>
        </div>

        {/* Modal Overlay */}
        {isFormOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={resetForm}></div>
            <div className="bg-white rounded-3xl w-full max-w-2xl relative z-70 overflow-hidden shadow-2xl">
              <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-2xl font-bold font-serif text-navy">{editingId ? 'Edit Book' : 'Add New Book'}</h3>
                <button onClick={resetForm} className="text-gray-400 hover:text-navy"><Plus className="rotate-45" size={32} /></button>
              </div>
              <form onSubmit={handleAddBook} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Book Title</label>
                  <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:border-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Author</label>
                  <input required value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:border-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Genre</label>
                  <select value={formData.genre} onChange={e => setFormData({...formData, genre: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:border-gold outline-none">
                    <option>Fiction</option>
                    <option>Non-Fiction</option>
                    <option>Fantasy</option>
                    <option>Mystery</option>
                    <option>Biography</option>
                    <option>Science</option>
                    <option>Business</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Start Date</label>
                  <input type="date" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:border-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">End Date</label>
                  <input type="date" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:border-gold outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Rating</label>
                  <div className="flex space-x-2 p-2">
                    {[1, 2, 3, 4, 5].map(s => (
                      <button key={s} type="button" onClick={() => setFormData({...formData, rating: s})} className={`${formData.rating >= s ? 'text-gold' : 'text-gray-200'} transition-colors`}>
                        <Star size={24} fill={formData.rating >= s ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Notes</label>
                  <textarea value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:border-gold outline-none h-32"></textarea>
                </div>
                <div className="md:col-span-2 flex space-x-4">
                  <button type="button" onClick={resetForm} className="flex-1 p-4 border border-gray-100 rounded-xl font-bold hover:bg-gray-50 transition-colors">Cancel</button>
                  <button type="submit" className="flex-1 btn-primary p-4 h-auto">{editingId ? 'Update Book' : 'Add to Collection'}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <article className="mt-20 prose prose-lg max-w-none text-gray-600">
          <h2 className="text-3xl font-bold mb-6 font-serif text-navy">Mastering Your Reading Goals with a Digital Tracker</h2>
          <p>We&apos;ve all been there: you start the year with a resolution to read more books, but by March, the momentum has faded. Tracking your reading habit isn&apos;t just about recording data; it&apos;s about building a sustainable and rewarding lifestyle. Our reading tracker provides the psychological visual cues needed to stay committed to your goals.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-10">
            <div className="bg-gold/5 p-6 rounded-xl border border-gold/10">
              <h4 className="font-bold text-navy mb-2 flex items-center"><CheckCircle2 size={16} className="mr-2 text-gold" /> Gamify Your Habit</h4>
              <p className="text-sm">Seeing your progress bar grow and your yearly goal get closer turns reading into a rewarding game. This &quot;streak&quot; mentality encourages you to pick up a book instead of your phone.</p>
            </div>
            <div className="bg-navy/5 p-6 rounded-xl border border-navy/10">
              <h4 className="font-bold text-navy mb-2 flex items-center"><CheckCircle2 size={16} className="mr-2 text-gold" /> Analyze Diversity</h4>
              <p className="text-sm">Are you stuck in a single genre? Our Pie Chart analysis helps you identify your reading patterns, encouraging you to branch out into new areas like non-fiction, biographies, or science.</p>
            </div>
          </div>
          
          <h3 className="text-xl font-bold mt-8 mb-4 text-navy">Why Privacy Matters in Reading</h3>
          <p>Unlike large social reading networks, BookBoss&apos; Reading Tracker stores all your data locally in your browser. This means your notes, reading speeds, and ratings are for your eyes only. No algorithms, no public pressure—just you and your books.</p>
        </article>
      </div>
    </div>
  );
}
