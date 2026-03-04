import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Search,
    ShoppingCart,
    Trash2,
    Minus,
    Plus,
    CreditCard,
    User,
    Printer,
    Loader2,
    X,
    Barcode,
    CheckCircle2
} from 'lucide-react';

const POS = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [medicines, setMedicines] = useState([]);
    const [cart, setCart] = useState([]);
    const [customerName, setCustomerName] = useState('Walking Customer');
    const [discount, setDiscount] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [isLoading, setIsLoading] = useState(false);
    const [showReceipt, setShowReceipt] = useState(false);
    const [lastSale, setLastSale] = useState(null);

    useEffect(() => {
        if (searchTerm.length > 1) {
            const delayDebounceFn = setTimeout(() => {
                searchMedicines();
            }, 300);
            return () => clearTimeout(delayDebounceFn);
        } else {
            setMedicines([]);
        }
    }, [searchTerm]);

    const searchMedicines = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/medicines?search=${searchTerm}`);
            setMedicines(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const addToCart = (med) => {
        if (med.quantity <= 0) return alert('Out of stock!');
        if (new Date(med.expiryDate) < new Date()) return alert('Cannot sell expired medicine!');

        const existingItem = cart.find(item => item._id === med._id);
        if (existingItem) {
            if (existingItem.orderQty >= med.quantity) return alert('No more stock!');
            setCart(cart.map(item => item._id === med._id ? { ...item, orderQty: item.orderQty + 1 } : item));
        } else {
            setCart([...cart, { ...med, orderQty: 1 }]);
        }
    };

    const updateQty = (id, delta) => {
        setCart(cart.map(item => {
            if (item._id === id) {
                const newQty = item.orderQty + delta;
                if (newQty > 0 && newQty <= item.quantity) return { ...item, orderQty: newQty };
            }
            return item;
        }));
    };

    const subtotal = cart.reduce((sum, item) => sum + (item.sellPrice * item.orderQty), 0);
    const total = subtotal - Number(discount);

    const handleCheckout = async () => {
        if (cart.length === 0) return;
        setIsLoading(true);
        try {
            const saleData = {
                items: cart.map(item => ({ medicineId: item._id, quantity: item.orderQty, pricePerUnit: item.sellPrice, totalPrice: item.sellPrice * item.orderQty })),
                totalAmount: subtotal, discount: Number(discount), payableAmount: total, paymentMethod, customerName
            };
            const res = await axios.post('http://localhost:5000/api/sales', saleData);
            setLastSale(res.data);
            setCart([]);
            setSearchTerm('');
            setShowReceipt(true);
        } catch (err) {
            alert('Checkout failed');
        }
        setIsLoading(false);
    };

    return (
        <div className="flex h-[calc(100vh-64px)] bg-slate-100 overflow-hidden font-sans">

            {/* Left Column: Product Grid */}
            <div className="flex-1 p-6 flex flex-col min-w-0">
                <div className="bg-white p-4 rounded-xl border border-slate-200 mb-6 flex items-center gap-4 shadow-sm">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 transition-all font-semibold"
                            placeholder="Search by Medicine Name, Batch ID or Category..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            autoFocus
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                    {medicines.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {medicines.map((med) => (
                                <div
                                    key={med._id}
                                    onClick={() => addToCart(med)}
                                    className="bg-white p-4 rounded-xl border border-slate-200 hover:border-primary hover:shadow-md cursor-pointer transition-all flex flex-col h-40 group"
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{med.category}</span>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${med.quantity <= 5 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                                            {med.quantity} in stock
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-slate-800 leading-tight mb-auto group-hover:text-primary transition-colors">{med.name}</h3>
                                    <div className="flex justify-between items-end mt-4">
                                        <span className="text-xl font-black text-slate-900">${med.sellPrice.toFixed(2)}</span>
                                        <div className="bg-slate-50 p-1.5 rounded-lg text-slate-400 group-hover:bg-primary group-hover:text-white transition-all"><Plus size={16} /></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-50">
                            <Barcode size={48} className="mb-4" />
                            <p className="font-bold uppercase tracking-widest text-xs">Waiting for search or scan...</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Column: Checkout Panel */}
            <div className="w-[400px] bg-white border-l border-slate-200 flex flex-col shadow-xl">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h2 className="font-black text-slate-800 flex items-center gap-2">
                        <ShoppingCart size={18} className="text-primary" />
                        Current Order
                    </h2>
                    <span className="bg-primary text-white text-[10px] font-black px-2 py-1 rounded">{cart.length} ITEMS</span>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                    {cart.map((item) => (
                        <div key={item._id} className="p-3 bg-slate-50 border border-slate-100 rounded-lg group">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="text-xs font-bold text-slate-700 leading-tight flex-1 pr-2">{item.name}</h4>
                                <button onClick={() => updateQty(item._id, 0)} className="text-slate-300 hover:text-red-500 transition-colors"><X size={14} /></button>
                            </div>
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1">
                                    <button onClick={() => updateQty(item._id, -1)} className="p-1 hover:bg-slate-50 text-slate-400"><Minus size={12} /></button>
                                    <span className="w-8 text-center text-xs font-black">{item.orderQty}</span>
                                    <button onClick={() => updateQty(item._id, 1)} className="p-1 hover:bg-slate-50 text-slate-400"><Plus size={12} /></button>
                                </div>
                                <span className="font-black text-slate-800 text-sm">${(item.sellPrice * item.orderQty).toFixed(2)}</span>
                            </div>
                        </div>
                    ))}
                    {cart.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-slate-300 py-20 italic text-sm">Cart is empty</div>
                    )}
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-200 space-y-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs font-bold text-slate-500">
                            <span>Subtotal</span>
                            <span className="text-slate-900">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xs font-bold text-slate-500">
                            <span>Promo Discount</span>
                            <input className="w-20 text-right bg-transparent border-b border-slate-200 outline-none focus:border-primary text-slate-900" type="number" value={discount} onChange={(e) => setDiscount(e.target.value)} />
                        </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 flex justify-between items-center mb-6">
                        <span className="font-black text-slate-500 uppercase tracking-widest text-[10px]">Total Payable</span>
                        <span className="text-3xl font-black text-primary">${total.toFixed(2)}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mb-4">
                        <button onClick={() => setPaymentMethod('cash')} className={`py-2 rounded-lg text-[10px] font-black uppercase border-2 transition-all ${paymentMethod === 'cash' ? 'bg-primary/5 border-primary text-primary' : 'bg-white border-slate-200 text-slate-400'}`}>Cash</button>
                        <button onClick={() => setPaymentMethod('evc')} className={`py-2 rounded-lg text-[10px] font-black uppercase border-2 transition-all ${paymentMethod === 'evc' ? 'bg-primary/5 border-primary text-primary' : 'bg-white border-slate-200 text-slate-400'}`}>Digital/EVC</button>
                    </div>

                    <button
                        onClick={handleCheckout}
                        disabled={cart.length === 0 || isLoading}
                        className={`w-full py-4 rounded-xl font-black text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${cart.length === 0 || isLoading ? 'bg-slate-200 text-slate-400' : 'bg-primary text-white hover:bg-primary-dark shadow-primary/20'}`}
                    >
                        {isLoading ? <Loader2 className="animate-spin" size={18} /> : (
                            <>
                                <Printer size={18} />
                                CONFIRM & PRINT
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Receipt Modal */}
            {showReceipt && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowReceipt(false)} />
                    <div className="bg-white w-full max-w-sm rounded-xl p-8 relative z-[210] shadow-2xl text-center">
                        <CheckCircle2 className="mx-auto text-emerald-500 mb-4" size={48} />
                        <h2 className="text-xl font-black text-slate-900 mb-1">Sale Completed</h2>
                        <p className="text-xs text-slate-400 mb-6 font-bold uppercase tracking-widest">Inv: #{lastSale?._id.slice(-8).toUpperCase()}</p>
                        <div className="bg-slate-50 p-4 rounded-lg mb-8 text-left space-y-2">
                            <div className="flex justify-between text-xs font-bold"><span className="text-slate-400">Paid Amount</span><span className="text-slate-900">${lastSale?.payableAmount.toFixed(2)}</span></div>
                            <div className="flex justify-between text-xs font-bold"><span className="text-slate-400">Method</span><span className="text-slate-900 uppercase">{lastSale?.paymentMethod}</span></div>
                        </div>
                        <button onClick={() => setShowReceipt(false)} className="w-full btn-primary">Close Terminal</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default POS;
