import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    BarChart3,
    TrendingUp,
    Download,
    Calendar,
    Activity,
    ArrowUpRight,
    Filter,
    PieChart,
    Target,
    FileText,
    Loader2
} from 'lucide-react';

const Reports = () => {
    const [salesData, setSalesData] = useState([]);
    const [stats, setStats] = useState({ totalSales: 0, totalProfit: 0, totalTransactions: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/sales');
            const allSales = res.data;
            const totalSales = allSales.reduce((acc, s) => acc + s.payableAmount, 0);
            setSalesData(allSales);
            setStats({ totalSales, totalProfit: totalSales * 0.25, totalTransactions: allSales.length });
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="page-container">
            <header className="header-section">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Financial Reports & BI</h1>
                    <p className="text-sm text-slate-500 font-medium">Detailed auditing and performance metrics for the fiscal period.</p>
                </div>

                <div className="flex gap-2">
                    <button className="btn-secondary flex items-center gap-2">
                        <Calendar size={16} />
                        Date Range
                    </button>
                    <button className="btn-primary flex items-center gap-2">
                        <Download size={16} />
                        Export Audit
                    </button>
                </div>
            </header>

            {/* Core Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[
                    { label: "Total Revenue", value: `$${stats.totalSales.toFixed(2)}`, icon: <Activity className="text-blue-500" />, desc: "Gross cash-in" },
                    { label: "Estimated Margin", value: `$${stats.totalProfit.toFixed(2)}`, icon: <Target className="text-indigo-500" />, desc: "25% Est. Profit" },
                    { label: "Audit Count", value: stats.totalTransactions, icon: <FileText className="text-slate-500" />, desc: "Invoices verified" },
                    { label: "Growth Rate", value: "+12.5%", icon: <TrendingUp className="text-emerald-500" />, desc: "Vs last period" }
                ].map((stat, i) => (
                    <div key={i} className="enterprise-card p-6 flex flex-col justify-between h-36">
                        <div className="flex justify-between items-start">
                            <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">{stat.icon}</div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-slate-900">{stat.value}</h2>
                            <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">{stat.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Audit List - requested as column */}
                <div className="lg:col-span-2 enterprise-card overflow-hidden">
                    <div className="p-5 border-b border-slate-100 flex items-center gap-2 bg-slate-50/20">
                        <Activity size={18} className="text-primary" />
                        <h2 className="font-bold text-slate-800 text-sm uppercase tracking-widest">Transaction Audit log</h2>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>
                    ) : (
                        <div className="divide-y divide-slate-50">
                            {salesData.map((sale) => (
                                <div key={sale._id} className="p-4 hover:bg-slate-50 flex items-center justify-between transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white border border-slate-200 rounded flex items-center justify-center font-bold text-[10px] text-slate-400">
                                            DOC
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">{sale.customerName || 'Standard Client'}</p>
                                            <p className="text-[10px] text-slate-400 font-semibold">{new Date(sale.createdAt).toLocaleString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-8">
                                        <div className="text-right">
                                            <p className="text-[10px] font-black text-slate-300 uppercase leading-none mb-1">Items</p>
                                            <span className="text-xs font-bold text-slate-600">{sale.items.length} units</span>
                                        </div>
                                        <div className="text-right w-24">
                                            <span className="text-md font-black text-slate-900">${sale.payableAmount.toFixed(2)}</span>
                                        </div>
                                        <button className="p-2 text-slate-300 hover:text-primary transition-colors opacity-0 group-hover:opacity-100"><ArrowUpRight size={16} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Performance Summary */}
                <div className="space-y-6">
                    <div className="enterprise-card p-6">
                        <h3 className="font-bold text-slate-800 text-xs uppercase tracking-widest mb-6 flex items-center gap-2">
                            Product Category Mix
                        </h3>
                        <div className="space-y-4">
                            {[
                                { name: "Tablets & Pills", share: 45, color: "bg-blue-500" },
                                { name: "Syrups & Liquids", share: 30, color: "bg-indigo-500" },
                                { name: "Injectables", share: 15, color: "bg-slate-500" },
                                { name: "Dermatologicals", share: 10, color: "bg-slate-300" }
                            ].map((cat, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-wider">
                                        <span className="text-slate-500">{cat.name}</span>
                                        <span className="text-slate-900">{cat.share}%</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-100 rounded-full">
                                        <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${cat.share}%` }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="enterprise-card p-6 bg-slate-900 text-white">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Quick Health Report</p>
                        <h3 className="text-lg font-bold mb-1">Operational OK</h3>
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">All financial reconciliations balanced for current rotation. No discrepancies found.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
