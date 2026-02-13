import { Brain, Calculator, Globe, Languages, Monitor, BookOpen } from "lucide-react";

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type Subject = {
    id: string;
    name: string;
    icon: React.ElementType;
    color: string;
};

export type Question = {
    id: number;
    text: string;
    options: string[];
    correctAnswer: number; // Index of correct option
    explanation: string;
};

export const SUBJECTS: Subject[] = [
    { id: 'math', name: 'Math', icon: Calculator, color: 'text-blue-400' },
    { id: 'science', name: 'Science', icon: Brain, color: 'text-green-400' },
    { id: 'english', name: 'English', icon: BookOpen, color: 'text-yellow-400' },
    { id: 'araling_panlipunan', name: 'Araling Panlipunan', icon: Globe, color: 'text-orange-400' },
    { id: 'filipino', name: 'Filipino', icon: Languages, color: 'text-red-400' },
    { id: 'ict', name: 'ICT / Computer', icon: Monitor, color: 'text-purple-400' },
];

export const MOCK_QUESTIONS: Record<string, Record<Difficulty, Question[]>> = {
    math: {
        Easy: [
            { id: 1, text: "What is 5 + 7?", options: ["10", "11", "12", "13"], correctAnswer: 2, explanation: "5 + 7 equals 12." },
            { id: 2, text: "What is the square root of 64?", options: ["6", "7", "8", "9"], correctAnswer: 2, explanation: "8 * 8 = 64." },
            // Add more questions...
        ],
        Medium: [
            { id: 11, text: "Solve for x: 2x + 4 = 10", options: ["2", "3", "4", "5"], correctAnswer: 1, explanation: "2x = 6, so x = 3." },
            // ...
        ],
        Hard: [
            { id: 21, text: "What is the derivative of x^2?", options: ["x", "2x", "x^2", "2"], correctAnswer: 1, explanation: "Power rule: d/dx(x^n) = nx^(n-1)." },
            // ...
        ]
    },
    science: {
        Easy: [
            { id: 1, text: "What planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correctAnswer: 1, explanation: "Mars appears red due to iron oxide on its surface." }
        ],
        Medium: [],
        Hard: []
    },
    english: { Easy: [], Medium: [], Hard: [] },
    araling_panlipunan: { Easy: [], Medium: [], Hard: [] },
    filipino: { Easy: [], Medium: [], Hard: [] },
    ict: { Easy: [], Medium: [], Hard: [] },
};
