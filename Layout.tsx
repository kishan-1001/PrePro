
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Spinner from '../ui/Spinner';
import { useAuth } from '../../hooks/useAuth';

const Layout: React.FC = () => {
    const { isLoading } = useAuth();
    
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-900">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100">
            <Header />
            <main className="container mx-auto p-6">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
