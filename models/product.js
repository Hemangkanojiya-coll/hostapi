const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: [true, "Price is required"],
    },
    featured: {
        type: Boolean,
        default: false,
    },
    rating: {
        type: Number,
        default: 4.5,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    company: {
        type: String,
        enum: {
            values: ['apple','samsung','mac','Microsoft','TechCorp','GadgetPro','SoundWave','TimeTech','PhotoSnap','GameTech','DataStore'],
            message: '{VALUE} is not supported',
        },
        required: true,
    },
});

module.exports = mongoose.model('product', productSchema);
