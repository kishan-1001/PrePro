
import React from 'react';
import { useAuth } from '../hooks/useAuth';
import Spinner from '../components/ui/Spinner';

const StatCard: React.FC<{ label: string; value: string | number; icon: React.ReactNode }> = ({ label, value, icon }) => (
    <div className="bg-slate-800 p-6 rounded-lg flex items-center space-x-4">
        <div className="text-sky-400">{icon}</div>
        <div>
            <p className="text-sm text-slate-400">{label}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);

const ProfilePage: React.FC = () => {
    const { user, isLoading } = useAuth();

    if (isLoading || !user) {
        return <div className="flex justify-center mt-16"><Spinner size="lg" /></div>;
    }
    
    const ScoreIcon = <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>;
    const McqIcon = <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
    const DsaIcon = <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-8">Your Profile</h1>
            <div className="bg-slate-800/50 rounded-lg shadow-xl p-8 space-y-6">
                <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-slate-700 mx-auto mb-4 flex items-center justify-center text-4xl font-bold text-sky-400">
                        {user.username.charAt(0).toUpperCase()}
                    </div>
                    <h2 className="text-3xl font-bold text-white">{user.username}</h2>
                    <p className="text-slate-400">{user.email}</p>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-slate-300 mb-4">Your Stats</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <StatCard label="Total Score" value={`${user.score} pts`} icon={ScoreIcon} />
                        <StatCard label="MCQs Solved" value={user.mcqsSolved} icon={McqIcon} />
                        <StatCard label="DSA Solved" value={user.dsaSolved} icon={DsaIcon} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
