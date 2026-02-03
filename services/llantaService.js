const Producto = require('../models/producto');
const Llanta =require('../models/llanta');
const Stock = require('../models/stock');
const Deposito = require('../models/deposito');
const { validarLlanta } = require('../validations/llantaValidator');


//Obtener todas las llantas
const getAllLlantas = async (filtros = {}) => {
    const {codigo, medida, tipo, marca, modelo, orificios, separacion, rodado, id_producto} = filtros;

    const where = {};
    
    if(codigo) where.codigo = codigo;
    if(medida) where.medida = medida;
    if(tipo) where.tipo = tipo;
    if(marca) where.marca = marca;
    if(modelo) where.modelo = modelo;
    if(orificios) where.orificios = orificios;
    if(separacion) where.separacion = separacion;
    if(rodado) where.rodado = rodado;
    if(id_producto) where.id_producto = id_producto;

    return await Llanta.findAll({
        where,
        include: {
            model: Producto,
            as: 'producto',
            where : {
                activo: true
            },
            attributes: []
        }
    });
};

//Crear Llanta
const createLlanta = async (data) => {
    if(!data.id_producto){
        throw new Error('El campo id_producto es obligatorio');
    }
    const existe = await Llanta.findByPk(data.id_producto);
    if(existe){
        throw new Error('Ya existe una llanta con ese id_producto')
    }
    validarLlanta(data);
    return Llanta.create(data);
};

//Actualizar llanta
const updateLlanta = async (id_producto, data) =>{
    const llanta = await Llanta.findOne({where: {id_producto}});

    if(!llanta) throw new Error('Llanta no encontrada');
    validarLlanta(data);
    await llanta.update(data);
    return llanta;
}

//Eliminar llanta
const deleteLlanta = async (id_producto) =>{
    const llanta = await Llanta.findOne({where :{id_producto}});

    if(!llanta){
        throw new Error('Llanta no encontrada')
    }

    const producto = await Producto.findByPk(id_producto);
    if(!producto || !producto.activo){
        throw new Error('Producto base no encontrado o ya eliminado');
    }

    await producto.update({activo: false});
    return { message: 'Llanta eliminada correctamente (baja lógica)' };
};

const buscarDisponibilidadLlanta = async ({codigo, medida, tipo, marca, modelo, orificios, separacion, rodado})=>{
    const where = {};
    if(codigo) where.codigo = codigo;
    if(medida) where.medida = medida;
    if(tipo) where.tipo = tipo;
    if(marca) where.marca = marca;
    if(modelo) where.modelo = modelo;
    if(orificios) where.orificios = orificios;
    if(separacion) where.separacion = separacion;
    if(rodado) where.rodado = rodado;
    
    
    const llanta = await Llanta.findOne({
    where,
    limit: 1,
    include: {
        model: Producto,
        where : {activo: true},
        attributes: []
    }
});

    if(!llanta){
        throw new Error('Llanta no encontrada o inactiva');
}
    const stock = await Stock.findAll({
    where: {
        id_producto: llanta.id_producto,
        activo: true
    },
    include: {
        model: Deposito,
        attributes: ['nombre']
    }
});
    return {
        codigo: llanta.codigo,
        medida: llanta.medida,
        tipo: llanta.tipo,
        marca: llanta.marca,
        modelo: llanta.modelo,
        orificios: llanta.orificios,
        separacion: llanta.separacion,
        rodado: llanta.rodado,
        disponibilidad: stock.map(s => ({
            deposito: s.deposito.nombre,
            cantidad: s.cantidad
        }))
    };
};

module.exports = {
    getAllLlantas,
    createLlanta,
    updateLlanta,
    deleteLlanta,
    buscarDisponibilidadLlanta
}