const Stock = require('../models/stock');
const Producto= require('../models/producto');
const Deposito = require('../models/deposito');
const {Op} = require('sequelize');

const getResumenInventario = async () =>{

    //Resumen por categoría de producto;
    const resumenPorTipo = await Producto.findAll({
        where: {activo: true},
        attributes: ['id_categoria'],
        include: {
            model: Stock,
            attributes: ['cantidad'],
            where: {activo: true}
        }
    });
    
    const resumenPorCategoria = {};
    resumenPorTipo.forEach(pb => {
        const categoria = pb.id_categoria;
        const cantidadTotal = pb.stocks.reduce((sum, s)=> sum + s.cantidad, 0);
        if(!resumenPorCategoria[id_categoria]){
            resumenPorCategoria[id_categoria] = 0;
        }
        resumenPorCategoria[id_categoria] += cantidadTotal;
    });

    //Resumen por depósito
    const resumenPorDeposito = await Deposito.findAll({
        where: {activo: true},
        include: {
            model: Stock,
            where: {activo: true},
            attributes: ['cantidad']
        }
    });

    const resumenDeposito = resumenPorDeposito.map(dep => {
        const total = dep.stocks.reduce((sum, s) => sum + s.cantidad, 0);
        return {
            deposito: dep.nombre,
            cantidad_total: total
        };
    });
    return {
        por_categoria: resumenPorCategoria,
        por_deposito: resumenDeposito
    };
};

module.exports = {getResumenInventario};