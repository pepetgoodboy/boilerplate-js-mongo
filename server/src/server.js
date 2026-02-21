const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const { connectDB } = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ⬇️ WAJIB, karena pakai nginx reverse proxy
app.set("trust proxy", 1);

// Security Middleware
app.use(helmet());
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);

// Performance Middleware
app.use(compression());

// Middleware
app.use(cors({
    origin: `${process.env.CLIENT_URL}`, // Frontend
    credentials: true
}));
app.use(express.json());

// Health Check
app.get('/', (req, res) => {
    res.json({
        status: 'ok',
        service: 'Boilerplate API',
        version: '1.0.0',
        timestamp: new Date().toISOString()
    });
});

// Strict Rate Limiter for Auth
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 20, // Limit each IP to 20 requests per windowMs for auth routes
    standardHeaders: true,
    legacyHeaders: false,
    message: "Too many login attempts, please try again later."
});

const startServer = async () => {
    await connectDB();

    const { initAuth } = require('./config/auth');
    const { authHandler } = initAuth();

    // Routes
    app.all("/api/auth/*path", authLimiter, authHandler);

    app.listen(PORT, () => {
        console.log(`Server running on Port ${PORT}`);
    });
};

startServer();
