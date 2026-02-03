const Producto = require('../models/producto');
const Neumatico = require('../models/neumatico');
const Stock = require('../models/stock');
const Deposito = require('../models/deposito');
const {validarNeumatico} = require('../validations/neumaticoValidator');

//Obtener todos los neumáticos
const getAllNeumaticos = async ( filtros = {}) => {
    const {medida, marca, modelo, id_producto} = filtros;

    const where = {};

    if(medida) where.medida = medida;
    if(marca) where.marca = marca;
    if(modelo) where.modelo = modelo;
    if(id_producto) where.id_producto = id_producto;

    return await Neumatico.findAll({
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

//Crear neumático
const createNeumatico = async (data) => {
    if(!data.id_producto){
        throw new Error('El campo id_producto es obligatorio');
    }
    const existe = await Neumatico.findByPk(data.id_producto);
    if(existe){
        throw new Error('Ya existe un neumático con ese id_producto');
    }
    validarNeumatico(data);
    return Neumatico.create(data);
};

//Actualizar neumático
const updateNeumatico = async (id_producto, data) =>{
    const neumatico = await Neumatico.findOne({where: {id_producto}});

    if(!neumatico) throw new Error('Neumático no encontrado');
    validarNeumatico(data);
    await neumatico.update(data);
    return neumatico;
};

//Eliminar neumático
const deleteNeumatico = async (id_producto) =>{
    const neumatico = await Neumatico.findOne({where: {id_producto}});

    if(!neumatico){
        throw new Error('Neumático no encontrado');
    }

    const producto = await Producto.findByPk(id_producto);
    if(!producto || !producto.activo){
        throw new Error('Producto base no encontrado o ya eliminado');
    }
    await producto.update({activo: false});
    return {message: 'Neumático eliminado correctamente (baja lógica)'};
};


const buscarDisponibilidadNeumatico = async ({ medida, marca, modelo }) => {
    const where = {};

    if(medida) where.medida = medida;
    if(marca) where.marca = marca;
    if(modelo) where.modelo = modelo;
    const neumatico = await Neumatico.findOne({
    where,
    limit: 1,
    include: {
      model: Producto,
      where: { activo: true },
      attributes: []
    }
  });

  if (!neumatico) {
    throw new Error('Neumático no encontrado o inactivo');
  }
    const stock = await Stock.findAll({
    where: {
    id_producto: neumatico.id_producto,
    activo: true
    },
    include: {
    model: Deposito,
    attributes: ['nombre']
    }
});

return {
    medida: neumatico.medida,
    marca: neumatico.marca,
    modelo: neumatico.modelo,
    disponibilidad: stock.map(s => ({
    deposito: s.deposito.nombre,
    cantidad: s.cantidad
    }))
};
};

module.exports = {
    getAllNeumaticos,
    createNeumatico,
    updateNeumatico,
    deleteNeumatico,
    buscarDisponibilidadNeumatico
};