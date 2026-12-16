const express = require('express');
const cors = require('cors');
const app = express();
const dbModule = require('./db');
const db = dbModule && typeof dbModule.connectDB === 'function' ? dbModule : dbModule.default;
const userRoutes = require('./routes/userRoutes.js');
const foodRoutes = require('./routes/foodRoutes.js');
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

async function ensureDatabaseConnection(req, res, next) {
    try {
        await db.connectDB();
        return next();
    } catch (err) {
        console.error('Database connection error:', err);
        return res.status(503).json({ error: 'Database connection unavailable' });
    }
}

app.use('/api/user', ensureDatabaseConnection, userRoutes);
app.use('/api/food', ensureDatabaseConnection, foodRoutes);
app.use('/user', ensureDatabaseConnection, userRoutes);
app.use('/food', ensureDatabaseConnection, foodRoutes);
app.get('/api/health', async (req, res) => {
    try {
        await db.connectDB();
        res.json({ status: 'ok', database: 'connected' });
    } catch (err) {
        res.status(503).json({ status: 'error', database: 'disconnected' });
    }
});
app.get('/api', (req, res) => {
    res.send('Smart Food Donation API');
});
app.get('/', (req, res) => {
    res.send('Smart Food Donation API');
});

if (require.main === module) {
    db.connectDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Smart Food Donation API listening on port ${PORT}`);
            });
        })
        .catch((err) => {
            console.error('Failed to start server due to database connection error:', err);
            process.exit(1);
        });
}

module.exports = app;