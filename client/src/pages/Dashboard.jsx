import React, { useState, useEffect } from 'react';
import {
    TrendingUp,
    Pill,
    Package,
    AlertTriangle,
    Users,
    Activity,
    CreditCard,
    Plus,
    Clock,
    Bell,
    Search
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { user } = useAuth();
    const [dbStats, setDbStats] = useState({ todaySales: 0, medicineCount: 0, lowStock: 0, expired: 0, staffCount: 0 });
    const [recentSales, setRecentSales] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const statsRes = await axios.get('http://localhost:5000/api/sales/stats');
                const salesRes = await axios.get('http://localhost:5000/api/sales');

                if (statsRes.data) setDbStats(statsRes.data);
                if (Array.isArray(salesRes.data)) {
                    setRecentSales(salesRes.data.slice(0, 8));
                }
            } catch (err) {
                console.error("Dashboard Fetch Error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const stats = [
        { label: "Today's Sales", value: `$${(dbStats?.todaySales || 0).toFixed(2)}`, icon: <Activity />, color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Total Medicines", value: dbStats?.medicineCount || 0, icon: <Pill />, color: "text-indigo-600", bg: "bg-indigo-50" },
        { label: "Low Stock Items", value: dbStats?.lowStock || 0, icon: <Package />, color: "text-orange-600", bg: "bg-orange-50" },
        { label: "Expired Stock", value: dbStats?.expired || 0, icon: <AlertTriangle />, color: "text-red-600", bg: "bg-red-50" },
        { label: "Staff Active", value: dbStats?.staffCount || 0, icon: <Users />, color: "text-slate-600", bg: "bg-slate-100" },
    ];

    return (
        <div className="page-container bg-slate-50 min-h-screen">
            {/* Enterprise Header */}
            <div className="header-section items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Main Dashboard Overview</h1>
                    <p className="text-sm text-slate-500 font-medium">System status and analytical summary as of today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input className="bg-white border border-slate-200 pl-9 pr-4 py-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary/20 w-64" placeholder="Quick search..." />
                    </div>
                    <button className="bg-white p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 relative">
                        <Bell size={18} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>
                    <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold uppercase">
                            {user?.username?.charAt(0)}
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
                {stats.map((stat, i) => (
                    <div key={i} className="enterprise-card p-6 flex items-center gap-5">
                        <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                            <h3 className="text-xl font-bold text-slate-900 mt-0.5">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content: Split into Columns as requested */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Column 1: Sales Activity */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="enterprise-card overflow-hidden">
                        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white">
                            <h2 className="font-bold text-slate-800 flex items-center gap-2">
                                <TrendingUp size={18} className="text-primary" />
                                Recent Transactions
                            </h2>
                            <button className="text-xs font-bold text-primary hover:underline">View History</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                    <tr className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                        <th className="px-6 py-4">ID</th>
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Payment</th>
                                        <th className="px-6 py-4 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {recentSales.map((sale) => (
                                        <tr key={sale._id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 text-xs font-bold text-slate-400">#RES-{sale._id.slice(-4).toUpperCase()}</td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm font-semibold text-slate-700">{sale.customerName || 'Walking Customer'}</p>
                                                <p className="text-[10px] text-slate-400 font-medium">{new Date(sale.createdAt).toLocaleDateString()}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">Success</span>
                                            </td>
                                            <td className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">{sale.paymentMethod}</td>
                                            <td className="px-6 py-4 text-right font-bold text-slate-900">${(sale.payableAmount || 0).toFixed(2)}</td>
                                        </tr>
                                    ))}
                                    {recentSales.length === 0 && !loading && (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-10 text-center text-slate-400 text-sm italic">No sales recorded yet today.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Column 2: Quick Actions & Inventory Alerts */}
                <div className="space-y-6">
                    {/* Alerts Card */}
                    <div className="enterprise-card p-6 bg-slate-900 text-white relative overflow-hidden ring-1 ring-white/10">
                        <h3 className="font-bold mb-4 flex items-center gap-2 text-sm uppercase tracking-widest text-slate-400">
                            System Alerts
                        </h3>
                        <div className="space-y-4">
                            {(dbStats?.expired || 0) > 0 && (
                                <Link to="/expired-medicines" className="flex items-center justify-between p-3 bg-red-500/10 border border-red-500/20 rounded-lg group hover:bg-red-500/20 transition-all">
                                    <div className="flex items-center gap-3">
                                        <AlertTriangle size={16} className="text-red-500" />
                                        <span className="text-xs font-bold">Expired Stock Detected</span>
                                    </div>
                                    <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded font-black">{dbStats.expired}</span>
                                </Link>
                            )}
                            {(dbStats?.lowStock || 0) > 0 && (
                                <Link to="/required-medicines" className="flex items-center justify-between p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg group hover:bg-orange-500/20 transition-all">
                                    <div className="flex items-center gap-3">
                                        <Package size={16} className="text-orange-500" />
                                        <span className="text-xs font-bold">Low Inventory Warning</span>
                                    </div>
                                    <span className="bg-orange-500 text-white text-[10px] px-2 py-0.5 rounded font-black">{dbStats.lowStock}</span>
                                </Link>
                            )}
                            {(!dbStats?.expired && !dbStats?.lowStock) && (
                                <div className="text-center py-4 text-slate-500 text-xs italic">
                                    All systems operational. No critical alerts.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Quick Launch Panel */}
                    <div className="enterprise-card p-6">
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-sm uppercase tracking-widest">
                            Quick Management
                        </h3>
                        <div className="grid grid-cols-1 gap-3">
                            <Link to="/pos" className="w-full btn-primary flex items-center justify-center gap-2">
                                <CreditCard size={16} />
                                Start Point of Sale
                            </Link>
                            <Link to="/medicines" className="w-full btn-secondary flex items-center justify-center gap-2">
                                <Plus size={16} />
                                Add New Medicine
                            </Link>
                            <Link to="/inventory" className="w-full btn-secondary flex items-center justify-center gap-2">
                                <Activity size={16} />
                                Inventory Health
                            </Link>
                        </div>
                    </div>

                    {/* Live Clock / Shift info */}
                    <div className="enterprise-card p-6 bg-slate-50 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Clock size={16} className="text-slate-400" />
                            <span className="text-xs font-bold text-slate-600">Current Login Time</span>
                        </div>
                        <span className="text-xs font-black text-slate-900">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
