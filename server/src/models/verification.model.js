const { mongoose } = require('../config/db');

const verificationSchema = new mongoose.Schema({
    identifier: {
        type: String,
        required: true
    },
    value: {
        type: String,
        required: true
    },
    expiresAt: {
        type: Date,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    collection: 'verifications',
    timestamps: true
});

const Verification = mongoose.model('Verification', verificationSchema);

module.exports = Verification;
