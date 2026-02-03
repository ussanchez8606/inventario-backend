const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Usuario extends Model {}

Usuario.init({
    id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
    },
    nombre: {
    type: DataTypes.STRING(100),
    allowNull: false
    },
    primer_apellido: {
        type:DataTypes.STRING(50),
        allowNull: false
    },
    segundo_apellido: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
        isEmail: true
    }
    },
    password: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate : {
        len: [6, 255]
    }
    },
    rol: {
    type: DataTypes.ENUM('admin', 'operador'),
    allowNull: false,
    defaultValue: 'operador'
    },
    activo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
    }
}, {
    sequelize,
    modelName: 'usuario',
    tableName: 'usuario',
    timestamps: false
});

module.exports = Usuario;