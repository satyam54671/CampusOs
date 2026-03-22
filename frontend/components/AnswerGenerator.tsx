'use client';

import { useState } from 'react';
import { Sparkles, Loader2, BookOpen, Send, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';

const SUBJECTS = [
    'Computer Science',
    'Mathematics',
    'Physics',
    'History',
    'Biology',
    'Economics'
];

export default function AnswerGenerator() {
    const [subject, setSubject] = useState(SUBJECTS[0]);
    const [question, setQuestion] = useState('');
    const [marks, setMarks] = useState<5 | 8>(5);
    const [loading, setLoading] = useState(false);
    const [answer, setAnswer] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!question.trim()) return;
        setLoading(true);
        setAnswer(null);
        try {
            const response = await fetch('http://localhost:8000/api/generate-answer', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ subject, question, marks }),
            });

            const data = await response.json();
            setAnswer(data.structured_answer);
        } catch (error) {
            console.error('Error generating answer:', error);
            setAnswer('Sorry, there was an error generating your answer. Please check if the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-8">
            {/* Input Section */}
            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-indigo-500/5 border border-slate-100 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-indigo-500" />
                        Selection & Question
                    </label>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <select
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="w-full h-14 bg-slate-50 border-none rounded-2xl px-6 outline-none focus:ring-2 ring-indigo-500/20 text-slate-800 transition-all cursor-pointer font-medium"
                        >
                            {SUBJECTS.map((sub) => (
                                <option key={sub} value={sub}>{sub}</option>
                            ))}
                        </select>

                        <div className="flex p-1 bg-slate-50 rounded-2xl">
                            {[5, 8].map((m) => (
                                <button
                                    key={m}
                                    onClick={() => setMarks(m as 5 | 8)}
                                    className={cn(
                                        "flex-1 h-12 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2",
                                        marks === m
                                            ? "bg-white text-indigo-600 shadow-sm border border-slate-200"
                                            : "text-slate-400 hover:text-slate-600"
                                    )}
                                >
                                    {marks === m && <CheckCircle2 className="w-4 h-4" />}
                                    {m} Marks Answer
                                </button>
                            ))}
                        </div>
                    </div>

                    <textarea
                        placeholder="Paste your exam question here..."
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        className="w-full bg-slate-50 border-none rounded-3xl p-6 h-48 outline-none focus:ring-2 ring-indigo-500/20 text-slate-800 transition-all resize-none text-lg placeholder:text-slate-200"
                    />
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={loading || !question.trim()}
                    className="w-full h-16 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl text-white font-bold text-lg hover:shadow-lg hover:shadow-indigo-500/30 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                    {loading ? (
                        <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                        <>
                            <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                            Generate Exam-Ready Answer
                        </>
                    )}
                </button>
            </div>

            {/* Result Section */}
            {answer && (
                <div className="bg-slate-50 border border-slate-100 rounded-3xl p-10 shadow-sm animate-in fade-in slide-in-from-bottom-5 duration-700">
                    <div className="flex items-center gap-2 mb-8 border-b border-slate-200 pb-4">
                        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                            <Send className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">Generated Solution</h3>
                            <p className="text-xs text-slate-500">{marks} Marks Strategy applied • {subject}</p>
                        </div>
                    </div>

                    <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
                        <ReactMarkdown>{answer}</ReactMarkdown>
                    </div>

                    <div className="mt-10 p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 text-indigo-700 text-sm flex gap-4 items-start">
                        <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
                        <p>This answer follows the standard marking scheme for a <b>{marks}-mark</b> question, including appropriate word count and structural elements.</p>
                    </div>
                </div>
            )}
        </div>
    );
}
