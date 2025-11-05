const express = require('express');
const HealthController = require('../adapters/controllers/healthController');

const router = express.Router();
const healthController = new HealthController();

router.get('/health', (req, res) => healthController.getHealth(req, res));

module.exports = router;
