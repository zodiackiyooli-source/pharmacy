import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    ShoppingCart,
    ChevronRight,
    Loader2,
    Package,
    AlertCircle,
    Truck
} from 'lucide-react';
import { Link } from 'react-router-dom';

const RequiredMedicines = () => {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRequired();
    }, []);

    const fetchRequired = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/medicines/required');
            setMedicines(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="page-container">
            <header className="header-section">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Procurement Requirements</h1>
                    <p className="text-sm text-slate-500 font-medium">Auto-generated list of medicines below safety stock thresholds.</p>
                </div>
                <Link to="/suppliers" className="btn-secondary flex items-center gap-2">
                    <Truck size={16} />
                    Contact Suppliers
                </Link>
            </header>

            <div className="enterprise-card overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center gap-2 bg-orange-50/20">
                    <AlertCircle size={18} className="text-orange-500" />
                    <h2 className="font-bold text-slate-800 text-xs uppercase tracking-widest">Low Stock Alert Panel</h2>
                </div>

                {loading ? (
                    <div className="p-20 flex justify-center"><Loader2 className="animate-spin text-primary" size={32} /></div>
                ) : medicines.length === 0 ? (
                    <div className="p-20 text-center">
                        <p className="text-slate-400 font-bold text-sm">All inventory levels are within safety parameters.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Medicine Description</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Inventory Status</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Safety Limit</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Procurement Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {medicines.map((med) => (
                                    <tr key={med._id} className="hover:bg-orange-50/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="font-bold text-slate-800 text-sm">{med.name}</p>
                                            <p className="text-[10px] text-slate-400 font-bold">BATCH: {med.batchNumber}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1.5">
                                                <span className="text-xs font-black text-orange-600 tabular-nums">{med.quantity} Units</span>
                                                <div className="w-24 h-1 bg-slate-100 rounded-full">
                                                    <div
                                                        className="h-full bg-orange-500 rounded-full"
                                                        style={{ width: `${Math.max(10, (med.quantity / med.lowStockThreshold) * 100)}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            {med.lowStockThreshold} Units
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="bg-slate-900 text-white px-4 py-2 rounded font-bold text-xs hover:bg-black transition-all inline-flex items-center gap-2">
                                                <ShoppingCart size={14} />
                                                Order Restock
                                                <ChevronRight size={14} />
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

export default RequiredMedicines;
