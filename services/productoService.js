const Producto = require('../models/producto');
const Categoria = require('../models/categoria');
const { validarProducto } = require('../validations/productoValidator');

//Obtener todos los producto_bases
const getAllProductos = async (filtros = {}) =>{
    const {id_categoria, activo} = filtros;
    
    const where = {};
    
    if(id_categoria) where.id_categoria = id_categoria;

    if(activo !== undefined){
        where.activo = activo === 'true';
    }else{
        where.activo = true;
    }
    return await Producto.findAll({
        where,
        include : {
            model: Categoria,
            as: 'categoria',
            attributes: ['nombre']
        }
    });
}; 

//Crear un producto_base
const createProducto = async (data) =>{
    validarProducto(data);
    return await Producto.create(data);
}

//Actualizar producto_base
const updateProducto= async (id, data) =>{
    const producto = await Producto.findOne({
        where: {
            id,
            activo: true
        }
    });
    if(!producto) throw new Error('Producto no encontrado');
        validarProducto(data);
        await producto.update(data);
        return producto;
};

//Eliminar de forma Lógica un producto_base
const deleteProducto = async (id) =>{
    const producto = await Producto.findOne({
        where: {
            id,
            activo: true
        }
    });
    if(!producto) throw new Error('Producto no encontrado');
    await producto.update({activo: false});
    return producto;
}

module.exports = {
    getAllProductos,
    createProducto,
    updateProducto,
    deleteProducto
}