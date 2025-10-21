const express = require('express');
const router = express.Router();
const PageController = require('./controllers/PageController');

router.get('/', PageController.home);
router.get('/about', PageController.about);
router.get('/angora', PageController.angora);

module.exports = router;