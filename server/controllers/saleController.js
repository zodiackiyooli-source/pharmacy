const Sale = require('../models/Sale');
const Medicine = require('../models/Medicine');

exports.getSales = async (req, res) => {
    try {
        const sales = await Sale.find().populate('items.medicineId').sort({ createdAt: -1 });
        res.json(sales);
    } catch (err) {
        res.status(500).json({ message: 'Server error: ' + err.message });
    }
};

exports.createSale = async (req, res) => {
    try {
        const { items, totalAmount, discount, payableAmount, paymentMethod, customerName } = req.body;

        // Deduct quantities from Medicine collection
        for (const item of items) {
            const medicine = await Medicine.findById(item.medicineId);
            if (!medicine || medicine.quantity < item.quantity) {
                return res.status(400).json({ message: `Insufficient stock for ${medicine?.name || 'Unknown item'}` });
            }
            medicine.quantity -= item.quantity;
            await medicine.save();
        }

        const newSale = new Sale({
            items,
            totalAmount,
            discount,
            payableAmount,
            paymentMethod,
            customerName,
            soldBy: req.user.id,
        });

        const savedSale = await newSale.save();
        res.status(201).json(savedSale);
    } catch (err) {
        res.status(400).json({ message: 'Error processing sale: ' + err.message });
    }
};

const User = require('../models/User');

exports.getSaleStats = async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const salesToday = await Sale.find({ createdAt: { $gte: today } });
        const totalSalesToday = salesToday.reduce((sum, s) => sum + s.payableAmount, 0);

        const allMedicines = await Medicine.find();
        const lowStockCount = allMedicines.filter(m => m.quantity <= m.lowStockThreshold).length;
        const expiredCount = allMedicines.filter(m => m.expiryDate < new Date()).length;
        const staffCount = await User.countDocuments();

        res.json({
            todaySales: totalSalesToday,
            medicineCount: allMedicines.length,
            lowStock: lowStockCount,
            expired: expiredCount,
            staffCount: staffCount
        });
    } catch (err) {
        res.status(500).json({ message: 'Error getting stats: ' + err.message });
    }
};
