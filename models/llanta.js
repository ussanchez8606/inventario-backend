const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Llanta extends Model {}

Llanta.init({
  id_producto: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    references: {
      model: 'producto',
      key: 'id'
    }
  },
  codigo: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  medida: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  tipo: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  marca: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  modelo: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  orificios: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  separacion: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  rodado: {
    type: DataTypes.STRING(50),
    allowNull: false
  }
}, {
  sequelize,
  modelName: 'llanta',
  tableName: 'llanta',
  timestamps: false
});

module.exports = Llanta;
