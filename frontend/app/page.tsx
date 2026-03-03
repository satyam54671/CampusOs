'use client';

import { Sparkles, GraduationCap, Github, Twitter, Linkedin } from 'lucide-react';
import MentorsList from '@/components/MentorsList';
import AnswerGenerator from '@/components/AnswerGenerator';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] flex flex-col items-center pb-24">
      {/* Navbar */}
      <nav className="w-full max-w-7xl px-6 py-8 flex justify-between items-center bg-transparent backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-3 group cursor-pointer group">
          <div className="bg-indigo-600 p-2.5 rounded-2xl group-hover:rotate-6 transition-transform group-active:scale-95 duration-200">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800 flex items-center gap-0.5">
            Campus<span className="text-indigo-600">OS</span>
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
          <a href="#" className="hover:text-indigo-600 transition-colors">Courses</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Resources</a>
          <a href="#" className="hover:text-indigo-600 transition-colors border-b-2 border-indigo-600 text-slate-900 pb-1">AI Prep</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">About</a>
        </div>

        <button className="px-6 h-12 bg-white border border-slate-200 rounded-full text-slate-800 font-bold hover:bg-slate-50 transition-all shadow-sm">
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <section className="w-full max-w-7xl px-6 mt-16 md:mt-24 mb-16 flex flex-col items-center text-center gap-6">
        <div className="px-4 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 text-xs font-bold uppercase tracking-widest flex items-center gap-2 animate-bounce-slow">
          <Sparkles className="w-3.5 h-3.5" />
          Empowered by Gemini AI
        </div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 max-w-4xl leading-[1.1]">
          Prepare your <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent italic">Exam Answers</span> in seconds.
        </h2>
        <p className="text-xl text-slate-500 max-w-2xl font-medium leading-relaxed">
          Get structured, markdown-formatted, and marking-scheme aware answers tailored for your university exams.
        </p>
      </section>

      {/* Main Content */}
      <div className="w-full max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12 animate-in fade-in slide-in-from-bottom-10 duration-1000">

        {/* Sidebar: Mentors (3 col) */}
        <aside className="lg:col-span-4 order-2 lg:order-1">
          <MentorsList />

          <div className="mt-8 p-8 bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl text-white shadow-xl flex flex-col gap-6 group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full -mr-16 -mt-16 blur-3xl group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10">
              <h4 className="font-bold text-xl mb-2">Need 1:1 help?</h4>
              <p className="text-slate-400 text-sm font-medium leading-relaxed">Schedule a private session with any of our verified faculty members.</p>
            </div>
            <button className="relative z-10 w-full h-12 bg-white text-slate-900 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
              Book a Session
            </button>
          </div>
        </aside>

        {/* Main: Generator (8 col) */}
        <section className="lg:col-span-8 order-1 lg:order-2">
          <AnswerGenerator />
        </section>

      </div>

      {/* Footer */}
      <footer className="w-full max-w-7xl px-6 mt-32 pt-16 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-8 opacity-50">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <span className="font-bold text-slate-800">CampusOS</span>
          </div>
          <p className="text-xs font-medium text-slate-500">© 2026 Advanced Exam Prep System.</p>
        </div>

        <div className="flex items-center gap-6">
          <Github className="w-5 h-5 cursor-pointer hover:text-slate-900 transition-colors" />
          <Twitter className="w-5 h-5 cursor-pointer hover:text-slate-900 transition-colors" />
          <Linkedin className="w-5 h-5 cursor-pointer hover:text-slate-900 transition-colors" />
        </div>
      </footer>
    </main>
  );
}
