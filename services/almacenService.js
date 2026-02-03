const Almacen = require('../models/almacen.js');
const {validarAlmacen} = require('../validations/almacenValidator.js');
//Obtener almacenes
const getAllAlmacenes = async () => {
    return await Almacen.findAll({ where: {activo: true}});
};

//Crear almacen
const createAlmacen = async (data) => {
    validarAlmacen(data);
    return await Almacen.create(data);
};

//Actualizar almacen
const updateAlmacen = async(id, data) => {
    const almacen = await Almacen.findOne({
        where: {
            id, 
            activo: true
        }
    });
    if(!almacen) throw new Error("Almacen no encontrado");
    validarAlmacen(data);
    await almacen.update(data);
    return almacen;
};

//Eliminar almacen de forma logica
const deleteAlmacen = async (id) => {
    const almacen = await Almacen.findOne({
        where: {
            id,
            activo: true
        }});
    if(!almacen) throw new Error("Almacen no encontrado");
    await almacen.update({ activo: false});
    return almacen;
};

module.exports = {
    getAllAlmacenes,
    createAlmacen,
    updateAlmacen,
    deleteAlmacen
};

