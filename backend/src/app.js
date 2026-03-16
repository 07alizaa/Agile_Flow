const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/authRoutes');
const boardRoutes = require('./routes/boardRoutes');
const columnRoutes = require('./routes/columnRoutes');
const taskRoutes = require('./routes/taskRoutes');
const resourceRoutes = require('./routes/resourceRoutes');

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/boards', boardRoutes);   // Handles /api/boards and nested /api/boards/:id/...
app.use('/api/columns', columnRoutes); // Handles /api/columns/:id
app.use('/api/tasks', taskRoutes);     // Handles /api/tasks/:id and /api/tasks/:taskId/resources
app.use('/api/resources', resourceRoutes); // Handles /api/resources/:id (delete)

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Error Handler
app.use(errorHandler);

module.exports = app;
