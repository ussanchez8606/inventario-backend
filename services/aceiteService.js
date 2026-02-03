const Producto = require('../models/producto');
const Aceite = require('../models/aceite');
const Stock = require('../models/stock');
const Deposito = require('../models/deposito');
const { validarAceite } = require('../validations/aceiteValidator');


//Obtner todos los aceites
const getAllAceites = async (filtros = {})=>{
    const {marca, tipo, viscosidad, id_producto} = filtros;

    const where = {};

    if(marca) where.marca = marca;
    if(tipo) where.tipo = tipo;
    if(viscosidad) where.viscosidad = viscosidad;
    if(id_producto) where.id_producto = id_producto;
    
    return await Aceite.findAll({
        where,
        include: {
            model: Producto,
            as: 'producto',
            where: {
                activo: true
            },
            attributes: [] //Para no traer los campos de producto_base
        }
    });
};

//Crear aceite
const createAceite = async (data)=>{
    if(!data.id_producto){
        throw new Error('El campo id_producto es obligatorio');
    }
    const existe = await Aceite.findByPk(data.id_producto);
    if(existe){
        throw new Error('Ya existe un aceite con ese id_producto');
    }
    validarAceite(data);
    return await Aceite.create(data);
};

//Actualiza Aceite
const updateAceite = async (id_producto, data) =>{
    const aceite = await Aceite.findOne({where: {id_producto}});
    if(!aceite) throw new Error('Aceite no encontrado');
    validarAceite(data)
    await aceite.update(data);
    return aceite;
};

//Eliminar aceite
const deleteAceite = async (id_producto) => {
    const aceite = await Aceite.findOne({ where: { id_producto } });

    if (!aceite) {
        throw new Error('Aceite no encontrado');
    }

    // Eliminar lógicamente el producto base
    const producto = await Producto.findByPk(id_producto);
    if (!producto || !producto.activo) {
        throw new Error('Producto base no encontrado o ya eliminado');
    }

    await producto.update({ activo: false });
    return { message: 'Aceite eliminado correctamente (baja lógica)' };
};

const buscarDisponibilidadAceite = async({marca, tipo, viscosidad}) => {
    const where  = {};
    if(marca) where.marca = marca;
    if(tipo) where.tipo = tipo;
    if(viscosidad) where.viscosidad = viscosidad;
   
    const aceite = await Aceite.findOne({
        where,
        limit: 1,
        include: {
            model: Producto,
            where: {activo: true},
            attributes: [],
        }
    });
    if(!aceite){
        throw new Error('Aceite no encontrado o inactivo');
    }
    const stock = await Stock.findAll({
        where: {
            id_producto: aceite.id_producto,
            activo: true
        },
        include: {
            model: Deposito,
            attributes: ['nombre']
        }
    });
    return {
        marca: aceite.marca,
        tipo: aceite.tipo,
        viscosidad: aceite.viscosidad,
        disponibilidad: stock.map(s =>({
            deposito: s.deposito.nombre,
            cantidad : s.cantidad
        }))
    };
};
module.exports = {
    getAllAceites,
    createAceite,
    updateAceite,
    deleteAceite, 
    buscarDisponibilidadAceite
};



