const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Categoria extends Model {}

Categoria.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nombre: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
    },
  activo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  sequelize,
  modelName: 'categoria',
  tableName: 'categoria',
  timestamps: false
});

module.exports = Categoria;