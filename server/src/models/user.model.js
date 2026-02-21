const { mongoose } = require('../config/db');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    emailVerified: {
        type: Boolean,
        default: false
    },
    image: {
        type: String,
        default: null
    },
    phoneNumber: {
        type: String,
        default: null
    },
    role: {
        type: String,
        default: 'user'
    },
    subscriptionTier: {
        type: String,
        default: 'free'
    },
    subscriptionStatus: {
        type: String,
        default: 'active'
    },
    subscriptionStartDate: {
        type: Date,
        default: Date.now
    },
    subscriptionExpiryDate: {
        type: Date,
        default: null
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
    collection: 'users',
    timestamps: true
});

const User = mongoose.model('User', userSchema);

module.exports = User;
