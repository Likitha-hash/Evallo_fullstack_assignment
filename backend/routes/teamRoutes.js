const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');
const { EmployeeTeam } = require('../models');
const { logAction } = require('../utils/logger');

// CRUD
router.get('/', teamController.list);
router.post('/', teamController.create);
router.put('/:id', teamController.update);
router.delete('/:id', teamController.remove);

// Assign employee to team
router.post('/assign', async (req, res) => {
  const { employeeId, teamId } = req.body;
  await EmployeeTeam.create({ EmployeeId: employeeId, TeamId: teamId });
  logAction(`User '${req.orgId}' assigned employee ${employeeId} to team ${teamId}.`);
  return res.json({ message: 'Assigned' });
});

module.exports = router;
