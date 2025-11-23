const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const employeeRoutes = require('./employeeRoutes');
const teamRoutes = require('./teamRoutes');
const organisationRoutes = require('./organisationRoutes');
const authMiddleware = require('../middleware/authMiddleware');

router.use('/auth', authRoutes);
router.use('/employees', authMiddleware, employeeRoutes);
router.use('/teams', authMiddleware, teamRoutes);
router.use('/organisation', authMiddleware, organisationRoutes);

module.exports = router;
