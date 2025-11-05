const sequelize = require('../core/ORM.js');
const { DataTypes } = require('sequelize');

// Définition du modèle Cart
const Cart = sequelize.define('Cart', {

}, { 
  timestamps: false,      
  freezeTableName: true   
});

module.exports = Cart;
