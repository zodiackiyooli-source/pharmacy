import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    AlertTriangle,
    Trash2,
    Calendar,
    Loader2,
    TrendingDown,
    ChevronRight,
    List
} from 'lucide-react';

const ExpiredMedicines = () => {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchExpired();
    }, []);

    const fetchExpired = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/medicines/expired');
            setMedicines(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Confirm disposal of this record?')) {
            await axios.delete(`http://localhost:5000/api/medicines/${id}`);
            fetchExpired();
        }
    };

    return (
        <div className="page-container">
            <header className="header-section">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Expired Stock Audit</h1>
                    <p className="text-sm text-slate-500 font-medium">List of pharmaceutical items that have exceeded their designated shelf life.</p>
                </div>
            </header>

            <div className="enterprise-card overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center gap-2 bg-red-50/20">
                    <AlertTriangle size={18} className="text-red-500" />
                    <h2 className="font-bold text-slate-800 text-xs uppercase tracking-widest transition-all">Disposal Queue</h2>
                </div>

                {loading ? (
                    <div className="p-20 flex justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>
                ) : medicines.length === 0 ? (
                    <div className="p-20 text-center">
                        <p className="text-slate-400 font-bold text-sm">Inventory healthy. No expired records found.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Product Information</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Category</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Exp. Date</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Est. Loss</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Audit Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {medicines.map((med) => (
                                    <tr key={med._id} className="hover:bg-red-50/40 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-slate-800 text-sm">{med.name}</p>
                                            <p className="text-[10px] text-slate-400 font-bold uppercase">BATCH: {med.batchNumber}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-[10px] font-bold uppercase">{med.category}</span>
                                        </td>
                                        <td className="px-6 py-4 text-xs font-bold text-red-500">
                                            {new Date(med.expiryDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-xs font-bold text-slate-400">
                                            ${(med.buyPrice * med.quantity).toFixed(2)}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleDelete(med._id)}
                                                className="text-white bg-red-600 px-4 py-2 rounded font-bold text-xs hover:bg-red-700 transition-all flex items-center gap-2 ml-auto"
                                            >
                                                <Trash2 size={14} />
                                                Confirm Disposal
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ExpiredMedicines;
