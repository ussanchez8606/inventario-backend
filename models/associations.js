const Producto = require('./producto');  
const Aceite = require('./aceite');
const Bateria = require('./bateria');
const Llanta = require('./llanta');
const Neumatico = require('./neumatico');
const Vehiculo = require('./vehiculo');
const Almacen = require('./almacen');
const Deposito = require('./deposito');
const Stock = require('./stock');
const Movimiento = require('./movimiento');
const Usuario = require('./usuario');
const Alerta = require('./alerta');
const Categoria = require('./categoria');

// Producto -> Especializaciones (1:1)
Producto.hasOne(Aceite, { foreignKey: 'id_producto', as: 'aceite', onDelete: "CASCADE", });
Aceite.belongsTo(Producto, { foreignKey: 'id_producto', as: 'producto', onDelete: "CASCADE", });

Producto.hasOne(Bateria, { foreignKey: 'id_producto', as: 'bateria', onDelete: "CASCADE", });
Bateria.belongsTo(Producto, { foreignKey: 'id_producto', as: 'producto', onDelete: "CASCADE", });

Producto.hasOne(Llanta, { foreignKey: 'id_producto', as: 'llanta', onDelete: "CASCADE", });
Llanta.belongsTo(Producto, { foreignKey: 'id_producto', as: 'producto', onDelete: "CASCADE", });

Producto.hasOne(Neumatico, { foreignKey: 'id_producto', as: 'neumatico', onDelete: "CASCADE", });
Neumatico.belongsTo(Producto, { foreignKey: 'id_producto', as: 'producto', onDelete: "CASCADE", });

Producto.hasOne(Vehiculo, { foreignKey: 'id_producto', as: 'vehiculo', onDelete: "CASCADE", });
Vehiculo.belongsTo(Producto, { foreignKey: 'id_producto', as: 'producto', onDelete: "CASCADE", });

// Producto -> Categoria (N:1)
Categoria.hasMany(Producto, { foreignKey: 'id_categoria', as: 'productos' });
Producto.belongsTo(Categoria, { foreignKey: 'id_categoria', as: 'categoria' });

// Producto -> Stock (1:N)
Producto.hasMany(Stock, { foreignKey: 'id_producto', as: 'stocks' });
Stock.belongsTo(Producto, { foreignKey: 'id_producto', as: 'producto' });

// Deposito -> Stock (1:N)
Deposito.hasMany(Stock, { foreignKey: 'id_deposito', as: 'stocks' });
Stock.belongsTo(Deposito, { foreignKey: 'id_deposito', as: 'deposito' });

// Producto -> Movimiento (1:N)
Producto.hasMany(Movimiento, { foreignKey: 'id_producto', as: 'movimientos' });
Movimiento.belongsTo(Producto, { foreignKey: 'id_producto', as: 'producto' });

// Deposito -> Movimiento (1:N)
Deposito.hasMany(Movimiento, { foreignKey: 'id_deposito', as: 'movimientos' });
Movimiento.belongsTo(Deposito, { foreignKey: 'id_deposito', as: 'deposito' });

// Almacen -> Deposito (1:N)
Almacen.hasMany(Deposito, { foreignKey: 'id_almacen', as: 'depositos' });
Deposito.belongsTo(Almacen, { foreignKey: 'id_almacen', as: 'almacen' });

// Usuario -> Alerta (1:N)
Usuario.hasMany(Alerta, {
  foreignKey: 'id_usuario',
  as: 'alertas',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});
Alerta.belongsTo(Usuario, {
  foreignKey: 'id_usuario',
  as: 'usuario'
});