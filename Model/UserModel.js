const sequelize = require('../core/ORM.js');
const { DataTypes } = require('sequelize');

const User = sequelize.define('User', {
  // prénom et nom ne sont pas demandés dans l'énoncé, donc on peut les omettre
  email: { type: DataTypes.STRING, allowNull: false, unique: true},
  password: { type: DataTypes.STRING, allowNull: false },
  role: {type: DataTypes.ENUM('customer', 'admin'), allowNull: false,defaultValue: 'customer'}}, 
  { 
  timestamps: true,         // utile pour savoir quand le compte a été créé
  freezeTableName: true 
});

module.exports = User;
