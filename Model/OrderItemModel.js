const sequelize = require('../core/ORM.js');
const { DataTypes } = require('sequelize');

const OrderItem = sequelize.define('OrderItem', {
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1},
  unit_price: { type: DataTypes.FLOAT, allowNull: false, defaultValue: 0 }}, 
  { 
  timestamps: false,       // createdAt et updatedAt
  freezeTableName: true   // table s'appelle exactement "OrderItem"
});

module.exports = OrderItem;
