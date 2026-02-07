const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

// Proxy endpoint for Gemini generative API (POST)
router.post('/gemini', apiController.geminiProxy);

// Geocoding proxy (GET) - forwards query parameters
router.get('/geocode', apiController.geocodeProxy);

// Weather proxy (GET) - forwards query parameters
router.get('/weather', apiController.weatherProxy);

module.exports = router;
