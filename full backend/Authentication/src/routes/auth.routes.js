const express = require('express');

const router = express.Router();

// Import authentication controller
const authController = require('../controllers/auth.controller');

// Register route api/auth/registes
router.post('/register', authController.registerUser);

// Export router
module.exports = router;