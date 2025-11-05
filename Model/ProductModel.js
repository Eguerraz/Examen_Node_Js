const sequelize = require('../core/ORM.js');
const { DataTypes } = require('sequelize');

const Product = sequelize.define('Product', {
  title: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
}, { 
  timestamps: false,       // créé createdAt et updatedAt
  freezeTableName: true   // le nom exact de la table sera "Product"
});

module.exports = Product;
