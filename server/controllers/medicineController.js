const Medicine = require('../models/Medicine');

exports.getMedicines = async (req, res) => {
    try {
        const { search } = req.query;
        let query = {};
        if (search) {
            query = { name: { $regex: search, $options: 'i' } };
        }
        const medicines = await Medicine.find(query).sort({ createdAt: -1 });
        res.json(medicines);
    } catch (err) {
        res.status(500).json({ message: 'Server Error: ' + err.message });
    }
};

exports.addMedicine = async (req, res) => {
    try {
        const newMedicine = new Medicine(req.body);
        const savedMedicine = await newMedicine.save();
        res.status(201).json(savedMedicine);
    } catch (err) {
        res.status(400).json({ message: 'Error adding medicine: ' + err.message });
    }
};

exports.updateMedicine = async (req, res) => {
    try {
        const updatedMedicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedMedicine);
    } catch (err) {
        res.status(400).json({ message: 'Error updating medicine: ' + err.message });
    }
};

exports.deleteMedicine = async (req, res) => {
    try {
        await Medicine.findByIdAndDelete(req.params.id);
        res.json({ message: 'Medicine deleted successfully' });
    } catch (err) {
        res.status(400).json({ message: 'Error deleting medicine: ' + err.message });
    }
};

exports.getExpiredMedicines = async (req, res) => {
    try {
        const medicines = await Medicine.find({ expiryDate: { $lt: new Date() } });
        res.json(medicines);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching expired: ' + err.message });
    }
};

exports.getRequiredMedicines = async (req, res) => {
    try {
        const medicines = await Medicine.find({
            $expr: { $lte: ["$quantity", "$lowStockThreshold"] }
        });
        res.json(medicines);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching required: ' + err.message });
    }
};
