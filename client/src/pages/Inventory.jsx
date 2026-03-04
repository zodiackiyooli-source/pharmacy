import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Package,
    Search,
    ArrowUpRight,
    RefreshCcw,
    Loader2,
    List,
    Target,
    ShoppingCart,
    Clock,
    ChevronRight
} from 'lucide-react';

const Inventory = () => {
    const [stats, setStats] = useState({ totalItems: 0, stockValue: 0, lowStock: 0 });
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInventory();
    }, []);

    const fetchInventory = async () => {
        try {
            const [statsRes, medRes] = await Promise.all([
                axios.get('http://localhost:5000/api/sales/stats'),
                axios.get('http://localhost:5000/api/medicines')
            ]);
            setStats({
                totalItems: medRes.data.length,
                stockValue: medRes.data.reduce((acc, m) => acc + (m.buyPrice * m.quantity), 0),
                lowStock: medRes.data.filter(m => m.quantity <= m.lowStockThreshold).length
            });
            setMedicines(medRes.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="page-container">
            <header className="header-section">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Inventory Assets & Logistics</h1>
                    <p className="text-sm text-slate-500 font-medium">Global tracking of pharmaceutical stock valuation and distribution levels.</p>
                </div>
                <button onClick={fetchInventory} className="btn-secondary flex items-center gap-2">
                    <RefreshCcw size={16} className={loading ? 'animate-spin' : ''} />
                    Sync Data
                </button>
            </header>

            {/* Metrics Row (Small cards) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                    { label: "Inventory Valuation", value: `$${stats.stockValue.toLocaleString()}`, color: "text-blue-600", icon: <Target size={20} /> },
                    { label: "Active Products", value: stats.totalItems, color: "text-indigo-600", icon: <Package size={20} /> },
                    { label: "Critical Low Stock", value: stats.lowStock, color: "text-orange-600", icon: <ShoppingCart size={20} /> }
                ].map((stat, i) => (
                    <div key={i} className="enterprise-card p-6 flex flex-col justify-between h-32">
                        <div className="flex justify-between items-start">
                            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">{stat.label}</span>
                            <div className={`${stat.color} opacity-40`}>{stat.icon}</div>
                        </div>
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</h2>
                    </div>
                ))}
            </div>

            {/* List Grids (Columns) */}
            <div className="enterprise-card overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center gap-2 bg-slate-50/30">
                    <List size={18} className="text-slate-400" />
                    <h2 className="font-bold text-slate-800 text-sm uppercase tracking-widest">Stock Distribution Grid</h2>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>
                ) : (
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {medicines.map((med) => {
                            const isLow = med.quantity <= med.lowStockThreshold;
                            const isOut = med.quantity <= 0;
                            return (
                                <div key={med._id} className="bg-white border border-slate-200 p-4 rounded-xl hover:border-primary transition-colors">
                                    <div className="flex justify-between items-center mb-3">
                                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-300">
                                            <Package size={16} />
                                        </div>
                                        <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${isOut ? 'bg-red-500 text-white' : isLow ? 'bg-orange-500 text-white' : 'bg-emerald-500 text-white'
                                            }`}>
                                            {isOut ? 'Empty' : isLow ? 'Low' : 'Health'}
                                        </span>
                                    </div>
                                    <h4 className="text-xs font-bold text-slate-800 mb-1 truncate">{med.name}</h4>
                                    <p className="text-[9px] text-slate-400 font-bold mb-4">BATCH: {med.batchNumber}</p>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-[10px] font-bold">
                                            <span className="text-slate-400">Qty</span>
                                            <span className="text-slate-900">{med.quantity} Units</span>
                                        </div>
                                        <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${isOut ? 'bg-red-500' : isLow ? 'bg-orange-500' : 'bg-emerald-500'}`}
                                                style={{ width: `${Math.min((med.quantity / 100) * 100, 100)}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Inventory;
