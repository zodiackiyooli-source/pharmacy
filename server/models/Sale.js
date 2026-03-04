const mongoose = require('mongoose');

const saleItemSchema = new mongoose.Schema({
    medicineId: { type: mongoose.Schema.Types.ObjectId, ref: 'Medicine', required: true },
    quantity: { type: Number, required: true },
    pricePerUnit: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
});

const saleSchema = new mongoose.Schema({
    items: [saleItemSchema],
    totalAmount: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    payableAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ['cash', 'evc', 'card'], default: 'cash' },
    customerName: { type: String, default: 'Walking Customer' },
    soldBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Sale', saleSchema);
