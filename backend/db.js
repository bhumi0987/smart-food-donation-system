const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const db = mongoose.connection;
let connectionPromise = null;

db.on('connected', () => {
    console.log('connected to mongodb');
});
db.on('error', (err) => {
    console.error('connection error', err);
});
db.on('disconnected', () => {
    console.log('mongodb disconnected');
});

/**
 * Connect to MongoDB once and reuse the active connection across serverless invocations.
 */
async function connectDB() {
    if (db.readyState === 1) {
        return db;
    }

    const mongoURL = process.env.MONGODB_URL;
    if (!mongoURL) {
        throw new Error('MONGODB_URL environment variable is not set');
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(mongoURL, {
            serverSelectionTimeoutMS: 10000
        }).then(() => db).catch((err) => {
            connectionPromise = null;
            throw err;
        });
    }

    return connectionPromise;
}

if (process.env.MONGODB_URL) {
    connectDB().catch((err) => {
        console.error('Initial MongoDB connection failed:', err.message);
    });
}

db.connectDB = connectDB;
module.exports = db;