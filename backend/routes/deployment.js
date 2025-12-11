const express = require('express');
const router = express.Router();

// Test deployment endpoint
router.get('/deployment-test', (req, res) => {
  res.json({ 
    message: 'School Management System is ready for deployment!',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    status: 'ready'
  });
});

module.exports = router;