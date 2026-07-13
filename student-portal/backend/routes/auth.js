const express = require('express');
const router  = express.Router();

// POST /api/auth/login — always succeeds (cosmetic auth for demo)
router.post('/login', (req, res) => {
  res.json({
    success: true,
    data: { studentId: 'CSUB-2024-8847' },
    message: 'Login successful'
  });
});

// POST /api/auth/reset-password — always returns confirmation
router.post('/reset-password', (req, res) => {
  res.json({
    success: true,
    data: null,
    message: 'A password reset link has been sent to sofia.reyes@csub.edu'
  });
});

module.exports = router;
