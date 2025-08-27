
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { QuizCategory } from '../types';

const DashboardCard: React.FC<{ title: string; description: string; link: string; icon: React.ReactNode }> = ({ title, description, link, icon }) => (
    <Link to={link} className="bg-slate-800 rounded-lg shadow-lg p-6 flex flex-col items-center text-center hover:bg-slate-700 hover:scale-105 transition-all duration-300 ease-in-out">
        <div className="text-sky-400 mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
        <p className="text-slate-400">{description}</p>
    </Link>
);

const Dashboard: React.FC = () => {
    const { user } = useAuth();

    const OOpsIcon = <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>;
    const DSAIcon = <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V3m0 18v-3" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" /></svg>;
    const CodeIcon = <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>;


    return (
        <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Welcome, <span className="text-sky-400">{user?.username}</span>!</h1>
            <p className="text-lg text-slate-300 mb-12">Choose a category to start practicing and boost your score.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <DashboardCard 
                    title="OOPs MCQs"
                    description="Test your knowledge of Object-Oriented Programming concepts."
                    link={`/mcq/${QuizCategory.OOPs}`}
                    icon={OOpsIcon}
                />
                <DashboardCard 
                    title="DSA MCQs"
                    description="Challenge yourself with Data Structures & Algorithms multiple-choice questions."
                    link={`/mcq/${QuizCategory.DSA}`}
                    icon={DSAIcon}
                />
                <DashboardCard 
                    title="DSA Problems"
                    description="Solve real-world DSA problems from LeetCode and earn big points."
                    link="/dsa-problems"
                    icon={CodeIcon}
                />
            </div>
        </div>
    );
};

export default Dashboard;
