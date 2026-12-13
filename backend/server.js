
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Employee API routes
app.use('/api/employees', employeeRoutes);

// Home route
app.get('/test', (req, res) => {
    res.send('Test Route Working');
});

// Route-not-found middleware
app.use((req, res) => {
    res.status(404).json({ message: 'API route not found' });
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server after MongoDB connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
    }
};

startServer();
