const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Stock extends Model {}

Stock.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_producto: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'producto',
      key: 'id'
    }
  },
  id_deposito: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'deposito',
      key: 'id'
    }
  },
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 0
    }
  },
  activo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  sequelize,
  modelName: 'stock',
  tableName: 'stock',
  timestamps: false,
  indexes: [
    {
      unique: true,
      fields: ['id_producto', 'id_deposito']
    }
  ]
});

module.exports = Stock;
