import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Plus,
    Trash2,
    User,
    Mail,
    Phone,
    MapPin,
    Loader2,
    X,
    Briefcase,
    Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Workers = () => {
    const [workers, setWorkers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        username: '', email: '', password: '', role: 'pharmacist', phone: '', address: '', image: ''
    });

    useEffect(() => {
        fetchWorkers();
    }, []);

    const fetchWorkers = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/auth/users');
            setWorkers(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Terminate staff record?')) {
            try {
                await axios.delete(`http://localhost:5000/api/auth/users/${id}`);
                fetchWorkers();
            } catch (err) {
                alert('Action failed');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            setShowModal(false);
            setFormData({ username: '', email: '', password: '', role: 'pharmacist', phone: '', address: '', image: '' });
            fetchWorkers();
        } catch (err) {
            alert('Failed to register');
        }
    };

    return (
        <div className="page-container">
            <header className="header-section">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Staff & User Directory</h1>
                    <p className="text-sm text-slate-500 font-medium">Manage pharmacy personnel, access levels, and contact records.</p>
                </div>

                <button
                    onClick={() => setShowModal(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={18} />
                    Onboard Staff Member
                </button>
            </header>

            {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>
            ) : (
                <div className="pro-grid">
                    {workers.map((worker) => (
                        <div key={worker._id} className="enterprise-card p-6 flex flex-col group">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 font-black text-lg border border-slate-200">
                                    {worker.image ? (
                                        <img src={worker.image} alt={worker.username} className="w-full h-full object-cover rounded-lg" />
                                    ) : worker.username.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800 leading-tight">{worker.username}</h3>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-primary mt-0.5">{worker.role}</p>
                                </div>
                            </div>

                            <div className="space-y-3 mb-6 bg-slate-50 p-4 rounded-lg border border-slate-100 flex-1">
                                <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
                                    <Mail size={14} className="text-slate-400" />
                                    <span className="truncate">{worker.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
                                    <Phone size={14} className="text-slate-400" />
                                    <span>{worker.phone || 'No phone record'}</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
                                    <MapPin size={14} className="text-slate-400" />
                                    <span className="truncate">{worker.address || 'Address not set'}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-2">
                                <span className={`badge ${worker.role === 'admin' ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-600'}`}>
                                    {worker.role === 'admin' ? 'System Root' : 'Standard User'}
                                </span>
                                <button
                                    onClick={() => handleDelete(worker._id)}
                                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Corporate Onboarding Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-lg rounded-xl shadow-2xl relative z-[110] overflow-hidden whitespace-normal">
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                                <h2 className="font-bold text-slate-800">Staff Access Registration</h2>
                                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Full Organization Name</label>
                                    <input className="form-input" required value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Official Email</label>
                                        <input type="email" className="form-input" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Password</label>
                                        <input type="password" className="form-input" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Security Role</label>
                                    <select className="form-input" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
                                        <option value="pharmacist">Pharmacist</option>
                                        <option value="admin">Administrator</option>
                                        <option value="cashier">Cashier</option>
                                    </select>
                                </div>
                                <div className="pt-4"><button type="submit" className="w-full btn-primary py-3">Authorize New User</button></div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Workers;
