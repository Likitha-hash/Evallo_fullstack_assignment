const { Employee, Team } = require('../models');
const { logAction } = require('../utils/logger');

exports.list = async (req, res) => {
  const employees = await Employee.findAll({
    where: { OrganisationId: req.orgId },
    include: Team
  });
  return res.json(employees);
};

exports.create = async (req, res) => {
  const { name, email } = req.body;
  const emp = await Employee.create({ name, email, OrganisationId: req.orgId });
  logAction(`User '${req.orgId}' added a new employee with ID ${emp.id}.`);
  return res.json(emp);
};

exports.update = async (req, res) => {
  const id = req.params.id;
  await Employee.update(req.body, {
    where: { id, OrganisationId: req.orgId }
  });
  logAction(`User '${req.orgId}' updated employee ${id}.`);
  return res.json({ message: 'Updated' });
};

exports.remove = async (req, res) => {
  const id = req.params.id;
  await Employee.destroy({ where: { id, OrganisationId: req.orgId } });
  logAction(`User '${req.orgId}' deleted employee ${id}.`);
  return res.json({ message: 'Deleted' });
};
