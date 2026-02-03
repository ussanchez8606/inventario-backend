const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Neumatico extends Model {}

Neumatico.init({
  id_producto: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    references: {
      model: 'producto',
      key: 'id'
    }
  },
  medida: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  marca: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  modelo: {
    type: DataTypes.STRING(50),
    allowNull: false
  }
}, {
  sequelize,
  modelName: 'neumatico',
  tableName: 'neumatico',
  timestamps: false
});

module.exports = Neumatico;
