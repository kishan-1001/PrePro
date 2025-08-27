
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { api } from '../services/api';

const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const auth = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { user, token } = await api.login(email, password);
            auth.login(token, user);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
            <div className="w-full max-w-md p-8 space-y-6 bg-slate-800 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold text-center text-white">Login</h2>
                {error && <p className="text-red-500 bg-red-100 border border-red-500 rounded p-2 text-center">{error}</p>}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-slate-300 block mb-2">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-sky-500 focus:border-sky-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="text-sm font-medium text-slate-300 block mb-2">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-sky-500 focus:border-sky-500"
                        />
                    </div>
                    <button type="submit" disabled={loading} className="w-full py-2 px-4 bg-sky-600 hover:bg-sky-700 rounded-md font-semibold text-white transition disabled:bg-sky-800 disabled:cursor-not-allowed">
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                 <p className="text-center text-sm text-slate-400">
                    Don't have an account? <Link to="/register" className="font-medium text-sky-400 hover:underline">Register</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
