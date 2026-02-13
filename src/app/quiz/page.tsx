"use client";

import { useState } from "react";
import { MoveLeft, Clock, Zap, BookOpen, Layers, Play, RotateCcw, CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SUBJECTS, MOCK_QUESTIONS, Subject, Difficulty, Question } from "@/data/quiz";
import Link from "next/link";
import confetti from 'canvas-confetti';

type QuizMode = 'Quick' | 'Full' | 'Timed' | 'Practice';

export default function QuizPage() {
    const [step, setStep] = useState<'subject' | 'mode' | 'quiz' | 'results'>('subject');
    const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
    const [selectedMode, setSelectedMode] = useState<QuizMode>('Quick');
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [showExplanation, setShowExplanation] = useState(false);
    const [answers, setAnswers] = useState<{ questionId: number, selected: number, correct: boolean }[]>([]);
    const [timeLeft, setTimeLeft] = useState(30);

    // ... (Timer logic to be implemented with useEffect)

    const startQuiz = (subject: Subject, mode: QuizMode) => {
        setSelectedSubject(subject);
        setSelectedMode(mode);

        // Get questions based on mode
        let allQuestions = [
            ...MOCK_QUESTIONS[subject.id].Easy,
            ...MOCK_QUESTIONS[subject.id].Medium,
            ...MOCK_QUESTIONS[subject.id].Hard
        ];

        let quizQuestions: Question[] = [];
        if (mode === 'Quick') quizQuestions = allQuestions.slice(0, 5);
        else if (mode === 'Full') quizQuestions = allQuestions.slice(0, 15);
        else quizQuestions = allQuestions.slice(0, 10); // Default

        // Shuffle logic can be added here
        setQuestions(quizQuestions);
        setCurrentQuestionIndex(0);
        setScore(0);
        setAnswers([]);
        setStep('quiz');
    };

    const handleAnswer = (optionIndex: number) => {
        if (showExplanation) return; // Prevent multiple clicks

        const currentQ = questions[currentQuestionIndex];
        const isCorrect = optionIndex === currentQ.correctAnswer;

        if (isCorrect) {
            setScore(s => s + 1);
            confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
        }

        setAnswers([...answers, { questionId: currentQ.id, selected: optionIndex, correct: isCorrect }]);
        setShowExplanation(true);
    };

    const nextQuestion = () => {
        setShowExplanation(false);
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(i => i + 1);
        } else {
            setStep('results');
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 font-sans text-white selection:bg-violet-500/30">
            {/* Navigation / Header */}
            <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-white/5 bg-zinc-950/80 px-6 py-4 backdrop-blur-xl">
                <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
                    <MoveLeft className="h-5 w-5" /> Back to Home
                </Link>
                <div className="font-semibold text-lg">
                    {step === 'subject' && "Select Subject"}
                    {step === 'mode' && "Select Mode"}
                    {step === 'quiz' && selectedSubject?.name}
                    {step === 'results' && "Quiz Results"}
                </div>
                <div className="w-20" /> {/* Spacer */}
            </div>

            <main className="container mx-auto max-w-4xl px-6 pt-28 pb-12">
                <AnimatePresence mode="wait">
                    {step === 'subject' && (
                        <motion.div
                            key="subject"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 gap-6 sm:grid-cols-2"
                        >
                            {SUBJECTS.map((sub) => (
                                <button
                                    key={sub.id}
                                    onClick={() => { setSelectedSubject(sub); setStep('mode'); }}
                                    className="group relative flex items-center gap-6 overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/50 p-8 text-left transition-all hover:border-violet-500/30 hover:bg-zinc-900"
                                >
                                    <div className={`aspect-square rounded-xl bg-white/5 p-4 ${sub.color} group-hover:scale-110 transition-transform duration-300`}>
                                        <sub.icon className="h-8 w-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{sub.name}</h3>
                                        <p className="mt-1 text-sm text-zinc-400">Easy • Medium • Hard</p>
                                    </div>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MoveLeft className="h-6 w-6 rotate-180 text-violet-400" />
                                    </div>
                                </button>
                            ))}
                        </motion.div>
                    )}

                    {step === 'mode' && selectedSubject && (
                        <motion.div
                            key="mode"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-8"
                        >
                            <div className="text-center">
                                <h2 className="text-2xl font-bold">How do you want to play?</h2>
                                <p className="text-zinc-400">Choose a mode specifically for {selectedSubject.name}</p>
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <ModeCard
                                    icon={Zap} title="Quick Quiz" desc="5 Questions • Fast Paced"
                                    color="text-yellow-400" onClick={() => startQuiz(selectedSubject, 'Quick')}
                                />
                                <ModeCard
                                    icon={Layers} title="Full Quiz" desc="15 Questions • Comprehensive"
                                    color="text-violet-400" onClick={() => startQuiz(selectedSubject, 'Full')}
                                />
                                <ModeCard
                                    icon={Clock} title="Timed Mode" desc="30s per question • High Intensity"
                                    color="text-red-400" onClick={() => startQuiz(selectedSubject, 'Timed')}
                                />
                                <ModeCard
                                    icon={BookOpen} title="Practice" desc="Unlimited time • Hints enabled"
                                    color="text-green-400" onClick={() => startQuiz(selectedSubject, 'Practice')}
                                />
                            </div>
                        </motion.div>
                    )}

                    {step === 'quiz' && questions.length > 0 && (
                        <motion.div
                            key="quiz"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="mx-auto max-w-2xl"
                        >
                            {/* Progress Bar */}
                            <div className="mb-8">
                                <div className="flex justify-between text-sm font-medium text-zinc-400 mb-2">
                                    <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
                                    <span>{score} Correct</span>
                                </div>
                                <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                                    <motion.div
                                        className="h-full bg-violet-500"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                                    />
                                </div>
                            </div>

                            {/* Question Card */}
                            <div className="mb-6 rounded-2xl border border-white/5 bg-zinc-900/80 p-8 shadow-2xl backdrop-blur-xl">
                                <h2 className="text-2xl font-medium leading-normal">
                                    {questions[currentQuestionIndex].text}
                                </h2>
                            </div>

                            {/* Options */}
                            <div className="space-y-3">
                                {questions[currentQuestionIndex].options.map((option, idx) => {
                                    const isSelected = answers[currentQuestionIndex]?.selected === idx;
                                    const isCorrect = questions[currentQuestionIndex].correctAnswer === idx;
                                    const showResult = showExplanation;

                                    let stateStyles = "border-white/5 bg-white/5 hover:bg-white/10";
                                    if (showResult) {
                                        if (isCorrect) stateStyles = "border-green-500/50 bg-green-500/10 text-green-200";
                                        else if (isSelected) stateStyles = "border-red-500/50 bg-red-500/10 text-red-200";
                                        else stateStyles = "border-white/5 bg-white/5 opacity-50";
                                    }

                                    return (
                                        <button
                                            key={idx}
                                            disabled={showExplanation}
                                            onClick={() => handleAnswer(idx)}
                                            className={`flex w-full items-center justify-between rounded-xl border p-5 text-left font-medium transition-all ${stateStyles}`}
                                        >
                                            <span>{option}</span>
                                            {showResult && isCorrect && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                                            {showResult && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-500" />}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Feedback & Next */}
                            <AnimatePresence>
                                {showExplanation && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-6 rounded-xl border border-violet-500/20 bg-violet-500/10 p-4"
                                    >
                                        <div className="flex items-start gap-3">
                                            <AlertCircle className="h-5 w-5 shrink-0 text-violet-400" />
                                            <div>
                                                <p className="font-semibold text-violet-300">Explanation</p>
                                                <p className="text-sm text-violet-200/80 mt-1">{questions[currentQuestionIndex].explanation}</p>
                                            </div>
                                            <button
                                                onClick={nextQuestion}
                                                className="ml-auto flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500"
                                            >
                                                Next Question <MoveLeft className="h-4 w-4 rotate-180" />
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    )}

                    {step === 'results' && (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="mx-auto max-w-md text-center"
                        >
                            <div className="mb-8 flex justify-center">
                                <div className="flex h-32 w-32 items-center justify-center rounded-full border-8 border-violet-500 bg-violet-500/10 text-4xl font-bold text-white">
                                    {Math.round((score / questions.length) * 100)}%
                                </div>
                            </div>
                            <h2 className="mb-2 text-3xl font-bold text-white">Quiz Completed!</h2>
                            <p className="mb-8 text-zinc-400">You scored {score} out of {questions.length} in {selectedSubject?.name}</p>

                            <div className="space-y-3">
                                <button
                                    onClick={() => { setStep('mode'); setQuestions([]); }}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-white p-4 font-semibold text-black hover:bg-zinc-200 transition-colors"
                                >
                                    <RotateCcw className="h-5 w-5" /> Play Again
                                </button>
                                <Link
                                    href="/"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 p-4 font-semibold text-white hover:bg-white/10 transition-colors"
                                >
                                    Back to Home
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
}

function ModeCard({ icon: Icon, title, desc, color, onClick }: any) {
    return (
        <button
            onClick={onClick}
            className="group flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-zinc-900/50 p-8 text-center transition-all hover:border-violet-500/30 hover:bg-zinc-900"
        >
            <Icon className={`mb-4 h-10 w-10 ${color} group-hover:scale-110 transition-transform`} />
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-sm text-zinc-400">{desc}</p>
        </button>
    );
}
