  const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Movimiento extends Model {}

Movimiento.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  tipo: {
    type: DataTypes.ENUM('entrada', 'salida'),
    allowNull: false
  },
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1
    }
  },
  id_producto: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references:{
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
  fecha: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  observaciones : {
    type: DataTypes.TEXT,
    allowNull: true
  },
  }, {
  sequelize,
  modelName: 'movimiento',
  tableName: 'movimiento',
  timestamps: false
});

module.exports = Movimiento;
