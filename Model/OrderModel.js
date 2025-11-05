const sequelize = require('../core/ORM.js');
const { DataTypes } = require('sequelize');

const Order = sequelize.define('Order', {
  delivery_address: { type: DataTypes.TEXT, allowNull: false },
  status: { type: DataTypes.ENUM('pending', 'paid', 'shipped', 'cancelled'),  allowNull: false,  defaultValue: 'pending' },
  total: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 }
}, { 
  timestamps: false,       // crée createdAt et updatedAt automatiquement
  freezeTableName: true   // le nom exact de la table sera "Order"
});

module.exports = Order;
