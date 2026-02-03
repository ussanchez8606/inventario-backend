const { Op } = require('sequelize');
const Stock = require('../models/stock');
const Producto = require('../models/producto');
const Deposito = require('../models/deposito'); 
const Categoria = require('../models/categoria');
const Neumatico = require('../models/neumatico');
const { validarStock } = require('../validations/stockValidator');

//Obtener todos los stock
const getAllStocks = async (filtros = {}) =>{
    const {id_producto, id_deposito, activo, minCantidad, maxCantidad} = filtros;

    const where = {};

    if(id_producto) where.id_producto = id_producto;
    if(id_deposito) where.id_deposito = id_deposito;

    if (activo !== undefined) {

    where.activo = activo === 'true';
} 
    if(minCantidad || maxCantidad){
        where.cantidad ={};
        if(minCantidad) where.cantidad[Op.gte] = Number(minCantidad);
        if(maxCantidad) where.cantidad[Op.lte] = Number(maxCantidad);
    }

    return Stock.findAll({
        where,
        include: [
            {
                model: Producto,
                as: 'producto',
                attributes: ['id_categoria'],
                include: [
                    {
                        model: Categoria,
                        as: 'categoria',
                        attributes: ['nombre']
                    },
                    {
                        model: Neumatico, // ⬅️ Nueva inclusión
                        as: 'neumatico', // ⬅️ Usa alias si en modelo definiste alias
                        attributes: ['medida', 'marca', 'modelo']
                    }
                ]
            },
            {
                model: Deposito,
                as: 'deposito',
                attributes: ['nombre']
            }
        ],
        order: [['cantidad', 'DESC']]
    });
};

//Crear stock
const createStock = async (data) =>{
    validarStock(data);
    return await Stock.create(data);
};

//Actualizar stock
const updateStock = async (id, data)=>{
    const stock = await Stock.findByPk(id);
    if(!stock || !stock.activo) throw new Error('Stock no encontrado');
    validarStock(data);
    await stock.update(data);
    return stock;
};

//Eliminar stock
const deleteStock = async (id) =>{
    const stock = await Stock.findByPk(id);
    if(!stock || !stock.activo) throw new Error('Stock no encontrado');
    await stock.update({activo: false});
    return stock;
};

module.exports = {
    getAllStocks,
    createStock,
    updateStock,
    deleteStock
};