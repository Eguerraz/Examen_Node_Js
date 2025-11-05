const sequelize = require('../core/ORM.js');
const { DataTypes } = require('sequelize');

const Tag = sequelize.define('Tag', {
  name: { type: DataTypes.STRING, allowNull: false, unique: true }},
   { 
  timestamps: false,       // crée createdAt et updatedAt automatiquement
  freezeTableName: true   // le nom de la table sera exactement "Tag"
});

module.exports = Tag;
