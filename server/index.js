
import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

import authRoutes from './src/routes/authRoute.js';

const app = express();

const PORT = process.env.PORT || 3008;
const MONGO_URI = process.env.MONGO_URI;

// Allowed frontend URLs
const allowedOrigins = [
    'http://localhost:5173',
    'https://prasan-dev.onrender.com'
];

// Middlewares
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error(`CORS blocked: ${origin}`));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Routes
app.use('/auth', authRoutes);

// MongoDB Connection
const connectDB = async () => {
    try {
        if (!MONGO_URI) {
            throw new Error('MONGO_URI is missing in .env file');
        }

        await mongoose.connect(MONGO_URI);

        console.log(
            `Successfully connected to ${mongoose.connection.name} ✅`
        );

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT} 🚀`);
        });

    } catch (error) {
        console.error('Failed to connect with DB:', error.message);
        process.exit(1);
    }
};

connectDB();
