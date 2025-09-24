'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/store/AuthContext';
import { toast } from 'react-toastify';
import { FaExclamationCircle } from 'react-icons/fa';

const UserIdLogin = () => {
    const { login, isLoading, error: authError } = useAuth();
    const [userId, setUserId] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (authError) {
            setError(authError);
        }
    }, [authError]);


    useEffect(() => {
        if (userId && error) {
            setError('');
        }
    }, [userId, error]);


    async function handleSubmit(e) {
        e.preventDefault();

        if (!userId.trim()) {
            setError('User ID is required');
            toast.error('User ID is required');
            return;
        }
        try {
            await login(userId);
            toast.success('Login successful!');
        } catch (error) {
            toast.error(error.message || 'Login failed');
        }
    }

    return (
        <div className="w-full mx-auto bg-[#363176] rounded-2xl p-16 text-white">
            <div className="flex items-center justify-between">
                <div className="flex-1 pr-8">
                    <h1 className="text-3xl font-bold mb-6">Log in with user ID</h1>

                    <div className="mb-6">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-white/90 underline cursor-pointer hover:text-white">
                                Where to find User ID
                            </span>
                            <FaExclamationCircle className="w-4 h-4 text-white/70" />
                        </div>
                    </div>
                </div>

                <form className="w-full flex flex-col items-end gap-6 max-w-[400px] min-w-[270px]">
                    <input type="text" placeholder="Enter your User ID" className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent"
                        value={userId}  onChange={(e) => setUserId(e.target.value)} disabled={isLoading}/>
                    <button onClick={handleSubmit} className="bg-white/85 hover:bg-white/30 text-gray-900 px-8 py-3 rounded-lg w-full" disabled={isLoading}>
                        {isLoading ? 'Logging in...' : 'Log In'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UserIdLogin;