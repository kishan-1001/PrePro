
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { api } from '../services/api';
import Spinner from '../components/ui/Spinner';

const LeaderboardPage: React.FC = () => {
    const [leaderboard, setLeaderboard] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchLeaderboard = async () => {
            setLoading(true);
            try {
                const users = await api.getLeaderboard();
                setLeaderboard(users);
            } catch (err) {
                setError('Failed to load leaderboard.');
            } finally {
                setLoading(false);
            }
        };
        fetchLeaderboard();
    }, []);

    if (loading) return <div className="flex justify-center mt-16"><Spinner size="lg" /></div>;
    if (error) return <div className="text-center text-red-500 mt-16">{error}</div>;

    const rankColor = (rank: number) => {
        if (rank === 1) return 'text-yellow-400';
        if (rank === 2) return 'text-slate-300';
        if (rank === 3) return 'text-yellow-600';
        return 'text-slate-400';
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 text-center text-sky-400">Leaderboard</h1>
            <div className="bg-slate-800 rounded-lg shadow-xl">
                <table className="min-w-full divide-y divide-slate-700">
                    <thead className="bg-slate-900/50">
                        <tr>
                            <th className="px-6 py-3 text-center text-xs font-medium text-slate-300 uppercase tracking-wider">Rank</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">User</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-slate-300 uppercase tracking-wider">MCQs Solved</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-slate-300 uppercase tracking-wider">DSA Solved</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-slate-300 uppercase tracking-wider">Total Score</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {leaderboard.map((user, index) => (
                            <tr key={user.id} className="hover:bg-slate-700/50 transition-colors">
                                <td className={`px-6 py-4 whitespace-nowrap text-center text-lg font-bold ${rankColor(index + 1)}`}>{index + 1}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-white">{user.username}</div>
                                    <div className="text-sm text-slate-500">{user.email}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-slate-300">{user.mcqsSolved}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-slate-300">{user.dsaSolved}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-center text-lg font-bold text-amber-400">{user.score}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeaderboardPage;
