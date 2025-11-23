const { Team, Employee } = require('../models');
const { logAction } = require('../utils/logger');

exports.list = async (req, res) => {
  const teams = await Team.findAll({
    where: { OrganisationId: req.orgId },
    include: Employee
  });
  return res.json(teams);
};

exports.create = async (req, res) => {
  const { name } = req.body;
  const team = await Team.create({ name, OrganisationId: req.orgId });
  logAction(`User '${req.orgId}' added a new team with ID ${team.id}.`);
  return res.json(team);
};

exports.update = async (req, res) => {
  const id = req.params.id;
  await Team.update(req.body, {
    where: { id, OrganisationId: req.orgId }
  });
  logAction(`User '${req.orgId}' updated team ${id}.`);
  return res.json({ message: 'Updated' });
};

exports.remove = async (req, res) => {
  const id = req.params.id;
  await Team.destroy({ where: { id, OrganisationId: req.orgId } });
  logAction(`User '${req.orgId}' deleted team ${id}.`);
  return res.json({ message: 'Deleted' });
};
