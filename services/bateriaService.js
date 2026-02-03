const Producto= require('../models/producto');
const Bateria = require('../models/bateria');
const Stock = require('../models/stock');
const Deposito = require('../models/deposito');
const { validarBateria } = require('../validations/bateriaValidator');


//Obtener todas las baterias
const getAllBaterias = async (filtros = {}) => {
    const {marca, modelo, amperaje, voltaje,tipo, id_producto} = filtros;

    const where = {};

    if(marca) where.marca = marca;
    if(modelo) where.modelo= modelo;
    if(amperaje) where.amperaje = amperaje;
    if(voltaje) where.voltaje = voltaje;
    if(tipo) where.tipo = tipo;
    if(id_producto) where.id_producto = id_producto;

    return await Bateria.findAll({
        where,
        include: {
            model: Producto,
            as: 'producto',
            where: {
                activo: true
            },
            attributes: []
        }
    });
};

//Crear Batería;
const createBateria = async (data) => {
    if(!data.id_producto){
        throw new Error('El campo id_producto es obligatorio');
    }
    const existe = await Bateria.findByPk(data.id_producto);
    if(existe){
        throw new Error('Ya existe una batería con ese id_producto');
    }
    validarBateria(data);
    return await Bateria.create(data);
};

//Actualizar Bateria
const updateBateria = async (id_producto, data) =>{
    const bateria = await Bateria.findOne({where : {id_producto}});
    if(!bateria) throw new Error('Batería no encontrada');
    validarBateria(data);
    await bateria.update(data);
    return bateria;
};

//Eliminar batería
const deleteBateria = async (id_producto) =>{
    const bateria = await Bateria.findOne({where: {id_producto}});

    if(!bateria){
        throw new Error('Batería no encontrada');
    }

    const producto = await Producto.findByPk(id_producto);
    if(!producto || !producto.activo){
        throw new Error('Producto base no encontrado o ya fue Eliminado');
    }

    await producto.update({activo: false});
    return {message: 'Batería eliminada correctamente (baja Lógica)'};
};

const buscarDisponibilidadBateria = async ({marca, modelo, amperaje, voltaje, tipo}) =>{
    const where = {};

    if(marca) where.marca = marca;
    if(modelo) where.modelo = modelo;
    if(amperaje) where.amperaje = amperaje;
    if(voltaje) where.voltaje = voltaje;
    if(tipo) where.tipo = tipo;
   
    const bateria = await Bateria.findOne({
        where,
        limit: 1,
        include: {
            model: Producto,
            where: {activo: true},
            attributes: []
        }
    });

    if(!bateria){ 
        throw new Error('Bateria no encontrada o inactiva');
    }
    const stock = await Stock.findAll({
        where: {
            id_producto: bateria.id_producto,
            activo: true
        },
        include: {
            model: Deposito,
            attributes: ['nombre']
        }
    });

    return {
        marca: bateria.marca,
        modelo: bateria.modelo,
        amperaje: bateria.amperaje,
        voltaje: bateria.voltaje,
        tipo: bateria.tipo,
        disponibilidad: stock.map(s =>({
            deposito: s.deposito.nombre,
            cantidad: s.cantidad
        }))
    };
};

module.exports = {
    getAllBaterias,
    createBateria,
    updateBateria,
    deleteBateria,
    buscarDisponibilidadBateria
}
