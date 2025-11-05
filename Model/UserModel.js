const sequelize = require('../core/ORM.js');
const { DataTypes } = require('sequelize');

const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: true }, // prénom/nom facultatif
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('customer', 'admin'), allowNull: false, defaultValue: 'customer' }
}, { 
  timestamps: false,
  freezeTableName: true 
});
module.exports = User;