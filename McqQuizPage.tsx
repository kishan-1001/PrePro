import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MCQ, QuizCategory, User } from '../types';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import Spinner from '../components/ui/Spinner';

const McqQuizPage: React.FC = () => {
    const { category } = useParams<{ category: QuizCategory }>();
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();
    
    const [questions, setQuestions] = useState<MCQ[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchQuestions = useCallback(async () => {
        if (!category) return;
        setLoading(true);
        try {
            // Fetch a larger batch of 50 random questions for the session
            const { questions: fetchedQuestions } = await api.getMcqs(category, 1, 50);
            setQuestions(fetchedQuestions);
            if (fetchedQuestions.length === 0) {
                setError('No questions found for this category.');
            }
        } catch (err) {
            setError('Failed to load questions.');
        } finally {
            setLoading(false);
        }
    }, [category]);

    useEffect(() => {
        if (!category || !Object.values(QuizCategory).includes(category)) {
            navigate('/dashboard');
            return;
        }
        fetchQuestions();
    }, [category, navigate]);

    const handleAnswerSelect = async (answer: string) => {
        if (isAnswered) return;

        setSelectedAnswer(answer);
        setIsAnswered(true);

        const currentQuestion = questions[currentIndex];
        if (answer === currentQuestion.correctAnswer) {
            if(user) {
                try {
                    const updatedUser: User = await api.updateScore(user.id, 1, 'mcq');
                    updateUser(updatedUser);
                } catch(e) {
                    console.error("Failed to update score");
                }
            }
        }
    };

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
            resetQuestionState();
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            resetQuestionState();
        }
    };

    const resetQuestionState = () => {
        setSelectedAnswer(null);
        setIsAnswered(false);
    };

    const getButtonClass = (option: string) => {
        if (!isAnswered) {
            return 'bg-slate-700 hover:bg-slate-600';
        }
        const currentQuestion = questions[currentIndex];
        if (option === currentQuestion.correctAnswer) {
            return 'bg-green-600';
        }
        if (option === selectedAnswer) {
            return 'bg-red-600';
        }
        return 'bg-slate-700 opacity-50';
    };

    if (loading) return <div className="flex justify-center mt-16"><Spinner size="lg" /></div>;
    if (error) return <div className="text-center text-red-500 mt-16">{error}</div>;
    if (questions.length === 0) return <div className="text-center text-slate-400 mt-16">No more questions available.</div>;

    const currentQuestion = questions[currentIndex];

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-center mb-2">
                {category?.toUpperCase()} Quiz
            </h1>
            <p className="text-center text-slate-400 mb-8">
                Question {currentIndex + 1} of {questions.length}
            </p>

            <div className="bg-slate-800 p-8 rounded-lg shadow-xl">
                <p className="text-xl font-semibold mb-6">{currentQuestion.question}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentQuestion.options.map((option) => (
                        <button
                            key={option}
                            onClick={() => handleAnswerSelect(option)}
                            disabled={isAnswered}
                            className={`w-full p-4 rounded-lg text-left transition-colors duration-300 ${getButtonClass(option)} disabled:cursor-not-allowed`}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex justify-between mt-8">
                <button onClick={handlePrevious} disabled={currentIndex === 0} className="px-6 py-2 bg-slate-600 rounded-md hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed">Previous</button>
                <button onClick={handleNext} disabled={currentIndex === questions.length - 1} className="px-6 py-2 bg-sky-600 rounded-md hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed">Next</button>
            </div>
        </div>
    );
};

export default McqQuizPage;
