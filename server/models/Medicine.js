const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    batchNumber: { type: String, required: true },
    expiryDate: { type: Date, required: true },
    buyPrice: { type: Number, required: true },
    sellPrice: { type: Number, required: true },
    quantity: { type: Number, required: true, default: 0 },
    supplier: { type: String },
    barcode: { type: String, unique: true },
    lowStockThreshold: { type: Number, default: 10 },
    status: { type: String, enum: ['available', 'out_of_stock', 'expired'], default: 'available' },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Medicine', medicineSchema);
