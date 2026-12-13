const sequelize = require('../config/database');
const User = require('./User');
const Owner = require('./Owner');
const Pet = require('./Pet');

Owner.hasMany(Pet, { as: 'pets', foreignKey: { name: 'ownerId', allowNull: false }, onDelete: 'CASCADE' });
Pet.belongsTo(Owner, { as: 'owner', foreignKey: 'ownerId' });

module.exports = { sequelize, User, Owner, Pet };