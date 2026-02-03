const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Vehiculo extends Model {}

Vehiculo.init({
  id_producto: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    references: {
      model: 'producto',
      key: 'id'
    }
  },
  marca: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  modelo: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  anio: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1900,
      max: 2100
    }
  },
  color: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  matricula: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique:true
  },
  numero_motor: {
    type: DataTypes.STRING(50),
    allowNull: true,
    unique: true
  },
  numero_chasis: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  }
}, {
  sequelize,
  modelName: 'vehiculo',
  tableName: 'vehiculo',
  timestamps: false
});

module.exports = Vehiculo;
