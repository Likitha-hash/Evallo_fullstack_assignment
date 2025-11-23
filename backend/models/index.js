const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false,
});

const Organisation = require('./organisation')(sequelize, DataTypes);
const Employee = require('./employee')(sequelize, DataTypes);
const Team = require('./team')(sequelize, DataTypes);
const EmployeeTeam = require('./employeeteam')(sequelize, DataTypes);

// Models Associations
Organisation.hasMany(Employee);
Employee.belongsTo(Organisation);

Organisation.hasMany(Team);
Team.belongsTo(Organisation);

Employee.belongsToMany(Team, { through: EmployeeTeam });
Team.belongsToMany(Employee, { through: EmployeeTeam });

module.exports = {
  sequelize,
  Organisation,
  Employee,
  Team,
  EmployeeTeam,
};
