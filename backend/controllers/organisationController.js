const { Organisation } = require('../models');

exports.me = async (req, res) => {
  const org = await Organisation.findByPk(req.orgId, {
    attributes: ['id', 'name', 'email']
  });
  return res.json(org);
};

