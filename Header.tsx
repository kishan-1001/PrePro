
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Header: React.FC = () => {
    const { isAuthenticated, user, logout } = useAuth();

    const activeLinkClass = 'bg-sky-500 text-white';
    const inactiveLinkClass = 'hover:bg-slate-700';

    return (
        <header className="bg-slate-800 shadow-lg sticky top-0 z-50">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-sky-400">
                    DSA & OOPs Master
                </Link>
                <nav className="flex items-center space-x-2">
                    {isAuthenticated && user ? (
                        <>
                            <NavLink to="/dashboard" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}>Dashboard</NavLink>
                            <NavLink to="/leaderboard" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}>Leaderboard</NavLink>
                            <NavLink to="/profile" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}>Profile</NavLink>
                            <div className="text-sm text-slate-300 ml-4 border-l border-slate-600 pl-4">
                                <span>{user.username}</span>
                                <span className="font-bold text-amber-400 ml-2">{user.score} pts</span>
                            </div>
                            <button onClick={logout} className="ml-4 px-3 py-2 rounded-md text-sm font-medium bg-rose-600 hover:bg-rose-700 transition-colors">Logout</button>
                        </>
                    ) : (
                        <>
                             <NavLink to="/login" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-700 transition-colors">Login</NavLink>
                             <NavLink to="/register" className="px-3 py-2 rounded-md text-sm font-medium bg-sky-600 hover:bg-sky-700 transition-colors">Register</NavLink>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
