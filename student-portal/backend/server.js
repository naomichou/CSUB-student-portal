require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const path    = require('path');

const authRoutes       = require('./routes/auth');
const studentRoutes    = require('./routes/student');
const coursesRoutes    = require('./routes/courses');
const financialRoutes  = require('./routes/financial-aid');

const app  = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// API routes
app.use('/api/auth',          authRoutes);
app.use('/api/student',       studentRoutes);
app.use('/api/courses',       coursesRoutes);
app.use('/api/financial-aid', financialRoutes);

// Catch-all: serve index.html for any unmatched route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`CSUB Student Portal running at http://localhost:${PORT}`);
});
