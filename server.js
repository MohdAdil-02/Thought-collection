const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const noteRoutes = require('./routes/noteRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/notes', (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: 'Database unavailable. Check MongoDB Atlas Network Access and your MONGO_URI.',
    });
  }
  next();
});
app.use('/api/notes', noteRoutes);

app.get('/', (req, res) => res.send('API is running'));
app.get('/api/health', (req, res) => {
  res.json({
    api: 'running',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.name === 'ValidationError' ? 400 : 500).json({
    message: err.name === 'ValidationError' ? err.message : 'Server error',
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB error:', err.message));
