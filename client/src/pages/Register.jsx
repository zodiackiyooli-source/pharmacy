import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Pill, Mail, Lock, User, Loader2, AlertCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('pharmacist');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await register({
            username,
            email,
            password,
            role
        });

        if (result.success) {
            navigate('/login');
        } else {
            setError(result.message);
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 relative overflow-hidden font-sans">
            <div className="absolute top-0 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-xl p-8 glass premium-shadow rounded-[3rem] border border-white z-10"
            >
                <div className="flex flex-col items-center mb-8">
                    <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center shadow-2xl mb-6">
                        <Pill className="text-white w-8 h-8" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Create Account</h1>
                    <p className="text-slate-500 font-medium">Join the Pharmacy Management System</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-xl flex items-center gap-3 text-red-700 font-bold text-sm">
                        <AlertCircle size={18} />
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 col-span-full md:col-span-1">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                        <div className="relative group">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text" required value={username} onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-white/50 border border-slate-200 p-4 pl-12 rounded-2xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>

                    <div className="space-y-2 col-span-full md:col-span-1">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Account Role</label>
                        <select
                            value={role} onChange={(e) => setRole(e.target.value)}
                            className="w-full bg-white/50 border border-slate-200 p-4 rounded-2xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-bold text-slate-700 appearance-none"
                        >
                            <option value="pharmacist">Pharmacist</option>
                            <option value="admin">Administrator</option>
                            <option value="cashier">Cashier</option>
                        </select>
                    </div>

                    <div className="space-y-2 col-span-full">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-white/50 border border-slate-200 p-4 pl-12 rounded-2xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                placeholder="name@pharmacy.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2 col-span-full">
                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/50 border border-slate-200 p-4 pl-12 rounded-2xl outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div className="col-span-full pt-4">
                        <button
                            type="submit" disabled={loading}
                            className="w-full bg-slate-900 py-5 rounded-2xl text-white font-black text-lg shadow-2xl hover:bg-slate-800 transform transition-all active:scale-95 flex items-center justify-center gap-3"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : 'Register & Continue'}
                            {!loading && <ArrowRight size={20} />}
                        </button>
                    </div>

                    <div className="col-span-full text-center py-2">
                        <p className="text-slate-400 text-sm font-medium">Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Log In here</Link></p>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Register;
