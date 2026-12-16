const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        trim: true,
        default: ''
    },
    donorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    donorName: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

// Keep existing donation records available while the API moves to food terminology.
const Food = mongoose.model('Food', foodSchema, 'medicines');
module.exports = Food;
