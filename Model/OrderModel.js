const sequelize = require('../core/ORM.js');
const { DataTypes } = require('sequelize');

const Order = sequelize.define('Order', {
  delivery_address: { type: DataTypes.TEXT, allowNull: false },
  status: { type: DataTypes.ENUM('pending', 'paid', 'shipped', 'cancelled'),  allowNull: false,  defaultValue: 'pending' },
  total: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 }
}, { 
  timestamps: false,       
  freezeTableName: true   
});

module.exports = Order;
