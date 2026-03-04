import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Pill, Mail, Lock, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const result = await login(email, password);
        if (!result.success) {
            setError(result.message);
        } else {
            navigate('/');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 relative overflow-hidden font-sans">
            {/* Background decorative elements */}
            <div className="absolute top-0 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md p-8 glass premium-shadow rounded-[2.5rem] border border-white z-10"
            >
                <div className="flex flex-col items-center mb-10">
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 mb-6">
                        <Pill className="text-white w-8 h-8" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">PMS <span className="text-primary">PRO</span></h1>
                    <p className="text-slate-500 font-medium tracking-wide">Enter credentials to gain access</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-xl flex items-center gap-3 text-red-700 font-bold text-sm">
                        <AlertCircle size={18} />
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-white/50 border border-slate-200 p-4 pl-12 rounded-2xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-slate-700"
                                placeholder="name@pharmacy.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/50 border border-slate-200 p-4 pl-12 rounded-2xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-slate-700"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary py-5 rounded-2xl text-white font-black text-lg shadow-2xl shadow-primary/30 hover:scale-[1.02] transform transition-all active:scale-95 flex items-center justify-center gap-3"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : 'Log In to Dashboard'}
                    </button>

                    <div className="text-center pt-4 space-y-3">
                        <p className="text-slate-400 text-sm font-medium">New to PMS PRO? <Link to="/register" className="text-primary font-bold hover:underline">Register Account</Link></p>
                        <p className="text-slate-300 text-xs font-medium">Forgot password? <button type="button" className="text-slate-400 font-bold hover:underline">Contact Admin</button></p>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;
