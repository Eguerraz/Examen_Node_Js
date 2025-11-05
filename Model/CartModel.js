const sequelize = require('../core/ORM.js');
const { DataTypes } = require('sequelize');

const Cart = sequelize.define('Cart', {
  // Pas de champs spécifiques dans l'énoncé
  // On peut ajouter un champ "status" si besoin (ex: active, validated)
}, { 
  timestamps: false,       // createdAt et updatedAt
  freezeTableName: true   // table s'appelle exactement "Cart"
});

module.exports = Cart;
