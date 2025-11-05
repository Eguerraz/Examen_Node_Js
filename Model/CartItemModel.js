const sequelize = require('../core/ORM.js');
const { DataTypes } = require('sequelize');


// Définition du modèle CartItem
const CartItem = sequelize.define('CartItem', {
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 }}, 
  { 
  timestamps: false,       // createdAt et updatedAt
  freezeTableName: true   // table s'appelle exactement "CartItem"
});

module.exports = CartItem;
