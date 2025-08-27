
import React, { useState, useEffect, useCallback } from 'react';
import { DSAProblem, User } from '../types';
import { api } from '../services/api';
import Spinner from '../components/ui/Spinner';
import { useAuth } from '../hooks/useAuth';

const DsaProblemsPage: React.FC = () => {
    const [problems, setProblems] = useState<DSAProblem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const { user, updateUser } = useAuth();
    
    const PROBLEMS_PER_PAGE = 10;

    const fetchProblems = useCallback(async (page: number) => {
        setLoading(true);
        try {
            const { problems: fetchedProblems, total } = await api.getDsaProblems(page, PROBLEMS_PER_PAGE);
            setProblems(fetchedProblems);
            setTotalPages(Math.ceil(total / PROBLEMS_PER_PAGE));
        } catch (err) {
            setError('Failed to load DSA problems.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProblems(currentPage);
    }, [currentPage, fetchProblems]);
    
    const handleSolved = async () => {
        if(user) {
            try {
                const updatedUser: User = await api.updateScore(user.id, 5, 'dsa');
                updateUser(updatedUser);
                alert('Congratulations! +5 points have been added to your score.');
            } catch(e) {
                alert('Failed to update score. Please try again.');
            }
        }
    };
    
    const difficultyColor = {
        Easy: 'text-green-400 bg-green-900/50',
        Medium: 'text-yellow-400 bg-yellow-900/50',
        Hard: 'text-red-400 bg-red-900/50',
    };

    const handlePageChange = (newPage: number) => {
        if (newPage > 0 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    if (loading) return <div className="flex justify-center mt-16"><Spinner size="lg" /></div>;
    if (error) return <div className="text-center text-red-500 mt-16">{error}</div>;

    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-center">DSA Problems</h1>
            <div className="bg-slate-800 rounded-lg shadow-xl overflow-hidden">
                <div className="flex flex-col">
                    <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
                            <div className="shadow overflow-hidden border-b border-slate-700">
                                <table className="min-w-full divide-y divide-slate-700">
                                    <thead className="bg-slate-800">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Title</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Topic</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase tracking-wider">Difficulty</th>
                                            <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-slate-800/50 divide-y divide-slate-700">
                                        {problems.map((problem) => (
                                            <tr key={problem.id} className="hover:bg-slate-700/50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{problem.title}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">{problem.topic}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${difficultyColor[problem.difficulty]}`}>
                                                        {problem.difficulty}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                                    <a href={problem.link} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:text-sky-300">Solve on LeetCode</a>
                                                    <button onClick={handleSolved} className="text-emerald-400 hover:text-emerald-300">I've Solved It!</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Pagination Controls */}
            <div className="flex justify-between items-center mt-6">
                <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="px-4 py-2 bg-slate-600 rounded-md hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed">
                    Previous
                </button>
                <span className="text-slate-400">Page {currentPage} of {totalPages}</span>
                <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="px-4 py-2 bg-slate-600 rounded-md hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed">
                    Next
                </button>
            </div>
        </div>
    );
};

export default DsaProblemsPage;
