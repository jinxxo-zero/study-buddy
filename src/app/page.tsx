"use client";

import { useState } from "react";
import { MoveRight, Timer, Brain, GraduationCap, BookOpen, Mail, Github, Twitter, ChevronDown, ChevronUp, CheckSquare, StickyNote, BarChart, Headphones } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen font-sans selection:bg-teal-500/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-violet-600" />
            <span className="text-lg font-semibold tracking-tight text-white">Study Buddy</span>
          </div>
          <div className="hidden items-center gap-8 text-sm font-medium text-zinc-400 md:flex">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#preview" className="hover:text-white transition-colors">Preview</a>
            <a href="#bg" className="hover:text-white transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <button className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200 transition-colors">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 text-center">
        {/* Abstract Background Glow */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-500/20 blur-[100px]" />
        <div className="pointer-events-none absolute top-40 right-0 h-[300px] w-[300px] rounded-full bg-teal-500/10 blur-[80px]" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-500"></span>
            </span>
            v2.0 Now Available
          </div>
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl">
            Focus better. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-teal-400">
              Learn faster.
            </span>
          </h1>
          <p className="mb-10 text-lg text-zinc-400 md:text-xl">
            The all-in-one workspace for students. Master your subjects with <br className="hidden md:block" />
            advanced active recall tools and distraction-free timers.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button className="flex items-center gap-2 rounded-full bg-violet-600 px-8 py-4 text-base font-medium text-white hover:bg-violet-500 transition-all shadow-lg shadow-violet-500/25">
              Start Studying <MoveRight className="h-4 w-4" />
            </button>
            <button className="flex items-center gap-2 rounded-full border border-zinc-800 bg-black/50 px-8 py-4 text-base font-medium text-white hover:bg-zinc-900 backdrop-blur-sm transition-all">
              View Demo
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">Everything you need to excel</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Replaces 5 different apps. Seamlessly integrated.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={<Timer className="h-6 w-6 text-teal-400" />}
              title="Pomodoro Timer"
              description="Customizable focus sessions with ambient sounds and stats tracking."
            />
            <FeatureCard
              icon={<Brain className="h-6 w-6 text-violet-400" />}
              title="Flashcards"
              description="Spaced repetition algorithm to help you remember concepts forever."
            />
            <FeatureCard
              icon={<GraduationCap className="h-6 w-6 text-indigo-400" />}
              title="Smart Quizzes"
              description="AI-generated quizzes based on your notes and weak areas."
            />
            <FeatureCard
              icon={<BookOpen className="h-6 w-6 text-pink-400" />}
              title="Focus Reader"
              description="Distraction-free reading mode for PDFs and articles."
            />
            <FeatureCard
              icon={<CheckSquare className="h-6 w-6 text-green-400" />}
              title="To-Do Planner"
              description="Organize your tasks with a drag-and-drop kanban board."
            />
            <FeatureCard
              icon={<StickyNote className="h-6 w-6 text-yellow-400" />}
              title="Smart Notes"
              description="Markdown-supported notes with auto-linking and bidirectional references."
            />
            <FeatureCard
              icon={<BarChart className="h-6 w-6 text-blue-400" />}
              title="Study Stats"
              description="Visualize your productivity trends and focus hours over time."
            />
            <FeatureCard
              icon={<Headphones className="h-6 w-6 text-rose-400" />}
              title="Focus Sounds"
              description="Curated lo-fi, white noise, and binaural beats for deep concentration."
            />
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section id="preview" className="py-24 relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">Designed for Deep Work</h2>
          </div>

          <div className="relative mx-auto max-w-4xl rounded-xl border border-white/10 bg-zinc-900/50 shadow-2xl backdrop-blur-xl">
            {/* Window Controls */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/5">
              <div className="h-3 w-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="h-3 w-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>

            {/* Mock UI Content */}
            <div className="grid md:grid-cols-[250px_1fr] h-[500px]">
              {/* Sidebar */}
              <div className="hidden md:block border-r border-white/5 bg-black/20 p-4 space-y-4">
                <div className="h-8 w-24 rounded bg-white/10 animate-pulse" />
                <div className="space-y-2 pt-4">
                  <div className="h-4 w-full rounded bg-white/5" />
                  <div className="h-4 w-3/4 rounded bg-white/5" />
                  <div className="h-4 w-5/6 rounded bg-white/5" />
                </div>
              </div>
              {/* Main Content */}
              <div className="p-8 flex items-center justify-center relative">
                {/* Timer Circle */}
                <div className="absolute inset-0 bg-violet-500/5 blur-3xl pointer-events-none" />
                <div className="relative flex flex-col items-center">
                  <div className="flex h-64 w-64 items-center justify-center rounded-full border-4 border-white/5 bg-black/40 shadow-inner">
                    <div className="text-center">
                      <div className="text-6xl font-light text-white font-mono">25:00</div>
                      <div className="mt-2 text-sm uppercase tracking-widest text-zinc-500">Focus</div>
                    </div>
                  </div>
                  <div className="mt-8 flex gap-4">
                    <button className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                      <span className="sr-only">Play</span>
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    </button>
                    <button className="h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                      <span className="sr-only">Reset</span>
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-black/30">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold text-white">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <FAQItem question="Is Study Buddy free to use?" answer="Yes! The core features like timer and basic flashcards are completely free. We also offer a Pro plan for advanced analytics." />
            <FAQItem question="Can I sync across devices?" answer="Absolutely. Your data syncs instantly between your laptop, tablet, and phone." />
            <FAQItem question="Does it work offline?" answer="Yes, the timer and flashcards work perfectly offline. Your progress syncs once you're back online." />
            <FAQItem question="How does the AI quiz generation work?" answer="Simply upload your notes or PDF, and our AI analyzes content to create relevant multiple-choice or written answer questions." />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-6 text-3xl font-bold text-white">Ready to boost your productivity?</h2>
          <p className="mb-8 text-zinc-400">Join thousands of students focusing better today.</p>
          <div className="flex flex-col items-center justify-center gap-6">
            <a href="mailto:hello@studybuddy.com" className="flex items-center gap-2 text-xl font-medium text-white hover:text-violet-400 transition-colors">
              <Mail className="h-6 w-6" /> hello@studybuddy.com
            </a>
            <div className="flex gap-4">
              <button className="rounded-full bg-white/5 p-3 hover:bg-white/10 transition-colors"><Twitter className="h-5 w-5 text-white" /></button>
              <button className="rounded-full bg-white/5 p-3 hover:bg-white/10 transition-colors"><Github className="h-5 w-5 text-white" /></button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 text-center">
        <p className="text-zinc-600 text-sm">© {new Date().getFullYear()} Study Buddy. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group rounded-2xl border border-white/5 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-violet-500/20 hover:bg-zinc-900 hover:shadow-2xl hover:shadow-violet-500/10">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/5">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-4 text-left font-medium text-zinc-200 hover:text-white"
      >
        {question}
        {isOpen ? <ChevronUp className="h-5 w-5 text-zinc-500" /> : <ChevronDown className="h-5 w-5 text-zinc-500" />}
      </button>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="overflow-hidden"
        >
          <p className="pb-4 text-zinc-400">{answer}</p>
        </motion.div>
      )}
    </div>
  );
}
