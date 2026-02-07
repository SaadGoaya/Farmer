const express = require('express');
const router = express.Router();
const exampleController = require('../controllers/exampleController');

// Mount API subrouter (proxies and server-side API calls)
router.use('/api', require('./api'));

router.get('/', (req, res) => res.json({ status: 'ok' }));
router.get('/example', exampleController.getExample);

module.exports = router;
