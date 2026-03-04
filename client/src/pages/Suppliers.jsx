import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Building2,
    Search,
    Plus,
    Trash2,
    Phone,
    Mail,
    MapPin,
    Loader2,
    Edit3,
    X,
    Truck,
    Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Suppliers = () => {
    const [suppliers, setSuppliers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '', contactPerson: '', email: '', phone: '', address: ''
    });

    useEffect(() => {
        fetchSuppliers();
    }, []);

    const fetchSuppliers = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/suppliers');
            setSuppliers(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/suppliers', formData);
            setShowModal(false);
            setFormData({ name: '', contactPerson: '', email: '', phone: '', address: '' });
            fetchSuppliers();
        } catch (err) {
            alert('Action failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Remove from partnerships?')) {
            await axios.delete(`http://localhost:5000/api/suppliers/${id}`);
            fetchSuppliers();
        }
    };

    return (
        <div className="page-container">
            <header className="header-section">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Supply Chain Partners</h1>
                    <p className="text-sm text-slate-500 font-medium">Manage pharmaceutical distributors and procurement contacts.</p>
                </div>

                <button
                    onClick={() => setShowModal(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={18} />
                    Onboard New Partner
                </button>
            </header>

            {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>
            ) : (
                <div className="pro-grid">
                    {suppliers.map((sup) => (
                        <div key={sup._id} className="enterprise-card p-6 flex flex-col group">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                                    <Building2 size={24} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-slate-800 truncate leading-tight">{sup.name}</h3>
                                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-0.5 flex items-center gap-1">
                                        <Briefcase size={10} /> {sup.contactPerson}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4 mb-6 flex-1">
                                <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                    <Phone size={14} className="text-slate-400" />
                                    <span>{sup.phone}</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs font-semibold text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                                    <Mail size={14} className="text-slate-400" />
                                    <span className="truncate">{sup.email}</span>
                                </div>
                                <div className="flex items-center gap-3 text-xs font-semibold text-slate-600">
                                    <MapPin size={14} className="text-slate-400 flex-shrink-0" />
                                    <span className="truncate">{sup.address}</span>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-2 border-t border-slate-50">
                                <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><Edit3 size={16} /></button>
                                <button onClick={() => handleDelete(sup._id)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Procurement Registration Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-xl rounded-xl shadow-2xl relative z-[110] overflow-hidden whitespace-normal">
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <h2 className="font-bold text-slate-800">New Supply Channel</h2>
                                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Company Entity Name</label>
                                    <input className="form-input" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1"><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Primary Agent</label><input className="form-input" required value={formData.contactPerson} onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })} /></div>
                                    <div className="space-y-1"><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Business Line</label><input className="form-input" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} /></div>
                                </div>
                                <div className="space-y-1"><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Official Email</label><input type="email" className="form-input" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></div>
                                <div className="space-y-1"><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Warehouse Address</label><input className="form-input" required value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} /></div>
                                <div className="pt-4"><button type="submit" className="w-full btn-primary py-3">Register Partnership</button></div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Suppliers;
