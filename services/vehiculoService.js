const Producto = require('../models/producto');
const Vehiculo = require('../models/vehiculo');
const Stock = require('../models/stock');
const Deposito = require('../models/deposito');
const {validarVehiculo} = require('../validations/vehiculoValidator');

//Obtener los vehiculos
const getAllVehiculos = async (filtros = {}) =>{
    const {marca, modelo, anio, color, matricula, numero_motor, numero_chasis, id_producto} = filtros;
    
    const where = {};

    if(marca) where.marca = marca;
    if(modelo) where.modelo = modelo;
    if(anio) where.anio = anio;
    if(color) where.color = color;
    if(matricula) where.matricula = matricula;
    if(numero_motor) where.numero_motor = numero_motor;
    if(numero_chasis) where.numero_chasis = numero_chasis;
    if(id_producto) where.id_producto = id_producto;
    

    return await Vehiculo.findAll({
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

//Crear Vehículo
const createVehiculo = async (data) =>{
    if(!data.id_producto){
        throw new Error('El campo id_producto es obligatorio');
    }
    const existe = await Vehiculo.findByPk(data.id_producto);
    if(existe){
        throw new Error('Ya existe un vehículo con ese id_producto');
    }
    validarVehiculo(data);
    return await Vehiculo.create(data);
};

//Actualizar vehículo
const updateVehiculo = async (id_producto, data) => {
    const vehiculo = await Vehiculo.findOne({where:{id_producto}});
    if(!vehiculo) throw new Error('Vehículo no encontrado');
    validarVehiculo(data);
    await vehiculo.update(data);
    return vehiculo;
};

//Eliminar Vehículo
const deleteVehiculo = async (id_producto) =>{
    const vehiculo = await Vehiculo.findOne({where: {id_producto}});

    if(!vehiculo) {
        throw new Error('Vehículo no encontrado');
    }
    const producto = await Producto.findByPk(id_producto);
    if(!producto || !producto.activo){
        throw new Error('Producto base no encontrado o ya eliminado')
    }
    await producto.update({activo: false});
    return {message: 'Vehículo eliminado correctamente (baja lógica)'};
};

const buscarDisponibilidadVehiculo = async ({marca, modelo, anio, color, matricula, numero_motor, numero_chasis})=>{
    const where = {};

    if(marca) where.marca = marca;
    if(modelo) where.modelo = modelo;
    if(anio) where.anio = anio;
    if(color) where.color = color;
    if(matricula) where.matricula = matricula;
    if(numero_motor) where.numero_motor = numero_motor;
    if(numero_chasis) where.numero_chasis = numero_chasis;

    const vehiculo = await Vehiculo.findOne({
        where,
        limit: 1,
        include: {
            model: Producto,
            where: {activo: true},
            attributes: []
        }
    });

    if(!vehiculo){
        throw new Error('Vehículo no encontrado o inactivo');
    }

    const stock = await Stock.findAll({
        where: {
            id_producto: vehiculo.id_producto,
            activo: true
        },
        include:{
            model: Deposito,
            attributes: ['nombre']
        }
    });

    return {
        marca: vehiculo.marca,
        modelo: vehiculo.modelo,
        anio: vehiculo.anio,
        color: vehiculo.color,
        matricula: vehiculo.matricula,
        numero_motor: vehiculo.numero_motor,
        numero_chasis: vehiculo.numero_chasis,
        disponibilidad: stock.map( s => ({
            deposito: s.deposito.nombre,
            cantidad: s.cantidad
        }))
    };
};

module.exports = {
    getAllVehiculos,
    createVehiculo,
    updateVehiculo,
    deleteVehiculo,
    buscarDisponibilidadVehiculo
}


