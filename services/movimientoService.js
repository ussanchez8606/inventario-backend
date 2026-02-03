const Movimiento = require('../models/movimiento');
const Stock = require('../models/stock');
const Producto = require('../models/producto');
const Deposito = require('../models/deposito');
const {Op} = require('sequelize');
const { validarMovimiento } = require('../validations/movimientoValidator');
const {createAlerta} = require('./alertaService');


//Obtner todos los movimientos
const getAllMovimientos = async (filtros ={}) =>{
    const {tipo, id_producto, id_deposito, fechaInicio, fechaFin} = filtros;

    const where ={};

    if(tipo) where.tipo = tipo;
    if(id_producto) where.id_producto = id_producto;
    if(id_deposito) where.id_deposito = id_deposito;

    if (fechaInicio && fechaFin) {
        where.fecha = {[Op.between]: [fechaInicio, fechaFin]};
    } else if(fechaInicio){
        where.fecha = {[Op.gte]: fechaInicio};
    } else if(fechaFin){
        where.fecha = {[Op.lte]: fechaFin};
    }

    return await Movimiento.findAll({
        where,
        include: [
    {
        model: Producto,
        as: 'producto',
        attributes: ['id_categoria'] // podés incluir más si agregás `nombre` más adelante
    },
    {
        model: Deposito,
        as: 'deposito',
        attributes: ['nombre']
    }
    ],
    order: [['fecha', 'DESC']]
    });
};

//Crear movimiento
const createMovimiento = async (data, id_usuario) => {
    validarMovimiento(data);
    const {id_producto, id_deposito, cantidad} = data;

    //Buscar stock actual
    let stock = await Stock.findOne({
        where: {
            id_producto,
            id_deposito,
            activo: true
        }
    });

    //validar y actuallizar el stock
    if(stock){
        if(tipo === 'ENTRADA'){
            stock.cantidad += cantidad;
        }else if(tipo === 'SALIDA'){
            if(stock.cantidad < cantidad){
                throw new Error('Stock insuficiente para realizar la salida');
            }
            stock.cantidad -=cantidad;
        }
        await stock.save();
        if(stock.cantidad < 10){
            await createAlerta({
                tipo: 'stock_bajo',
                mensaje: `El stock del producto ID=${stock.id_producto} es bajo: ${stock.cantidad} unidades después del movimiento.`,
                nivel: 'warning',
                id_usuario,
                rol_destino: 'admin'
            });
        }
    }else {
        //Si no existe el stock
        if(tipo=== 'ENTRADA'){
            await Stock.create({
                id_producto,
                id_deposito,
                cantidad,
                activo: true
            });
        }else{
            throw new Error('No existe stock para realizar la salida');
        }
    }
    return await Movimiento.create(data);
};

//Update movimiento
const updateMovimiento = async (id, data) =>{
    const movimiento = await Movimiento.findByPk(id);
    if(!movimiento) throw new Error('Movimiento no encontrado');
    validarMovimiento(data);
    await movimiento.update(data);
    return movimiento;
};

module.exports = {
    getAllMovimientos,
    createMovimiento,
    updateMovimiento
};