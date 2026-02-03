const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Alerta extends Model {}

Alerta.init({
  id: { 
    type: DataTypes.INTEGER,
    autoIncrement: true, primaryKey: true 
  },
  tipo: { 
    type: DataTypes.STRING(50), 
    allowNull: false
  },
  nivel: {
    type: DataTypes.ENUM('info', 'warning', 'critical'),
    defaultValue: 'info'
  },
  leido: { 
    type: DataTypes.BOOLEAN,
    defaultValue: false 
  },
  mensaje: { 
    type: DataTypes.TEXT,
    allowNull: false 
  },
  id_usuario: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  rol_destino: {
    type: DataTypes.ENUM('admin', 'operador'),
    allowNull: false
  },
  fecha: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  sequelize,
  modelName: 'alerta',
  tableName: 'alerta',
  timestamps: true,
  createdAt: 'fecha',
  updatedAt: false
});

module.exports = Alerta;
