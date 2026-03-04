import React from 'react';
import {
    LayoutDashboard,
    Pill,
    ShoppingCart,
    Truck,
    Package,
    Users,
    FileText,
    LogOut,
    AlertCircle,
    Bell,
    Settings,
    ChevronRight,
    ShieldCheck
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const menuItems = [
        { path: '/', label: 'Overview', icon: <LayoutDashboard size={20} /> },
        { path: '/pos', label: 'Sale Terminal', icon: <ShoppingCart size={20} /> },
        { path: '/medicines', label: 'Medicine Stock', icon: <Pill size={20} /> },
        { path: '/inventory', label: 'Inventory Control', icon: <Package size={20} /> },
        { path: '/suppliers', label: 'Supplier Network', icon: <Truck size={20} /> },
        { path: '/reports', label: 'Business Reports', icon: <FileText size={20} /> },
    ];

    const adminItems = [
        { path: '/workers', label: 'Staff Records', icon: <Users size={20} /> },
        { path: '/expired-medicines', label: 'Expired Items', icon: <AlertCircle size={20} /> },
        { path: '/required-medicines', label: 'Required Stock', icon: <Bell size={20} /> },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className="w-72 h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 z-[50] shadow-sm">
            {/* Enterprise Branding */}
            <div className="p-8 border-b border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/30">
                    <Pill size={24} />
                </div>
                <div>
                    <h1 className="text-xl font-black text-slate-900 tracking-tighter">PHARMA <span className="text-primary">PRO</span></h1>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Enterprise Edition</p>
                </div>
            </div>

            {/* Navigation Sections */}
            <div className="flex-1 py-8 px-4 space-y-8 overflow-y-auto custom-scrollbar">

                {/* Main Menu */}
                <div>
                    <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Master Console</p>
                    <nav className="space-y-1">
                        {menuItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-bold transition-all group ${location.pathname === item.path
                                        ? 'bg-primary text-white shadow-md shadow-primary/20'
                                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span className={location.pathname === item.path ? 'text-white' : 'text-slate-400 group-hover:text-primary transition-colors'}>
                                        {item.icon}
                                    </span>
                                    {item.label}
                                </div>
                                {location.pathname === item.path && <ChevronRight size={14} />}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Admin Management (if applicable) */}
                {user?.role === 'admin' && (
                    <div>
                        <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Administration</p>
                        <nav className="space-y-1">
                            {adminItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-bold transition-all group ${location.pathname === item.path
                                            ? 'bg-slate-900 text-white shadow-md'
                                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={location.pathname === item.path ? 'text-white' : 'text-slate-400 group-hover:text-primary transition-colors'}>
                                            {item.icon}
                                        </span>
                                        {item.label}
                                    </div>
                                    {location.pathname === item.path && <ChevronRight size={14} />}
                                </Link>
                            ))}
                        </nav>
                    </div>
                )}
            </div>

            {/* User Session Block */}
            <div className="p-6 bg-slate-50 border-t border-slate-100">
                <div className="flex items-center gap-4 mb-6 px-2">
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-black text-primary text-sm shadow-sm uppercase">
                        {user?.username?.charAt(0)}
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-black text-slate-800 truncate">{user?.username || 'System User'}</p>
                        <div className="flex items-center gap-1 text-[9px] font-black text-emerald-600 uppercase">
                            <ShieldCheck size={10} />
                            {user?.role || 'Pharmacist'}
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-slate-200 text-slate-500 font-bold text-xs hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all cursor-pointer"
                >
                    <LogOut size={16} />
                    Terminate Session
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
