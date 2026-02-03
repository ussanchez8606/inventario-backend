const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Deposito extends Model {}

Deposito.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  id_almacen: {
    type: DataTypes.INTEGER,
    allowNull:false,
    references: {
      model: 'almacen',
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
  modelName: 'deposito',
  tableName: 'deposito',
  timestamps: false
});

module.exports = Deposito;
