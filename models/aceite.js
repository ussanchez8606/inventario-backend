const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Aceite extends Model {}

Aceite.init({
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
  tipo: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  viscosidad: {
    type: DataTypes.STRING(50),
    allowNull: false
  }
  
}, {
  sequelize,
  modelName: 'aceite',
  tableName: 'aceite',
  timestamps: false
});

module.exports = Aceite;