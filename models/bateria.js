const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Bateria extends Model {}

Bateria.init({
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
  amperaje: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  voltaje: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  tipo: {
    type: DataTypes.STRING(50),
    allowNull: false
  }
}, {
  sequelize,
  modelName: 'bateria',
  tableName: 'bateria',
  timestamps: false
});

module.exports = Bateria;
