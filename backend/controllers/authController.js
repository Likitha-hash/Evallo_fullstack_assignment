const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const { Organisation } = require('../models');
const { logAction } = require('../utils/logger');
require('dotenv').config({ path: path.join(__dirname, '..', 'config', '.env') });

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    const org = await Organisation.create({ name, email, password: hash });
    logAction(`User '${org.id}' registered organisation.`);
    return res.json({ message: 'Organisation created' });
  } catch (err) {
    return res.status(400).json({ message: 'Error registering', error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const org = await Organisation.findOne({ where: { email } });
    if (!org) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, org.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ orgId: org.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    logAction(`User '${org.id}' logged in.`);
    return res.json({ token });
  } catch (err) {
    return res.status(400).json({ message: 'Login error', error: err.message });
  }
};
