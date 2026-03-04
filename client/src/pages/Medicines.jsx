import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Plus,
    Search,
    Edit3,
    Trash2,
    Pill,
    ArrowRight,
    Loader2,
    Calendar,
    Tag,
    Layers,
    X,
    Barcode,
    Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Medicines = () => {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({
        name: '', category: '', batchNumber: '', expiryDate: '', buyPrice: 0, sellPrice: 0, quantity: 0, lowStockThreshold: 10
    });

    useEffect(() => {
        fetchMedicines();
    }, []);

    const fetchMedicines = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/medicines');
            setMedicines(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/medicines', formData);
            setShowModal(false);
            setFormData({ name: '', category: '', batchNumber: '', expiryDate: '', buyPrice: 0, sellPrice: 0, quantity: 0, lowStockThreshold: 10 });
            fetchMedicines();
        } catch (err) {
            alert('Failed to add medicine');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this record?')) {
            await axios.delete(`http://localhost:5000/api/medicines/${id}`);
            fetchMedicines();
        }
    };

    const filteredMedicines = medicines.filter(m =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) || m.batchNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="page-container">
            <header className="header-section">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Medicine Stock Inventory</h1>
                    <p className="text-sm text-slate-500 font-medium">Manage and monitor pharmaceutical products across all batches.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            className="bg-white border border-slate-200 pl-10 pr-4 py-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/20 w-80"
                            placeholder="Search by name or batch ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button
                        onClick={() => setShowModal(true)}
                        className="btn-primary flex items-center gap-2 whitespace-nowrap"
                    >
                        <Plus size={18} />
                        New Entry
                    </button>
                </div>
            </header>

            {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>
            ) : (
                <div className="pro-grid">
                    {filteredMedicines.map((med) => {
                        const isExpired = new Date(med.expiryDate) < new Date();
                        const isLow = med.quantity <= med.lowStockThreshold;

                        return (
                            <div key={med._id} className="enterprise-card flex flex-col p-5 group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-2 rounded-lg ${isExpired ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-400'}`}>
                                        <Pill size={18} />
                                    </div>
                                    <span className={`badge ${isExpired ? 'bg-red-100 text-red-600' :
                                            isLow ? 'bg-orange-100 text-orange-600' :
                                                'bg-emerald-100 text-emerald-600'
                                        }`}>
                                        {isExpired ? 'Expired' : isLow ? 'Low Stock' : 'In Stock'}
                                    </span>
                                </div>

                                <div className="mb-6">
                                    <h3 className="font-bold text-slate-800 leading-tight mb-1 truncate">{med.name}</h3>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{med.category}</p>
                                </div>

                                <div className="space-y-3 mb-6 bg-slate-50/50 p-3 rounded-lg border border-slate-100">
                                    <div className="flex justify-between text-[11px] font-bold">
                                        <span className="text-slate-400">Current Qty</span>
                                        <span className={isLow ? 'text-orange-600' : 'text-slate-900'}>{med.quantity} Units</span>
                                    </div>
                                    <div className="flex justify-between text-[11px] font-bold">
                                        <span className="text-slate-400">Batch ID</span>
                                        <span className="text-slate-600">{med.batchNumber}</span>
                                    </div>
                                    <div className="flex justify-between text-[11px] font-bold">
                                        <span className="text-slate-400">Expiry</span>
                                        <span className={isExpired ? 'text-red-500' : 'text-slate-600'}>{new Date(med.expiryDate).toLocaleDateString()}</span>
                                    </div>
                                </div>

                                <div className="mt-auto flex justify-between items-center pt-2">
                                    <span className="text-lg font-black text-slate-900">${med.sellPrice.toFixed(2)}</span>
                                    <div className="flex gap-1">
                                        <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><Edit3 size={16} /></button>
                                        <button onClick={() => handleDelete(med._id)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}

            {/* Professional Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowModal(false)} />
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-xl rounded-xl shadow-2xl relative z-[110] overflow-hidden whitespace-normal">
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                                <h2 className="font-bold text-slate-800 text-lg">New Inventory Entry</h2>
                                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2"><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Product Name</label><input className="form-input" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
                                    <div><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Category</label><select className="form-input" required value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}><option value="">Select...</option><option value="Antibiotics">Antibiotics</option><option value="Painkillers">Painkillers</option><option value="Syrups">Syrups</option></select></div>
                                    <div><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Batch Num</label><input className="form-input" required value={formData.batchNumber} onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })} /></div>
                                    <div><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Expiry Date</label><input type="date" className="form-input" required value={formData.expiryDate} onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })} /></div>
                                    <div><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Current Qty</label><input type="number" className="form-input" required value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })} /></div>
                                    <div><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Buy Price ($)</label><input type="number" step="0.01" className="form-input" required value={formData.buyPrice} onChange={(e) => setFormData({ ...formData, buyPrice: parseFloat(e.target.value) })} /></div>
                                    <div><label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Sell Price ($)</label><input type="number" step="0.01" className="form-input" required value={formData.sellPrice} onChange={(e) => setFormData({ ...formData, sellPrice: parseFloat(e.target.value) })} /></div>
                                </div>
                                <div className="pt-4"><button type="submit" className="w-full btn-primary py-3">Register Product Record</button></div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Medicines;
