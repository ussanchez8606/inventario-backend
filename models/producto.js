const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Producto extends Model {}

Producto.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_categoria: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'categoria',
      key: 'id'
    }
  },
    activo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  sequelize,
  modelName: 'producto',
  tableName: 'producto',
  timestamps: false
});

module.exports = Producto;
