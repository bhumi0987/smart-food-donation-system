const express = require('express');
const cors = require('cors');
const app = express();
require('./db');
const userRoutes = require('./routes/userRoutes.js');
const foodRoutes = require('./routes/foodRoutes.js');
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
app.use('/user', userRoutes);
app.use('/food', foodRoutes);
app.get('/', (req, res) => {
    res.send('Smart Food Donation API');
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Smart Food Donation API listening on port ${PORT}`);
    });
}

module.exports = app;