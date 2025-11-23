const express = require('express');
const router = express.Router();
const organisationController = require('../controllers/organisationController');

router.get('/me', organisationController.me);

module.exports = router;
